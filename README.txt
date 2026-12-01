LHAAMC Adult Postoperative Cardiac Surgery Insulin Infusion Calculator
LH MED16.2.02 — Continuous Infusion of Regular Insulin, Attachment 3
Build 2026-11-30b

OPEN / DEPLOY
Extract the ZIP and open index.html in a current browser. index.html is fully
self-contained and works without a build, login, or internet connection.
For GitHub Pages, upload index.html to a distinct folder such as
cardiac-surgery-insulin/. Keep this separate from general ICU insulin and
subcutaneous correction-scale calculators; this is a different protocol.

SOURCE
The three photographs supplied by the user on November 30, 2026 are the
sole dosing source. Reference copies are included in source-pages/.
User-confirmed clarification on November 30, 2026: if glucose exceeds 390
and the infusion is already on Scale D at 37 units/hour, maintain 37 units/hour
unless a reduction/hold rule applies. This is separate from the photographed
source and must be verified against the active order. No revision/approval
date can be established from these photographs.
Confirm the current institution-approved protocol and active patient order.
Local clinical validation is required before clinical deployment.

FUNCTIONS
- New infusion within the first 24 postoperative hours: one glucose >150;
  start on Scale A. At <=150, the new-initiation threshold is not met.
- First titration after OR continuation uses Scale A.
- Running infusion: <120 decreases one scale; two consecutive >150 on the
  same confirmed scale increase one scale. Scale remains bounded A through D.
- Each scale's ordinary table is transcribed and displayed in full.
- Units/hour and mL/hour are equal only at the confirmed 1 unit/mL standard.
- Glucose <70: stop, notify, hypoglycemia treatment options from source.
- 70-80: hold, notify; 81-90: hold under the conservative interpretation below.
  Recheck in 30 minutes, then hourly for 4 hours per the source.
- Restart on Scale A when >150 during that specified 70-90 hold follow-up;
  no automatic restart after <70, uncertain hold cause, or outside follow-up.
- New nutrition hold / made NPO: arithmetic for 50% of current actual rate.
  Mark this only when that reduction has not already been applied.
- Decline >50 mg/dL over an entered 60 minutes: 50% of current actual rate
  and provider notification. Other intervals with >50 decline need review;
  no normalization to hourly is invented.
- Provider notification when >200 mg/dL.
- Two-nurse independent verification reminder for bag/rate changes.
- Hourly default monitoring; the conditional q2h rule is displayed, never
  inferred from one prior reading. Clinical changes prompt hourly monitoring.

SOURCE AMBIGUITIES / IMPLEMENTATION LIMITS
1. Scale B prints both 100-112 => 1 unit/h and 112-123 => 2 units/h. Both
   ranges are retained. If an effective Scale B lookup reaches 112 (e.g. C
   decreases to B), no rate is calculated. If an entered current B decreases
   to A, lookup uses A; that may be unambiguous at the same glucose.
2. Every photographed table ends at 390. The user-confirmed continuation
   rule now maintains 37 units/hour ONLY when already running Scale D at 37
   and glucose >390. Provider notification remains. Other scales/rates and
   initiation/restart above 390 require review; no automatic jump to 37.
   Applicable single 50% reduction rules still yield 18.5 from a current 37;
   overlapping reductions or non-hourly decline still require review. At
   <=390, ordinary table titration resumes (e.g. D at 387 -> 36 units/hour).
3. The hold wording is “less than 81-90 mg/dL.” This app conservatively
   interprets 81-90 as hold and prominently flags the interpretation.
4. At 91-99 the table gives 0 units/h; the separate 30-minute / 4-hour
   instructions describe 70-90. Follow-up for 91-99 requires clarification.
5. If BOTH nutrition-hold and rapid-decline 50% rules apply, no combined rate
   is calculated. Do not apply two sequential reductions automatically.
6. A single 50% exception uses the CURRENT ACTUAL rate, not half the ordinary
   table rate. Ordinary table lookup is reference only. The exception result
   does not automatically establish the next active scale; confirm that plan.
   A table-zero / 50% conflict produces review rather than an inferred rate.
7. D50 options apply to the source pathway for NPO/high-dose vasoactives:
   <30: 30 mL; 30-49: 25 mL; 50-59: 20 mL; 60-69: 15 mL, IV push.
   The source IV table lists 60-70 but its hypoglycemia trigger is <70;
   at exactly 70 the app follows the hold/provider-notification band and
   does not automatically give D50. IV recheck timing is “per protocol”;
   no numerical IV recheck interval is invented.
8. PO gel / beverage options are presented for verification against the
   hypoglycemia order. The tool does not instruct giving all listed options.
9. No doses for DKA, hyperosmolar states, preoperative cardiac surgery,
   different concentrations, automatic basal/SC transition, or insulin bolus.

LOGGING / REPORTS
All successful calculations, holds and review events are logged regardless
of elapsed time. Source monitoring remains hourly unless its conditions permit
otherwise. Invalid inputs are not logged. Recommendations never count as
administration; record actual changes in the separate actual-action form.
Reports filter by LOGGED time for all / last 12 / 24 / 48 hours. CSV includes
measurement time, inputs, calculated rate, actual rate, notes and advisories.
Print / Save PDF supports a result or the filtered event log.
JSON export/import retains the log. Imported recommendation results are
recalculated from original inputs; they are not trusted from saved outputs.
Calculation-rule provenance is retained: old logs without a rule version use
the original no-rate-above-390 rule so their historical review events are not
converted into 37-unit/hour recommendations on import.

PRIVACY / PERSISTENCE
No identifiers are requested or transmitted. Session logging is automatic;
device persistence is optional and OFF until selected. Enabling device saving
uses localStorage in that browser. It may fail in restricted/private contexts;
check status and download JSON. Only enable it on approved devices.
Turning device saving off removes that saved device copy but retains the log
in the open tab. Clearing inputs does not clear the log. Clearing the log
requires confirmation if entries are present. New patient/session needs a
deliberate log clear after any required export.

DEVELOPER FILES / TESTS
index.html is the self-contained deployable output. template.html, style.css,
logic.js and app.js are source. After source edits run python3 build.py.
Run node test.js for table-edge, full range coverage, eligibility, initiation,
scale movement, hold/restart, hypoglycemia, exception and validation tests.
Validation completed: 224 table-edge checks and all integer values 80-390;
workflow tests; programmatic DOM tests for logging, popups, stale results,
CSV, JSON import, persistence and print invocation.
Actual browser visual/print-layout testing was unavailable: the provided
Chromium launcher has no browser executable installed in this environment.
