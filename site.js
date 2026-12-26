/* Shared by every page of the marketing site.

   The nav is static HTML, so it cannot know who is reading it. Two things
   were wrong as a result, and both of them told a returning person to do
   something they had already done.

   1. "Already paid? Verify your email" greeted a customer who verified last
      month, on every page, for ever - which reads as something still to do.
   2. "Start free" greeted someone with a half-built plan sitting in this
      browser, as though they had never been here.

   Both are fixed from here rather than in fourteen pages of markup.

   Access is stored per browser, so a new device correctly sees both prompts
   again, and expired access correctly gets the verify link back. */
(function () {

  function ls(k) { try { return localStorage.getItem(k) || ""; } catch (e) { return ""; } }

  /* Mirrors aiAccess() in the app: a token, and an expiry still ahead of us. */
  function hasAccess() {
    var tok = ls("bpd_access_token");
    var exp = parseInt(ls("bpd_access_expiry") || "0", 10) || 0;
    return !!(tok && exp && Date.now() <= exp);
  }

  /* A plan worth coming back to. The app writes bpg_fd as soon as anything is
     entered, so the key alone is not enough - an empty shell would turn the
     button into a lie. Count the fields that actually hold something, and
     ignore the bookkeeping keys the app prefixes with an underscore. */
  function hasPlan() {
    var raw = ls("bpg_fd");
    if (!raw) return false;
    try {
      var d = JSON.parse(raw), n = 0;
      for (var k in d) {
        if (!Object.prototype.hasOwnProperty.call(d, k)) continue;
        if (k.charAt(0) === "_") continue;
        var v = d[k];
        if (typeof v === "string" ? v.trim() : v) n++;
      }
      return n > 0;
    } catch (e) { return false; }
  }

  /* Written before the nav is parsed, so the link never paints. */
  if (hasAccess()) {
    var s = document.createElement("style");
    s.textContent = ".nav-paid,.nav-menu-verify{display:none!important}";
    (document.head || document.documentElement).appendChild(s);
  }

  /* The button's words have to be swapped rather than hidden, so we catch the
     element the moment the parser creates it. Waiting for DOMContentLoaded
     would let "Start free" paint first and then flip, which is worse than
     leaving it alone. */
  if (hasPlan()) {
    var swapped = false;
    function swap() {
      var els = document.querySelectorAll("a.nav-cta");
      if (!els.length) return;
      for (var i = 0; i < els.length; i++) els[i].textContent = "Open my plan";
      swapped = true;
      if (obs) obs.disconnect();
    }
    var obs = null;
    try {
      obs = new MutationObserver(swap);
      obs.observe(document.documentElement, { childList: true, subtree: true });
    } catch (e) { /* older browser - the fallback below still runs */ }
    document.addEventListener("DOMContentLoaded", function () { if (!swapped) swap(); });
  }

})();
