"""
B-PlanDIY - automated checks.

Run the test bed first (start-testbed.bat), or just double-click run-tests.bat
which starts it for you. From a PowerShell window:

    py test-app.py               watch it happen in a real browser window
    py test-app.py --headless    run it silently, just print the results
    py test-app.py --url http://localhost:8000

What it covers:
    1. the app loads and starts on Step 1
    2. the guided wizard, every question across all five steps
    3. one Back button per screen, and the chain between steps
    4. the whole-form mode still shows everything
    5. Step 4 with and without goals
    6. the cashflow table's own arithmetic
    7. income tax: the rows, the note under the forecast, the set-aside
    8. the Excel download (needs openpyxl; skipped if it is not installed)

Every check prints PASS, FAIL or SKIP. The script exits non-zero if any failed.
"""

import re
import sys
import time
import urllib.request

from playwright.sync_api import sync_playwright

URL = "http://localhost:8000"
HEADLESS = "--headless" in sys.argv
if "--url" in sys.argv:
    URL = sys.argv[sys.argv.index("--url") + 1]

fails = []
skips = []


def check(label, condition, detail=""):
    ok = bool(condition)
    if not ok:
        fails.append(label)
    print(("  PASS  " if ok else "  FAIL  ") + label + (("   " + detail) if detail else ""))


def skip(label, why):
    skips.append(label)
    print("  SKIP  " + label + "   " + why)


def section(name):
    print("\n" + name)


# --------------------------------------------------------------- the plan ---
# One already-trading business with every option switched on, so the forecast
# has something to get wrong.
PLAN = {
    "bizName": "Rolling Beans", "industry": "Hospitality",
    "openingBalance": "50000", "month1Units": "100", "avgPrice": "50",
    "avgCost": "20", "unitGrowth": "2", "xProp": "1200", "xComms": "150",
    "taxRegistered": "1", "taxRate": "15", "taxName": "GST",
    "recvLag": "1", "payLag": "1", "stockMonths": "2",
    "openDebtors": "5000", "openCreditors": "3000", "openStock": "4000",
    "openAssets": "30000", "depnAuto": "1", "depnRate": "20",
    "openLoan": "40000", "intAuto": "1", "loanRate": "8",
    "needIncome": "2000 a month",
    "goal1": "Open a second cart", "goal2": "Hire a barista",
    "_rev": 1,
}


def wait_for_server(url, seconds=40):
    deadline = time.time() + seconds
    while True:
        try:
            urllib.request.urlopen(url + "/app", timeout=2).read(1)
            return True
        except Exception:
            if time.time() > deadline:
                print("\nNothing is answering at " + url + ".")
                print("Start the test bed first (start-testbed.bat), then try again.")
                return False
            time.sleep(0.5)


def load(page, plan=None, step=0, mode="guided", detail="1"):
    """Open the app with a given plan already in place."""
    page.goto(URL + "/app")
    page.evaluate(
        """([plan, step, mode, detail]) => {
            localStorage.clear();
            localStorage.setItem('bpg_step', String(step));
            localStorage.setItem('bpd_fin_mode', mode);
            localStorage.setItem('bpd_fin_detail', detail);
            if (plan) localStorage.setItem('bpg_fd', JSON.stringify(plan));
        }""",
        [plan, step, mode, detail],
    )
    page.goto(URL + "/app")
    page.wait_for_function(
        "() => document.querySelector('#root') && document.querySelector('#root').innerText.length > 200",
        timeout=60000,
    )
    page.wait_for_timeout(500)


def question(page):
    """The label of the question on screen, or '' in whole-form mode."""
    return page.evaluate(
        """() => {
            const sp = [...document.querySelectorAll('span')]
              .find(x => /^question \\d+ of \\d+$/i.test(x.textContent.trim()));
            return sp ? sp.parentElement.children[1].textContent.trim() : '';
        }"""
    )


def backs(page):
    return page.eval_on_selector_all(
        "button",
        """els => els.filter(e => e.offsetParent && /^\\u2190 /.test(e.innerText.trim()))
                     .map(e => e.innerText.trim())""",
    )


def forward(page):
    return page.query_selector("text=/^(Next: |On to |See your cashflow)/")


def step_no(page):
    m = re.search(r"STEP (\d) OF 5", page.inner_text("body"), re.I)
    return m.group(1) if m else "?"


def walk_this_step(page, limit=10):
    """Question labels for the step we are on, stopping at its last one."""
    here, out = step_no(page), []
    for _ in range(limit):
        label = question(page)
        if not label or step_no(page) != here:
            break
        out.append(label)
        nxt = forward(page)
        if not nxt or nxt.inner_text().startswith("On to"):
            break
        nxt.click()
        page.wait_for_timeout(140)
    return out


def show_cashflow(page):
    page.evaluate("""() => {
        const b = [...document.querySelectorAll('#root button')]
          .find(e => e.innerText.trim() === 'Cashflow');
        if (b) b.click();
    }""")
    page.wait_for_timeout(1200)


def read_table(page):
    """Every row of the forecast table, as {label: [12 numbers]}."""
    return page.evaluate(
        """() => {
            const rows = {};
            document.querySelectorAll('#root table tr').forEach(tr => {
                const cells = [...tr.children].map(td => td.innerText.trim());
                if (cells.length < 3) return;
                const nums = cells.slice(1).map(c => {
                    const neg = /^-|^\(/.test(c);
                    const v = parseFloat(c.replace(/[^0-9.]/g, ''));
                    return isNaN(v) ? null : (neg ? -v : v);
                });
                rows[cells[0]] = nums;
            });
            return rows;
        }"""
    )


def grant_access(page):
    """Pretend this browser has paid. downloadCashflowExcel and the AI buttons
    gate on hasAi(), which reads these two localStorage keys - so the tests
    have to set them before anything behind the paywall will run."""
    page.evaluate("""() => {
        localStorage.setItem('bpd_access_expiry', String(Date.now() + 86400000));
        localStorage.setItem('bpd_access_token', 'test-token');
    }""")


def revoke_access(page):
    page.evaluate("""() => {
        localStorage.removeItem('bpd_access_expiry');
        localStorage.removeItem('bpd_access_token');
    }""")


def click_download_excel(page):
    page.evaluate("""() => {
        const b = [...document.querySelectorAll('button')]
          .find(e => e.offsetParent && /Download Excel/.test(e.innerText));
        if (b) b.click();
    }""")


def download_excel(page):
    """Click Download Excel and hand back the saved path. Grants access first:
    the spreadsheet is behind the $29 now, so an unpaid run just gets the
    locked notice and times out waiting for a file."""
    import os
    import tempfile
    grant_access(page)
    with page.expect_download(timeout=30000) as dl:
        page.evaluate("""() => {
            const b = [...document.querySelectorAll('button')]
              .find(e => e.offsetParent && /Download Excel/.test(e.innerText));
            if (b) b.click();
        }""")
    path = os.path.join(tempfile.mkdtemp(), dl.value.suggested_filename)
    dl.value.save_as(path)
    return path


def excel_rows(path):
    import openpyxl
    ws = openpyxl.load_workbook(path).active
    out = {}
    for r in ws.iter_rows(values_only=True):
        if r[0] is not None:
            out.setdefault(str(r[0]), r)
    return out


# ------------------------------------------------------------------ main ---
def main():
    if not wait_for_server(URL):
        sys.exit(2)

    with sync_playwright() as pw:
        browser = pw.chromium.launch(headless=HEADLESS, slow_mo=0 if HEADLESS else 120)
        page = browser.new_page(viewport={"width": 1280, "height": 1000})
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))

        # 1 ------------------------------------------------------------------
        section("Starting up")
        load(page, None, 0)
        body = page.inner_text("body")
        check("the app loads", "Tell us about your business" in body)
        check("no sign-up questions before the form",
              "A few questions first" not in body and "Fill the form myself" not in body)
        check("starts on Step 1", "STEP 1 OF 5" in body.upper())

        # 2 and 3 -------------------------------------------------------------
        section("The guided wizard, all five steps")
        load(page, PLAN, 0)
        seen, two_backs, steps = [], 0, set()
        for _ in range(80):
            label = question(page)
            if not label:
                break
            seen.append(label)
            if len(backs(page)) > 1:
                two_backs += 1
            steps.add(step_no(page))
            nxt = forward(page)
            if not nxt or "See your cashflow" in nxt.inner_text():
                break
            nxt.click()
            page.wait_for_timeout(140)

        check("walks the whole plan without stopping", len(seen) >= 30, str(len(seen)) + " questions")
        check("never two Back buttons on a screen", two_backs == 0, str(two_backs) + " screens")
        check("walks through all five steps", steps == {"1", "2", "3", "4", "5"},
              "steps seen: " + ",".join(sorted(steps)))
        check("ends at the cashflow",
              bool(page.query_selector("text=See your cashflow")))

        # the chain between steps
        load(page, PLAN, 1)
        check("Back from a step's first question names the step before",
              any("Back to" in b for b in backs(page)), str(backs(page)))

        # 4 --------------------------------------------------------------------
        section("Whole-form mode")
        load(page, PLAN, 0, mode="all")
        n = page.eval_on_selector_all(
            "#root input, #root select, #root textarea",
            "els => els.filter(e => e.offsetParent).length")
        check("Step 1 shows every field at once", n >= 24, str(n) + " fields")
        check("the wizard header is gone", question(page) == "")

        # 5 --------------------------------------------------------------------
        section("Step 4 depends on having goals")
        load(page, {"bizName": "No Goals", "_rev": 1}, 3)
        check("and it says how to fix that",
              "You have not set any goals yet" in page.inner_text("body"))
        no_goals = walk_this_step(page)
        check("without goals the spend matrix is skipped",
              "What it will take" not in no_goals, str(no_goals))

        load(page, PLAN, 3)
        with_goals = walk_this_step(page)
        check("with goals the spend matrix is back",
              "What it will take" in with_goals, str(with_goals))

        # 6 --------------------------------------------------------------------
        section("The cashflow adds up")
        load(page, PLAN, 4, mode="all")
        show_cashflow(page)
        table = read_table(page)
        want = ["Net Profit/(Loss)", "Cash from trading", "Net Cashflow", "Closing Balance"]
        missing = [w for w in want if w not in table]
        check("the forecast table is on screen", not missing, "missing: " + str(missing))

        if not missing:
            recon_labels = [k for k in table
                            if k.startswith("Add back") or k.startswith("Timing:")]
            bad = 0
            for i in range(12):
                total = table["Net Profit/(Loss)"][i] or 0
                for k in recon_labels:
                    total += table[k][i] or 0
                if abs(total - (table["Cash from trading"][i] or 0)) > 2:
                    bad += 1
            check("profit plus the timing rows equals cash from trading",
                  bad == 0, str(bad) + " months out")

            drift = 0
            for i in range(1, 12):
                prev = table["Closing Balance"][i - 1] or 0
                if abs(prev + (table["Net Cashflow"][i] or 0)
                       - (table["Closing Balance"][i] or 0)) > 2:
                    drift += 1
            check("each closing balance follows from the one before",
                  drift == 0, str(drift) + " months out")

        # 7 --------------------------------------------------------------------
        section("Income tax")
        no_tax = read_table(page)
        check("no income tax rows until a rate is set",
              "Income tax (estimated)" not in no_tax)
        check("and the note says so",
              "No income tax has been worked out" in page.inner_text("body"))
        no_tax_close = (no_tax.get("Closing Balance") or [0] * 12)[11]

        taxed = dict(PLAN, incTaxRate="28")
        load(page, taxed, 4, mode="all")
        show_cashflow(page)
        t = read_table(page)
        body = page.inner_text("body")
        check("a rate brings in the income tax rows",
              "Income tax (estimated)" in t and "Profit after tax" in t)
        tax12 = sum(abs(v or 0) for v in t.get("Income tax (estimated)", [])[:12])
        profit12 = sum(v or 0 for v in t.get("Net Profit/(Loss)", [])[:12])
        after12 = sum(v or 0 for v in t.get("Profit after tax", [])[:12])
        check("profit less the tax equals profit after tax",
              abs(profit12 - tax12 - after12) <= 12,
              "%d - %d vs %d" % (profit12, tax12, after12))
        check("the tax is about the rate on the profit",
              abs(tax12 - profit12 * 0.28) <= max(12, profit12 * 0.01),
              "%d vs %d" % (tax12, round(profit12 * 0.28)))
        check("the note says the tax is not taken out of the bank",
              "not taken out of the bank" in body)
        check("without the set-aside the bank is unchanged",
              abs((t.get("Closing Balance") or [0] * 12)[11] - no_tax_close) <= 2,
              "%s vs %s" % ((t.get("Closing Balance") or [0] * 12)[11], no_tax_close))

        load(page, dict(taxed, incTaxAside="1"), 4, mode="all")
        show_cashflow(page)
        a = read_table(page)
        body = page.inner_text("body")
        aside12 = sum(abs(v or 0) for v in a.get("Set aside for income tax", [])[:12])
        check("the set-aside row appears", "Set aside for income tax" in a)
        check("it takes exactly the tax out of the bank",
              abs(aside12 - tax12) <= 12, "%d vs %d" % (aside12, tax12))
        check("so the closing balance is lower by the tax",
              abs(no_tax_close - (a.get("Closing Balance") or [0] * 12)[11] - tax12) <= 12,
              "%s - %s vs %d" % (no_tax_close, (a.get("Closing Balance") or [0] * 12)[11], tax12))
        check("and the note says it has been set aside",
              "set aside each month" in body)
        check("setting it aside does not change the profit",
              abs(sum(v or 0 for v in a.get("Net Profit/(Loss)", [])[:12]) - profit12) <= 2)

        try:
            import openpyxl  # noqa: F401
        except ImportError:
            skip("the spreadsheet carries the income tax lines",
                 "openpyxl is not installed - py -m pip install openpyxl")
        else:
            try:
                xl = excel_rows(download_excel(page))
                for label in ["Income tax (estimated)", "Profit after tax",
                              "Income tax set aside, running total"]:
                    check("the spreadsheet has " + label, label in xl)
                check("the spreadsheet note mentions the set-aside",
                      any("set aside each month" in str(k) for k in xl))
            except Exception as e:
                check("the spreadsheet downloads with tax", False, str(e)[:90])

        load(page, PLAN, 4, mode="all")
        show_cashflow(page)

        # 8 --------------------------------------------------------------------
        section("The Excel download")
        try:
            import openpyxl
        except ImportError:
            skip("the spreadsheet contains every section",
                 "openpyxl is not installed - py -m pip install openpyxl")
        else:
            try:
                labels = list(excel_rows(download_excel(page)).keys())
                for block in ["KEY DRIVERS", "REVENUE", "EXPENSES", "PROFIT TO CASH",
                              "OTHER TRANSACTIONS", "CASHFLOW",
                              "POSITION AT THE END OF EACH MONTH", "NOTES"]:
                    check("the spreadsheet has " + block,
                          any(block in l for l in labels))
            except Exception as e:
                check("the spreadsheet downloads", False, str(e)[:90])

        # 8b -------------------------------------------------------------------
        section("The Excel download is behind the paywall")
        revoke_access(page)
        page.evaluate("() => { const t=document.getElementById('bpd-ai-toast'); if(t) t.remove(); }")
        got_file = True
        try:
            with page.expect_download(timeout=4000):
                click_download_excel(page)
        except Exception:
            got_file = False
        check("no spreadsheet for a user who has not paid", not got_file)
        toast = page.evaluate("""() => {
            const t = document.getElementById('bpd-ai-toast');
            return t ? t.innerText : '';
        }""")
        check("the locked notice explains what the $29 buys",
              "$29" in toast and "download" in toast.lower(), toast[:80])
        check("the notice still promises the forecast on screen",
              "on screen" in toast.lower(), toast[:80])
        grant_access(page)

        # 8c -------------------------------------------------------------------
        section("Opening stock and the cover it is held at")
        stock_plan = {
            "cfStartDate": "2026-04", "bizName": "Test case", "currencySym": "$",
            "_rev": 1, "openingBalance": "10000", "month1Units": "100",
            "avgPrice": "50", "avgCost": "20", "xProp": "1200",
            "needCapital": "25000", "capSource": "loan", "capRate": "9",
            "capYears": "5", "capOnAssets": "20000", "capOnStock": "3000",
            "stockMonths": "1", "depnAuto": "1", "depnRate": "20",
        }

        def open_money_out():
            page.evaluate("""() => {
                const h = [...document.querySelectorAll('#root *')]
                    .filter(x => x.children.length === 0
                                 && typeof x.innerText === 'string'
                                 && x.innerText.trim().indexOf('5. Money out') === 0);
                if (h.length) h[0].click();
            }""")
            page.wait_for_timeout(500)

        def stock_held():
            """Stock on hand in months 1 and 2, from the forecast engine."""
            return page.evaluate(
                """() => window.__bpdCalc(JSON.parse(localStorage.getItem('bpg_fd')))
                           .slice(0, 2).map(r => Math.round(r.stockBal))""")

        load(page, stock_plan, 4, mode="all")
        open_money_out()
        body = page.inner_text("body")
        check("the opening stock is named where the cover is chosen",
              "You start with $3,000 of stock" in body)
        check("and the cover question agrees with the forecast",
              "$3,000" in body)
        check("and the note confirms the forecast carries it",
              "right through the year" in body)

        check("funded stock sets the level held, not the cover preset",
              stock_held() == [3000, 3000], str(stock_held()))

        thin = dict(stock_plan, capOnStock="", openStock="6000", stockMonths="1")
        load(page, thin, 4, mode="all")
        open_money_out()
        body = page.inner_text("body")
        check("stock already held still runs down to the cover chosen",
              "works that back to" in body, body[:0])
        page.evaluate("""() => {
            const b = [...document.querySelectorAll('#root button')]
                .find(x => typeof x.innerText === 'string'
                           && x.innerText.trim().indexOf('Keep stock at') === 0);
            if (b) b.click();
        }""")
        page.wait_for_timeout(700)
        check("and the offer sets the cover to that opening stock",
              "3" in page.evaluate(
                  "() => JSON.parse(localStorage.getItem('bpg_fd')).stockMonths || ''"))
        body = page.inner_text("body")
        check("the offer to change goes away once they agree",
              "Keep stock at" not in body)
        check("and it then confirms the cover holds that level",
              "right through the year" in body)
        check("stock is then held at what was already on hand",
              stock_held() == [6000, 6000], str(stock_held()))

        # 8d -------------------------------------------------------------------
        section("Position at the end of each month, on screen")
        load(page, stock_plan, 4, mode="all")
        show_cashflow(page)
        pos = page.evaluate("""() => {
            const trs = [...document.querySelectorAll('#root table tr')];
            const i = trs.findIndex(r => /POSITION AT THE END OF EACH MONTH/i
                                          .test(r.innerText.trim()));
            if (i < 0) return null;
            const out = {};
            for (let j = i + 1; j < trs.length; j++) {
                const c = [...trs[j].children].map(x => x.innerText.trim());
                if (c.length < 3) break;
                out[c[0]] = {m1: c[1], m12: c[12], total: c[13]};
            }
            return out;
        }""")
        check("the section is on the screen cashflow", pos is not None)
        if pos:
            check("stock on hand is one of its rows", "Stock on hand" in pos)
            check("so is the loan still to repay", "Loan still to repay" in pos)
            check("month 1 stock matches the forecast",
                  pos.get("Stock on hand", {}).get("m1") == "$3,000",
                  str(pos.get("Stock on hand")))
            check("equipment is shown after depreciation, not at cost",
                  pos.get("Equipment and vehicles, written down value", {})
                     .get("m1") == "$19,667",
                  str(pos.get("Equipment and vehicles, written down value")))
            check("and it keeps falling across the year",
                  pos.get("Equipment and vehicles, written down value", {})
                     .get("m12") == "$16,004",
                  str(pos.get("Equipment and vehicles, written down value")))
            check("balances carry no year total",
                  all(v["total"] == "" for v in pos.values()),
                  str([k for k, v in pos.items() if v["total"]]))
            check("a balance the plan never uses stays out",
                  "Tax loss carried forward" not in pos)

        bare = {"cfStartDate": "2026-04", "bizName": "Test case", "currencySym": "$",
                "_rev": 1, "openingBalance": "10000", "month1Units": "100",
                "avgPrice": "50", "avgCost": "20", "xProp": "1200"}
        load(page, bare, 4, mode="all")
        show_cashflow(page)
        check("a cash plan with nothing to show skips the section",
              "POSITION AT THE END OF EACH MONTH"
              not in page.inner_text("body").upper())

        section("Browser console")
        check("no page errors anywhere", not errors, "; ".join(errors[:3]))

        if not HEADLESS:
            page.wait_for_timeout(1500)
        browser.close()

    print("\n" + ("-" * 56))
    if fails:
        print("%d check(s) failed:" % len(fails))
        for f in fails:
            print("  - " + f)
        sys.exit(1)
    if skips:
        print("All checks passed (%d skipped)." % len(skips))
    else:
        print("All checks passed.")


if __name__ == "__main__":
    main()
