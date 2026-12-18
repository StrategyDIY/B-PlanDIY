const crypto = require('crypto');


// Airtable formula safety.
//
// Escaping only the single quote left a gap: a value ending in a backslash
// turns the escaped quote into a literal backslash followed by a real closing
// quote, and everything after it is parsed as formula rather than as data.
// An address is either a plausible email or it is not worth querying for, so
// this validates rather than sanitises.
function safeEmail(v){
  const e = String(v == null ? '' : v).trim().toLowerCase();
  if (e.length > 254) return '';
  if (/[\\'"`\r\n]/.test(e)) return '';
  if (!/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(e)) return '';
  return e;
}

// Records a customer the moment Stripe confirms payment, rather than waiting
// for them to fill in the form on thankyou.html.
//
// The form was the only thing that created a record, so anyone who paid and
// then closed the tab - which is a reasonable thing to do once you have paid -
// left no trace. No Airtable row, no receipt, no way to restore access on
// another device, and no renewal reminder ninety days later. It happened to a
// real customer on 19 August.
//
// This runs on Stripe's checkout.session.completed event, so it fires whether
// or not the customer ever reaches the thank-you page.

const TABLE = 'Users';

// Three tiers replaced the single $29 unlock on 17 Dec 2026: $29 for 30 days,
// $79 for 90, and $199 for 90 with guided support. The tier is read from
// metadata set on the Stripe Payment Link, not from the amount paid, so a
// discount code cannot silently shorten someone's access.
const TIERS = {
  starter:  { days: 30, label: 'Starter - 1 month' },
  standard: { days: 90, label: 'Standard - 3 months' },
  guided:   { days: 90, label: 'Guided - 3 months with support', support: true }
};

// The three list prices, in cents. An exact match is as good an answer as the
// metadata and needs no email about it: the prices are far enough apart that
// nothing else lands on one of them. Metadata is still read first, because it
// survives a price change and a discount code and these numbers do not.
const PRICES = { 2900: 'starter', 7900: 'standard', 19900: 'guided' };

function resolveTier(session) {
  const named = String((session.metadata || {}).tier || '').trim().toLowerCase();
  if (TIERS[named]) return { key: named, guessed: false };

  const paid = Number(session.amount_total || 0);
  if (PRICES[paid]) return { key: PRICES[paid], guessed: false };

  // An amount that is not one of the three. A discount code, a price change,
  // or a link pointing at something unexpected. Round down to the tier the
  // money covers so the customer is never short-changed, and say so.
  if (paid >= 19900) return { key: 'guided', guessed: true };
  if (paid >= 7900) return { key: 'standard', guessed: true };
  return { key: 'starter', guessed: true };
}

// Tier and SupportSessionsUsed are new columns. Until they are added to the
// Users table, Airtable rejects the whole write with a 422 and the customer
// record is lost - the exact failure this function exists to prevent. So an
// unknown-field rejection is retried once without them.
const NEW_FIELDS = ['Tier', 'SupportSessionsUsed', 'LastSessionId'];

async function airtableWrite(url, method, fields) {
  function send(f) {
    return fetch(url, {
      method: method,
      headers: {
        'Authorization': `Bearer ${process.env.AIRTABLE_TOKEN}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ fields: f })
    });
  }

  let res = await send(fields);
  if (res.ok) return { res: res, detail: {}, degraded: false };

  const detail = await res.json().catch(function () { return {}; });
  const msg = String((detail.error && (detail.error.message || detail.error.type)) || '');
  const unknownField = res.status === 422 && NEW_FIELDS.some(function (k) {
    return msg.indexOf(k) !== -1;
  });
  if (!unknownField) return { res: res, detail: detail, degraded: false };

  const trimmed = {};
  Object.keys(fields).forEach(function (k) {
    if (NEW_FIELDS.indexOf(k) === -1) trimmed[k] = fields[k];
  });
  const retry = await send(trimmed);
  const retryDetail = retry.ok ? {} : await retry.json().catch(function () { return {}; });
  return { res: retry, detail: retryDetail, degraded: true };
}

function verifyStripeSignature(rawBody, header, secret) {
  // Stripe signs the payload; without checking it, anyone who found this URL
  // could grant themselves access by posting a fake event.
  if (!header || !secret) return false;
  const parts = {};
  header.split(',').forEach(function (p) {
    const [k, v] = p.split('=');
    if (k === 't') parts.t = v;
    if (k === 'v1') parts.v1 = (parts.v1 || []).concat(v);
  });
  if (!parts.t || !parts.v1) return false;

  // Reject anything older than five minutes, so a captured request cannot be
  // replayed later.
  const age = Math.abs(Math.floor(Date.now() / 1000) - parseInt(parts.t, 10));
  if (!Number.isFinite(age) || age > 300) return false;

  const expected = crypto
    .createHmac('sha256', secret)
    .update(parts.t + '.' + rawBody, 'utf8')
    .digest('hex');

  return parts.v1.some(function (sig) {
    const a = Buffer.from(sig);
    const b = Buffer.from(expected);
    return a.length === b.length && crypto.timingSafeEqual(a, b);
  });
}

async function alertSupport(subject, lines) {
  try {
    await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: 'B-PlanDIY <support@b-plandiy.com>',
        to: 'support@b-plandiy.com',
        subject: subject,
        html: '<div style="font-family:system-ui,sans-serif;max-width:560px;margin:0 auto;">' +
          '<div style="background:#B14A38;padding:20px 24px;border-radius:12px 12px 0 0;">' +
          '<h1 style="color:#fff;font-size:19px;margin:0;">Action needed - paid customer not recorded</h1></div>' +
          '<div style="background:#fff;padding:24px;border:1px solid #E3E8F0;border-top:none;border-radius:0 0 12px 12px;">' +
          '<p style="font-size:15px;color:#29384A;">Stripe confirmed a payment but the Airtable write failed. ' +
          'Add this person manually or they will be unable to restore access and will never get a renewal reminder.</p>' +
          lines.map(function (l) { return '<p style="font-size:15px;color:#29384A;margin:4px 0;">' + l + '</p>'; }).join('') +
          '</div></div>'
      })
    });
  } catch (e) { /* nothing further we can do */ }
}

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  const raw = event.isBase64Encoded
    ? Buffer.from(event.body, 'base64').toString('utf8')
    : event.body;

  const sigHeader = event.headers['stripe-signature'] || event.headers['Stripe-Signature'];
  if (!verifyStripeSignature(raw, sigHeader, process.env.STRIPE_WEBHOOK_SECRET)) {
    return { statusCode: 400, body: 'Invalid signature' };
  }

  let evt;
  try { evt = JSON.parse(raw); } catch (e) {
    return { statusCode: 400, body: 'Bad payload' };
  }

  // Only completed checkouts create a customer.
  if (evt.type !== 'checkout.session.completed') {
    return { statusCode: 200, body: JSON.stringify({ ignored: evt.type }) };
  }

  const session = (evt.data && evt.data.object) || {};
  if (session.payment_status !== 'paid') {
    return { statusCode: 200, body: JSON.stringify({ ignored: 'not paid' }) };
  }

  const email = (session.customer_details && session.customer_details.email) || session.customer_email || '';
  const name = (session.customer_details && session.customer_details.name) || '';
  const phone = (session.customer_details && session.customer_details.phone) || '';

  if (!email) {
    await alertSupport('Paid customer with no email address', [
      'Session: ' + (session.id || 'unknown'),
      'Stripe did not provide an email, so no record could be created.'
    ]);
    return { statusCode: 200, body: JSON.stringify({ error: 'no email' }) };
  }

  const tier = resolveTier(session);
  const spec = TIERS[tier.key];
  const amountPaid = Number(session.amount_total || 0) / 100;
  const currency = String(session.currency || 'nzd').toUpperCase();

  // A purchase adds its full period to whatever access the customer already
  // has, so buying twice delivers both periods whichever order the tiers are
  // bought in. The rule this replaced set a flat period from today and then
  // took the later of that and the existing expiry, which meant a three-month
  // customer who went on to buy the one-month tier paid $29 for nothing.
  //
  // Stacking is only safe because the row records which payment produced the
  // date. Both this function and save-user can run more than once for a single
  // payment - Stripe retries webhook deliveries, and a customer can resubmit
  // the thank-you form - and without that guard one purchase would be counted
  // twice. See the renewal branch below.
  let expiryTimestamp = Date.now() + spec.days * 24 * 60 * 60 * 1000;
  const paymentDate = new Date().toISOString().slice(0, 10);
  const sessionId = String(session.id || '');

  if (tier.guessed) {
    await alertSupport('Payment at an unexpected amount', [
      '<strong>Email:</strong> ' + email,
      '<strong>Amount:</strong> ' + currency + ' $' + amountPaid.toFixed(2),
      '<strong>Applied as:</strong> ' + spec.label + ' (' + spec.days + ' days)',
      'That is not one of the three list prices and the Payment Link carries no ' +
        'tier metadata, so the tier was worked out from the amount. Check the ' +
        'link, or add metadata tier=' + tier.key + ' to it.'
    ]);
  }

  try {
    // The thank-you form may also write a record. Look first so a customer who
    // does complete the form does not end up in Airtable twice.
    const lookup = await fetch(
      `https://api.airtable.com/v0/${process.env.AIRTABLE_BASE_ID}/${TABLE}` +
      `?filterByFormula=${encodeURIComponent(`LOWER({Email})='${safeEmail(email)}'`)}&maxRecords=1`,
      { headers: { 'Authorization': `Bearer ${process.env.AIRTABLE_TOKEN}` } }
    );
    const existing = await lookup.json().catch(function () { return {}; });
    const prior = (lookup.ok && existing.records && existing.records[0]) || null;

    // A returning customer already has a row. Skipping them here - which is what
    // this used to do - took the money and gave nothing back: the expiry stayed
    // where it was, and ReminderSent stayed true, so they were never reminded
    // again either. Now the row is moved forward instead.
    if (prior) {
      // Is this a fresh payment, or the same one arriving a second time? A
      // recorded session id that differs is proof of a separate purchase. On a
      // row written before LastSessionId existed there is nothing to compare,
      // so fall back to the payment date: a Stripe retry or a thank-you form
      // submission lands on the same day, a genuine repeat usually does not.
      // Where it cannot tell, it does not stack - granting too little can be
      // put right by hand, granting too much is given away silently.
      const pf = prior.fields || {};
      const priorExpiry = Number(pf.ExpiryTimestamp || 0);
      const priorSession = String(pf.LastSessionId || '');
      const samePayment = priorSession
        ? (sessionId !== '' && priorSession === sessionId)
        : String(pf.PaymentDate || '') === paymentDate;

      if (samePayment) {
        // Already applied once. Leave the date where it is.
        if (priorExpiry) expiryTimestamp = priorExpiry;
      } else if (priorExpiry > Date.now()) {
        // Access is still running: add this period to the end of it.
        expiryTimestamp = priorExpiry + spec.days * 24 * 60 * 60 * 1000;
      }

      const renewFields = {
        PaymentDate: paymentDate,
        ExpiryTimestamp: expiryTimestamp,
        ReminderSent: false,
        Tier: tier.key,
        LastSessionId: sessionId
      };
      if (spec.support) renewFields.SupportSessionsUsed = 0;

      const renewal = await airtableWrite(
        `https://api.airtable.com/v0/${process.env.AIRTABLE_BASE_ID}/${TABLE}/${prior.id}`,
        'PATCH',
        renewFields
      );
      const renew = renewal.res;

      if (renewal.degraded && renew.ok) {
        await alertSupport('Tier not recorded - add the columns to Airtable', [
          '<strong>Email:</strong> ' + email,
          '<strong>Tier paid for:</strong> ' + spec.label,
          'Access was granted correctly, but the Users table has no Tier column ' +
            '(and no SupportSessionsUsed column), so the tier was not saved. ' +
            'Add both and this stops happening.'
        ]);
      }

      if (!renew.ok) {
        const detail = renewal.detail;
        await alertSupport('Renewal not applied for a paying customer', [
          '<strong>Email:</strong> ' + email,
          '<strong>Paid:</strong> ' + paymentDate + ' - ' + spec.label,
          '<strong>Expiry should now be:</strong> ' + new Date(expiryTimestamp).toDateString(),
          '<strong>Airtable said:</strong> ' + renew.status + ' ' +
            ((detail.error && (detail.error.message || detail.error.type)) || 'no detail')
        ]);
        return { statusCode: 200, body: JSON.stringify({ ok: false, renewal: renew.status }) };
      }

      return { statusCode: 200, body: JSON.stringify({ ok: true, renewed: email, tier: tier.key, expiry: expiryTimestamp }) };
    }

    const newFields = {
      Name: name,
      Email: email,
      Phone: phone,
      PaymentDate: paymentDate,
      ExpiryTimestamp: expiryTimestamp,
      ReminderSent: false,
      Referral: 'stripe-webhook',
      Tier: tier.key,
      LastSessionId: sessionId
    };
    if (spec.support) newFields.SupportSessionsUsed = 0;

    const created = await airtableWrite(
      `https://api.airtable.com/v0/${process.env.AIRTABLE_BASE_ID}/${TABLE}`,
      'POST',
      newFields
    );
    const res = created.res;

    if (created.degraded && res.ok) {
      await alertSupport('Tier not recorded - add the columns to Airtable', [
        '<strong>Email:</strong> ' + email,
        '<strong>Tier paid for:</strong> ' + spec.label,
        'The customer was recorded and has access, but the Users table has no ' +
          'Tier column (and no SupportSessionsUsed column), so the tier was not ' +
          'saved. Add both and this stops happening.'
      ]);
    }

    // Airtable does not throw on 401 or 422, so the status has to be checked.
    if (!res.ok) {
      const detail = created.detail;
      await alertSupport('Airtable write failed for a paid customer', [
        '<strong>Email:</strong> ' + email,
        '<strong>Name:</strong> ' + (name || 'not provided'),
        '<strong>Paid:</strong> ' + paymentDate + ' - ' + spec.label,
        '<strong>Expiry timestamp:</strong> ' + expiryTimestamp,
        '<strong>Airtable said:</strong> ' + res.status + ' ' +
          ((detail.error && (detail.error.message || detail.error.type)) || 'no detail')
      ]);
      // Still 200: a non-2xx makes Stripe retry, and a retry will fail the
      // same way. Support has been told, which is the useful outcome.
      return { statusCode: 200, body: JSON.stringify({ ok: false, airtable: res.status }) };
    }

    return { statusCode: 200, body: JSON.stringify({ ok: true, recorded: email, tier: tier.key }) };
  } catch (err) {
    await alertSupport('Webhook error for a paid customer', [
      '<strong>Email:</strong> ' + email,
      '<strong>Error:</strong> ' + err.message
    ]);
    return { statusCode: 200, body: JSON.stringify({ ok: false, error: err.message }) };
  }
};
