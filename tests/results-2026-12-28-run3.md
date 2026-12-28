# Test results 2026-12-28, run 3

1 of 8 passed. Screen errors seen: 0.
Screenshots: tests/screenshots/2026-12-28-run3/

1. FAIL: Sign in opens the Morning Brief (did not see 'Good morning')
2. FAIL: Ravi sees projects, meetings and other tasks under their own categories (did not see 'Projects to focus on')
3. FAIL: An urgent item shows why, owner, deadline and original message (Not on screen: //section[@data-list='urgent']//a[contains(.,'Release bug')])
4. PASS: Done returns to the brief and lists the item as handled
5. FAIL: A reminder can be edited and sent from Blocked (Exception calling "Wait" with "1" argument(s): "One or more errors occurred.")
6. FAIL: An assigned teammate shows on the item (Exception calling "Wait" with "0" argument(s): "One or more errors occurred.")
7. FAIL: Changes are still there after reloading (Exception calling "Wait" with "0" argument(s): "One or more errors occurred.")
8. FAIL: Activity is grouped by project and opens the original (Exception calling "Wait" with "0" argument(s): "One or more errors occurred.")
