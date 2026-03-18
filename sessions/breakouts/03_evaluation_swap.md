# Breakout 3: Evaluation Swap

**Session:** 2, Part B/C (Intrinsic vs Extrinsic, Ground Truth, Baselines)
**Duration:** 30 minutes
**Groups:** ~16 groups of 4, running as 8 swap pairs

---

## Learning Goal

Students practice designing evaluations end-to-end: choosing metrics, planning the evaluation workflow, and defining what they'll report. The adversarial swap forces them to think like reviewers. A mid-session reveal exposes a foundational gap most groups will have missed.

---

## Setup (2 min)

Hand each group an **Evaluation Plan Form** and an **Attack Sheet** (they'll use the attack sheet in Phase 2).

**With 16 groups:** Pre-assign swap pairs before class (Group 1↔2, 3↔4, 5↔6, etc. = 8 swap pairs). Seat paired groups near each other if possible. This avoids the logistics nightmare of shuffling 16 forms around the room.

> "Your team has been funded to study conversational clustering. Design a complete evaluation: what you'll measure, how you'll run the evaluation, and what you'll report. Be concrete — a reviewer will try to break your plan."

The competitive framing matters — it motivates careful design in Phase 1.

---

## Evaluation Plan Form (1 per group)

```
┌─────────────────────────────────────────────────────────────────┐
│  EVALUATION PLAN                              Group: _______    │
│                                                                 │
│  ═══════════════════════════════════════════════════════════     │
│  PART 1: METRICS                                                │
│  ═══════════════════════════════════════════════════════════     │
│                                                                 │
│  Primary metric:                                                │
│  Name: ________________________________________________________│
│  What it measures: ____________________________________________│
│  What it does NOT measure: _____________________________________│
│  Why this metric and not alternatives: _________________________│
│  _______________________________________________________________│
│                                                                 │
│  Secondary metric(s) (if any):                                  │
│  Name: ____________________  Complements primary because: _____│
│  _______________________________________________________________│
│                                                                 │
│  Success criterion (be specific — not just "higher is better"): │
│  "We consider our method successful if..."                      │
│  _______________________________________________________________│
│                                                                 │
│  ═══════════════════════════════════════════════════════════     │
│  PART 2: EVALUATION WORKFLOW                                    │
│  ═══════════════════════════════════════════════════════════     │
│                                                                 │
│  Ground truth:                                                  │
│  Source: _______________________________________________________│
│  Who provides labels: _________________________________________│
│  How many annotators: ______  Agreement threshold: ____________│
│  What happens when annotators disagree: _______________________│
│  Known limitations: ___________________________________________│
│                                                                 │
│  Data splits:                                                   │
│  How will you split data: _____________________________________│
│  How do you prevent leakage: __________________________________│
│                                                                 │
│  Baselines (at least 3):                                        │
│  1. ____________________________  Tests: ______________________│
│  2. ____________________________  Tests: ______________________│
│  3. ____________________________  Tests: ______________________│
│                                                                 │
│  Statistical validation:                                        │
│  How will you know the difference isn't noise: ________________│
│  _______________________________________________________________│
│                                                                 │
│  ═══════════════════════════════════════════════════════════     │
│  PART 3: REPORTING                                              │
│  ═══════════════════════════════════════════════════════════     │
│                                                                 │
│  Results table — what columns will you report:                  │
│  | Method | ____________ | ____________ | ____________ |        │
│                                                                 │
│  What failure cases will you show: ____________________________│
│  _______________________________________________________________│
│                                                                 │
│  What ablations will you run:                                   │
│  Remove __________________ → shows ___________________________│
│  Remove __________________ → shows ___________________________│
│                                                                 │
│  What result would mean FAILURE (your method doesn't work):     │
│  _______________________________________________________________│
│                                                                 │
│  What will you NOT claim (explicit scope limits):               │
│  _______________________________________________________________│
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## Attack Sheet (1 per group)

```
┌─────────────────────────────────────────────────────────────────┐
│  EVALUATION ATTACK                            Group: _______    │
│  (Attacking Group _______'s plan)                               │
│                                                                 │
│  YOUR MISSION: Find the most damaging flaw. Describe a          │
│  concrete system that would PASS their evaluation without       │
│  actually being useful.                                         │
│                                                                 │
│  THE EXPLOIT:                                                   │
│  "A system that simply ________________________________________│
│  would score well on their evaluation because __________________│
│  _______________________________________________________________│
│  but this system is useless because ____________________________│
│  _______________________________________________________________│
│                                                                 │
│  ─────────────────────────────────────────────────────────────  │
│                                                                 │
│  BONUS ATTACKS (if you find more):                              │
│                                                                 │
│  Metric flaw: ________________________________________________│
│  _______________________________________________________________│
│                                                                 │
│  Workflow flaw (leakage, bias, missing step): _________________│
│  _______________________________________________________________│
│                                                                 │
│  Reporting gap (what are they hiding?): _______________________│
│  _______________________________________________________________│
│                                                                 │
│  Missing baseline that would embarrass: _______________________│
│  _______________________________________________________________│
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## Phase 1: Design (10 min)

Groups fill out their Evaluation Plan Forms — all three parts. Circulate and push for specificity:

**On metrics:**
- "What exactly is your metric? Not 'accuracy' — accuracy of what prediction?"
- "You say NMI — NMI between what and what?"
- "Your success criterion says 'better than baselines' — by how much? How will you know it's not noise?"

**On workflow:**
- "Who are your annotators? How many? What question do you ask them?"
- "How do you prevent your design choices from leaking test set information?"
- "Why these three baselines and not others?"

**On reporting:**
- "If your method loses on one metric but wins on another, what do you report?"
- "What would a hostile reviewer want to see that you're not showing?"

**Common shortcuts to challenge:**
- "We'll use NMI" → "NMI between what and what?"
- "Human evaluation" → "Which humans? How many? What question do you ask them?"
- "We'll compare against baselines" → "Which ones? Why those?"
- "We'll report accuracy" → "Your results table has one column — is that enough?"

---

## Phase 2: The Swap (15 min)

Paired groups exchange evaluation plan forms directly (no collection needed — they're seated nearby).

Each group fills out their attack sheet. They have 10 minutes to find the exploit.

> "Your goal: describe a trivially simple — even stupid — system that would pass their evaluation with a good score but would be completely useless in practice. The more concrete and embarrassing the exploit, the better."

**Examples to seed thinking (share only if groups are stuck):**

| If their plan says... | A possible exploit... |
|---|---|
| "Silhouette score on embeddings" | A system that clusters by conversation length gets good silhouette because length is an easy-to-separate feature |
| "Purity with topic labels" | A system that makes 50,000 clusters (one per conversation) gets 100% purity |
| "Agreement with human labels, 3 annotators, majority vote" | A system that memorizes the most common label and always predicts it matches majority vote on common topics |
| "Improvement over K-means on TF-IDF" | A system that just uses Sentence-BERT embeddings with K-means (off-the-shelf, no research needed) beats TF-IDF easily |

After 10 minutes, pairs exchange attacks.

---

## Phase 3: Defense (5 min)

Within each swap pair, the attacking group reads their exploit aloud to the defending group (1 min). The defending group responds (30 sec):

- **"Valid attack, we'd need to revise"** — what would they change?
- **"We anticipated this because..."** — what in their plan already prevents it?

This runs in parallel across all 8 swap pairs — no full-class report-back needed.

**Instructor samples 2-3 exchanges for the full class (3 min):** While pairs are presenting to each other, circulate and listen. Pick the 2-3 most interesting attacks and ask those pairs to share with the room. Curate for variety (one Goodhart attack, one label attack, one trivial baseline attack).

---

<!-- ============================================================
     INSTRUCTOR NOTE: "System Under Test" reveal goes here.
     Insert after Phase 3, before the synthesis.
     The idea: most groups will have designed their entire
     evaluation around MODEL metrics without ever defining
     what the "system under test" actually is.
     ============================================================ -->

---

## Instructor Synthesis (3 min)

Key patterns to name:

> **"The Goodhart Attack"** — When a measure becomes a target, it ceases to be a good measure. Every intrinsic metric can be gamed by a system that optimizes the metric without solving the problem.

> **"The Trivial Baseline Attack"** — If a trivially simple system passes your evaluation, your evaluation doesn't test what you think it tests. This is why baselines exist: they define the floor of what "success" means.

> **"The Label Attack"** — If your ground truth is noisy, biased, or circular, then high scores on it mean nothing. The evaluation is only as good as the ground truth.

Connect to the evaluation trinity from the lecture:
1. **Construct validity:** Does your metric measure what matters? (The Goodhart Attack breaks this)
2. **Measurement validity:** Is your measurement procedure sound? (The Label Attack breaks this)
3. **Credibility:** Would a skeptic believe your results? (The Trivial Baseline Attack breaks this)

---

## Common Pitfalls & Instructor Notes

- **Groups design vague plans.** Phase 1 quality determines Phase 2 quality. The three-part structure helps — it's harder to be vague when you have to fill in specific columns for your results table.
- **Groups skip Part 3 (reporting).** Nudge them: "If you don't decide what to report before you run experiments, you'll cherry-pick after."
- **Attack groups can't find an exploit.** Project the examples table as a hint midway through Phase 2.
- **Attacks feel personal.** Emphasize: "You're attacking the evaluation, not the people. This is the same skill you need when reviewing your own work."
- **Pair interactions are uneven.** Some pairs finish fast, others struggle. Have a bonus prompt ready for fast pairs: "Now find a SECOND exploit. Can you break a different part of their plan?"
- **Sampling for full class is tricky with 8 pairs.** Ask: "Which pair found the most devastating attack? Raise your hand." Pick 2-3.
