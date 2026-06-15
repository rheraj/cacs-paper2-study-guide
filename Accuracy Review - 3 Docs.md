# CACS Paper 2 — Accuracy Review of 3 Documents

**Reviewed:** Paper2 Chapter Exercise Question.docx (200 Q) · Set1 60 Question Quiz.pdf (official Appendix B) · Set2 60 Question Quiz.docx
**Method:** All 90 numerical calculations re-computed independently in Python; every MCQ answer and explanation reviewed for logic and cross-document consistency.

## Bottom line

**Calculations: 100% correct.** All 90 worked calculations across the three documents check out exactly (90/90 pass). The harder multi-step items — performance attribution, collateral erosion ratio, FX margin-call trigger, accumulator max payment, bear put spread, NDF settlement — are all right, and the answer-key option letters match the worked numbers.

**Logic: solid, with 6 minor items below.** Only one is worth a real decision (Set2 Q3). The rest are cosmetic or live inside the official source.

---

## Items to review

### 1. Set2 Q3 — debatable answer (anchoring vs loss aversion) — *the one worth deciding*
The investor "refuses to sell a stock that has dropped 40%… waiting for it to get back to what I paid." Doc answers **b. Anchoring bias.**

This behaviour — refusing to realise a loss while hoping to break even — is the textbook **disposition effect, driven by loss aversion (option c).** The purchase price is an anchor, so both are present, but the *refusal to sell a loser* is classically loss aversion. Note the internal tension: **Paper2 Ch1 Q10** itself defines "holding onto losing investments hoping they rebound" as **loss aversion**. Recommend either changing the answer to (c) or rewording the stem so the anchoring element (not the hold-to-breakeven element) is clearly dominant.

### 2. Set1 Q14 — ambiguous (in the official source, not your error)
Options **b. Dollar-weighted Return** and **d. Internal Rate of Return** are the same measure — DWR is *defined* as the IRR of the cash flows. The key picks (d). Because both name the identical concept, the question is technically flawed. Flagged for awareness; nothing to fix in your derivative docs since they reproduce the official item faithfully.

### 3. Paper2 Ch2 Q27 — rounding label
Geometric return = 1.05 × 0.98 × 1.04 × 1.03 − 1 = **10.2265%**, which rounds to **10.23%**, but the option/answer is printed **10.22%**. Trivial; consider relabelling the option 10.23%.

### 4. Paper2 Ch1 Q16 — imprecise wording
Calls a "flattening yield curve" the recession predictor; strictly it is an *inverted* curve that signals recession. Answer (b) is still the best of the four options. Set2 Q1 handles the same idea correctly with "inverts." Optional wording tweak.

### 5. Set1 Q52 — typo in the official PDF
The 4th option prints "(b) and (b)" — should be "(b) and (d)." Does not affect the correct answer, (a) and (d).

### 6. Set2 Q5 — defensible but loose
"Corporate profits" is labelled a lagging indicator. It is sometimes classified as coincident, but given the other three options are all leading indicators (building permits, stock indices, weekly hours), (c) is the correct pick. No change needed.

---

## What was verified clean (highlights)

- **Performance attribution (Set1 Q10–12):** benchmark 12.75%, allocation +4.35%, selection −1.10%; allocation + selection = +3.25% = portfolio 16.00% − benchmark 12.75%. Internally consistent.
- **Collateral erosion ratio (Set1 Q57 / Paper2 10-Q29):** 43,600 / 1,195,600 = 3.65%.
- **FX margin chain (Set1 Q58–60):** margin position 9.65%, margin-call trigger 0.9970, max AUD 8,841,463.
- **Accumulator worst case (Set1 Q48):** 238 × 200 × 7.38 = EUR 351,288.
- **Bear put spread (Set1 Q41–42):** breakeven 97.50, max gain 175,000.
- **NDF settlement (Set1 Q18):** loss SGD 3,000 (settled at fixing rate, the correct convention — option b's 2,912.62 is the trap).
- **All time-value-of-money, CAPM, Gordon growth, current yield, dirty price, cross-rate, NAV, fee-structure and leverage items in Paper2 and Set2.**

## Cross-document consistency
Paper2 Chapter 9–10 reproduce official Set1 Q46–Q60 and all answers match (including the reframed Q56 where "All of the above" = the original a+b+c). The conceptual logic (TWR for manager skill vs IRR/DWR when cash-flow timing matters; lower-rate base currency → forward premium; lower correlation → higher coupon / lower strike) is applied consistently across all three docs.
