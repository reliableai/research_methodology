# Breakout 6: Peer Review Poker

**Session:** 3, Part C (Peer Review and Responsibility)
**Duration:** 30 minutes
**Replaces/enhances:** Peer review exercise
**Setup:** Runs in parallel within groups of 4. Sticky-note cards (no pre-cut decks).

---

## Learning Goal

Gamification makes peer review less awkward — you're "playing a card," not "attacking a colleague." The confirmation mechanism (2+ people play the same card) surfaces real consensus issues while filtering noise. The challenge mechanism prevents lazy card-playing.

**Scaling note:** With 65 students, presentations run **in parallel within groups of 4**. Each student presents to 3 peers. This means all 65 students present and review, in the same 30 minutes it would take for 3 sequential full-class presentations. Uses sticky notes instead of pre-cut card decks.

---

## Setup (3 min)

Each student gets a **flaw reference sheet** (see below), a **scoring sheet**, and a **small stack of sticky notes** (at least 12 per student — 3 cards x 4 presentations).

> "You'll each present your research design to your group — 3 minutes each. While someone is presenting, the other 3 of you will listen for methodological flaws. If you spot one, write the flaw name on a sticky note and place it face-down. After the presentation, flip all sticky notes. If 2 or more of you wrote the same flaw, that's a confirmed weakness — the presenter responds. If only 1 person spotted it, they must justify. Points for confirmed catches, penalty for unjustified solo plays."

The scoring creates stakes. The face-down mechanism prevents groupthink. With 3 reviewers per presentation, a "confirmed" flaw requires 2 of 3 — a meaningful consensus bar.

---

## Flaw Reference Sheet (1 per student, replaces pre-cut card decks)

Students use this reference to identify which flaw to write on their sticky note. Print 65 copies.

```
┌─────────────────────────────────────────────────────────────────┐
│  PEER REVIEW POKER — FLAW REFERENCE                             │
│                                                                 │
│  When you spot a flaw, write its NUMBER and NAME on a           │
│  sticky note. Place face-down until reveal.                     │
│                                                                 │
│  1. UNFALSIFIABLE HYPOTHESIS                                    │
│     No possible result would disprove this claim.               │
│     "We show X is meaningful" without defining meaningful.      │
│                                                                 │
│  2. CONSTRUCT MISMATCH                                          │
│     The metric doesn't measure what you care about.             │
│     Goal is "useful clusters" but metric is silhouette score.   │
│                                                                 │
│  3. MISSING BASELINE                                            │
│     An obvious comparison is absent. (Name it when you play!)   │
│     Custom neural method but no Sentence-BERT + K-means.        │
│                                                                 │
│  4. LEAKY EVALUATION                                            │
│     Test data influenced design decisions.                      │
│     Metric chosen after seeing results. Preprocessing on all.   │
│                                                                 │
│  5. POST-HOC RATIONALIZATION                                    │
│     The story was written after seeing the results.             │
│     Hypotheses match results too perfectly. HARKing.            │
│                                                                 │
│  6. PRECISION THEATER                                           │
│     False precision masking real uncertainty.                   │
│     4 decimal places, no error bars, single-run results.        │
│                                                                 │
│  7. SURVIVORSHIP BIAS                                           │
│     Only evaluated where the method works.                      │
│     Edge cases excluded. Failure cases not discussed.           │
│                                                                 │
│  8. THE PROBLEM ISN'T A PROBLEM                                 │
│     No one would actually need this solved.                     │
│     No stakeholder. "We do X because we can."                   │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

Below are the detailed card descriptions for instructor reference (and for students who want more detail). You do NOT need to print these as individual cards — the reference sheet above plus sticky notes is sufficient for 65 students.

### Card 1: Unfalsifiable Hypothesis

```
┌─────────────────────────────────────────┐
│              FRONT                       │
│                                         │
│         UNFALSIFIABLE                   │
│         HYPOTHESIS                      │
│                                         │
│            [?!]                          │
│                                         │
│  "No possible result would              │
│   disprove this claim"                  │
│                                         │
├─────────────────────────────────────────┤
│              BACK                        │
│                                         │
│  Play this when:                        │
│  • A hypothesis has no clear            │
│    falsification criterion              │
│  • "We show that X is meaningful"       │
│    without defining meaningful          │
│  • No result could count as failure     │
│                                         │
│  Example: "Our method discovers         │
│  underlying structure in data"          │
│  → What structure? How would you        │
│    know if it didn't?                   │
│                                         │
└─────────────────────────────────────────┘
```

### Card 2: Construct Mismatch

```
┌─────────────────────────────────────────┐
│              FRONT                       │
│                                         │
│         CONSTRUCT                       │
│         MISMATCH                        │
│                                         │
│           [=/=]                          │
│                                         │
│  "The metric doesn't measure            │
│   what you care about"                  │
│                                         │
├─────────────────────────────────────────┤
│              BACK                        │
│                                         │
│  Play this when:                        │
│  • The stated goal and the evaluation   │
│    metric measure different things      │
│  • "We want X" but "We measure Y"      │
│  • Intrinsic metric used as success     │
│    criterion without validation         │
│                                         │
│  Example: Goal is "useful clusters"     │
│  but metric is silhouette score         │
│  → Silhouette measures geometric        │
│    separation, not usefulness           │
│                                         │
└─────────────────────────────────────────┘
```

### Card 3: Missing Baseline

```
┌─────────────────────────────────────────┐
│              FRONT                       │
│                                         │
│           MISSING                       │
│           BASELINE                      │
│                                         │
│           [___]                          │
│                                         │
│  "An obvious comparison                 │
│   is absent"                            │
│                                         │
├─────────────────────────────────────────┤
│              BACK                        │
│                                         │
│  Play this when:                        │
│  • A simple/obvious method is not       │
│    compared against                     │
│  • Only weak baselines are included     │
│  • A strong off-the-shelf solution      │
│    is ignored                           │
│                                         │
│  When you play this card, you MUST      │
│  name the missing baseline.             │
│                                         │
│  Example: Custom neural method but      │
│  no comparison to Sentence-BERT +       │
│  K-means (3 lines of code)             │
│                                         │
└─────────────────────────────────────────┘
```

### Card 4: Leaky Evaluation

```
┌─────────────────────────────────────────┐
│              FRONT                       │
│                                         │
│           LEAKY                         │
│         EVALUATION                      │
│                                         │
│           {~~}                           │
│                                         │
│  "Information from test data            │
│   leaked into the method"               │
│                                         │
├─────────────────────────────────────────┤
│              BACK                        │
│                                         │
│  Play this when:                        │
│  • Test data influenced design          │
│    decisions                            │
│  • Preprocessing was fit on full        │
│    dataset before splitting             │
│  • Hyperparameters were tuned on        │
│    the same data used for evaluation    │
│  • Evaluation metric was chosen after   │
│    seeing results                       │
│                                         │
│  Example: "We tried 5 metrics and       │
│  report the one where we do best"       │
│                                         │
└─────────────────────────────────────────┘
```

### Card 5: Post-Hoc Rationalization

```
┌─────────────────────────────────────────┐
│              FRONT                       │
│                                         │
│          POST-HOC                       │
│       RATIONALIZATION                   │
│                                         │
│           [<<]                           │
│                                         │
│  "The story was written after           │
│   seeing the results"                   │
│                                         │
├─────────────────────────────────────────┤
│              BACK                        │
│                                         │
│  Play this when:                        │
│  • Hypotheses sound like they were      │
│    written to match results             │
│  • "We hypothesized X" where X is       │
│    exactly what they found              │
│  • The narrative is too clean —         │
│    everything works perfectly           │
│  • HARKing (Hypothesizing After         │
│    Results are Known)                   │
│                                         │
│  Example: "We hypothesized that k=12    │
│  would be optimal" — really? Before     │
│  you ran the experiment?                │
│                                         │
└─────────────────────────────────────────┘
```

### Card 6: Precision Theater

```
┌─────────────────────────────────────────┐
│              FRONT                       │
│                                         │
│         PRECISION                       │
│          THEATER                        │
│                                         │
│         [0.0001]                         │
│                                         │
│  "False precision masking               │
│   real uncertainty"                     │
│                                         │
├─────────────────────────────────────────┤
│              BACK                        │
│                                         │
│  Play this when:                        │
│  • Results reported with more decimal   │
│    places than variance justifies       │
│  • No error bars, confidence            │
│    intervals, or variance reported      │
│  • "Improvement" is within noise range  │
│  • Single-run results presented as      │
│    definitive                           │
│                                         │
│  Example: "0.7834 vs 0.7812" with no   │
│  std reported — likely ±0.03 variance   │
│  makes this difference meaningless      │
│                                         │
└─────────────────────────────────────────┘
```

### Card 7: Survivorship Bias

```
┌─────────────────────────────────────────┐
│              FRONT                       │
│                                         │
│        SURVIVORSHIP                     │
│            BIAS                         │
│                                         │
│           [///]                          │
│                                         │
│  "Only evaluated where                  │
│   the method works"                     │
│                                         │
├─────────────────────────────────────────┤
│              BACK                        │
│                                         │
│  Play this when:                        │
│  • Failure cases are not discussed      │
│  • Evaluation only covers cases where   │
│    the method applies                   │
│  • Edge cases, outliers, or hard        │
│    cases are excluded without           │
│    justification                        │
│  • "We removed X% of data because      │
│    our method doesn't handle it"        │
│                                         │
│  Example: "We evaluate on conversations │
│  with >5 turns" — what about short     │
│  conversations? Are they not real?      │
│                                         │
└─────────────────────────────────────────┘
```

### Card 8: The Problem Isn't a Problem

```
┌─────────────────────────────────────────┐
│              FRONT                       │
│                                         │
│       THE PROBLEM                       │
│     ISN'T A PROBLEM                     │
│                                         │
│          [0_o]                           │
│                                         │
│  "No one would actually                 │
│   need this solved"                     │
│                                         │
├─────────────────────────────────────────┤
│              BACK                        │
│                                         │
│  Play this when:                        │
│  • No stakeholder is identified         │
│  • The problem is artificial or         │
│    contrived                            │
│  • The research question is really an   │
│    engineering task                     │
│  • "We do X because we can" rather      │
│    than "because someone needs it"      │
│                                         │
│  Example: "We cluster conversations     │
│  to discover structure" — who wants     │
│  this structure? What would they do     │
│  with it?                               │
│                                         │
└─────────────────────────────────────────┘
```

---

## Scoring Sheet (1 per student — 65 copies)

Simplified for within-group play with 3 other group members presenting.

```
┌─────────────────────────────────────────────────────────────────┐
│  PEER REVIEW POKER — SCORING SHEET            Name: _________  │
│                                           Group #: _________    │
│                                                                 │
│  You will review 3 presentations (the other members of your    │
│  group). For each, write up to 2 flaw names on sticky notes    │
│  and place face-down during the presentation.                   │
│                                                                 │
│  Presenter 1: ____________________                              │
│  Flaw(s) I played: ________________  ________________           │
│  Confirmed (2+ same)? ____  Solo justified? ____                │
│  Points: ____                                                   │
│                                                                 │
│  Presenter 2: ____________________                              │
│  Flaw(s) I played: ________________  ________________           │
│  Confirmed (2+ same)? ____  Solo justified? ____                │
│  Points: ____                                                   │
│                                                                 │
│  Presenter 3: ____________________                              │
│  Flaw(s) I played: ________________  ________________           │
│  Confirmed (2+ same)? ____  Solo justified? ____                │
│  Points: ____                                                   │
│                                                                 │
│  ─────────────────────────────────────────────────────────────  │
│  SCORING:                                                       │
│  +1 for each flaw you played that was confirmed (2+ players)   │
│  -1 for each solo play you couldn't justify to the group       │
│  +2 BONUS: solo play the group votes valid after your argument │
│                                                                 │
│  MY TOTAL: ____                                                 │
│                                                                 │
│  ─────────────────────────────────────────────────────────────  │
│  AS PRESENTER — flaws confirmed against MY design:              │
│  1. ____________________________________________________________│
│  2. ____________________________________________________________│
│  3. ____________________________________________________________│
│  My response / what I'd change:                                 │
│  _______________________________________________________________│
│  _______________________________________________________________│
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## Running the Game

### Rules Recap (project or read aloud)

```
PEER REVIEW POKER — RULES

Within your group of 4, you will take turns presenting.
Each round: 1 presenter, 3 reviewers.

1. Presenter presents their research design (3 min)

2. While listening, reviewers write 0-2 flaw names on sticky
   notes (one flaw per note). Place face-down.
   (0 notes is fine — not every design has every flaw)

3. After presentation: "Cards up!" All reviewers flip simultaneously.

4. CONFIRMED WEAKNESS (2+ reviewers wrote the same flaw):
   → Presenter responds (30 sec): defend or acknowledge
   → Reviewers who played this flaw: +1 point each

5. SOLO PLAY (only 1 reviewer wrote a flaw):
   → Reviewer justifies (30 sec): explain specifically
   → Other 2 reviewers + presenter vote: valid or false alarm?
   → If valid: +2 points (bonus for unique insight)
   → If false alarm: -1 point

6. Rotate. Next person presents. Repeat until all 4 have presented.

TOTAL TIME: 4 presenters × ~6 min = ~24 min
```

### Timing Per Presenter (within group)

| Phase | Duration |
|-------|----------|
| Presentation | 3 min |
| Sticky note reveal + confirmed weaknesses | 1.5 min |
| Solo play justifications + votes | 1.5 min |
| **Total per presenter** | **~6 min** |

4 presenters × 6 min = 24 min of within-group play + 3 min setup + 3 min full-class synthesis = 30 min.

### Keeping 16 Groups on Time

Project a visible timer. Announce transitions:
- **T+0:** "First presenter — go."
- **T+3:** "Cards up! Reveal and discuss."
- **T+6:** "Rotate. Second presenter — go."
- **T+12:** "Halfway! Third presenter — go."
- **T+18:** "Last presenter — go."
- **T+24:** "Stop. Tally your scores."

Table captains help enforce timing within their groups.

### Facilitator Tips

- **First round is slow.** Expect the first presenter to take 7-8 min as groups figure out the mechanics. That's fine — rounds 2-4 will be faster. Budget accordingly.
- **No sticky notes played:** Either the design is solid (celebrate it!) or reviewers are being timid. Walk by the group and say: "Truly no flaws? I'll play one for you..." and demonstrate.
- **Too many sticky notes.** Cap at 2 per reviewer per presentation to prevent shotgunning.
- **Presenter gets defensive:** Remind: "In real peer review, you get to respond to reviewers too. This is practice."
- **The "Problem Isn't a Problem" card:** This is the hardest to play and the most valuable. If you don't hear it being used as you circulate, mention it during the synthesis: "Did anyone play #8? No? Let me show you where it applies..."
- **Groups finish early.** Have them discuss: "Which flaw was hardest to spot in your own work? Which card should you play against yourself?"

---

## After the Game: Full-Class Synthesis (3 min)

Since the game ran in parallel, you need to aggregate results across 16 groups. **Poll by show of hands:**

> "Raise your hand if flaw #1 — Unfalsifiable Hypothesis — was confirmed at least once in your group."

Count hands for each of the 8 flaws. Write tallies on the board:

| # | Flaw | Groups where confirmed |
|---|------|----------------------|
| 1 | Unfalsifiable Hypothesis | /16 |
| 2 | Construct Mismatch | /16 |
| 3 | Missing Baseline | /16 |
| 4 | Leaky Evaluation | /16 |
| 5 | Post-Hoc Rationalization | /16 |
| 6 | Precision Theater | /16 |
| 7 | Survivorship Bias | /16 |
| 8 | Problem Isn't a Problem | /16 |

This takes ~2 minutes and produces a powerful visual: "Missing Baseline was confirmed in 14 out of 16 groups. That's the most common flaw in the room. And it's the most common flaw in published ML papers too."

> "These are the same patterns that plague published research. You're now equipped to spot them — in others' work AND in your own. The meta-skill: before you submit a paper, play these 8 cards against your own work. If any of them stick, fix it before a reviewer finds it."

---

## Common Pitfalls & Instructor Notes

- **Students play sticky notes randomly to game the score.** The -1 penalty for unjustified solo plays prevents this. Also, with only 3 reviewers, peer pressure is strong.
- **Presentations are too short to have flaws.** That's actually fine — a design so brief it can't be critiqued IS a flaw (lack of specificity). If someone presents a vague 1-minute design, "Unfalsifiable Hypothesis" and "Construct Mismatch" almost certainly apply.
- **Students feel attacked.** Frame as: "This is the nicest version of peer review you'll ever get. Real reviewers don't give you warning cards." Also emphasize: confirmed weaknesses are gifts — they show you what to fix BEFORE submission.
- **Groups of 5 (one group will be uneven).** Works fine — 4 reviewers per presentation makes confirmation easier (2 of 4 instead of 2 of 3). No rule changes needed.
- **3-minute presentations feel too short.** That's intentional. In 3 minutes you can only cover the essentials — problem, hypothesis, evaluation plan. Students who haven't thought clearly about their design will struggle to fill 3 minutes. That IS the feedback.
- **Some groups are much louder than others.** Normal. As long as they're playing the game, the volume is fine. Walk by quiet groups to check they're engaged, not stuck.
- **The scoring sheet has a "as presenter" section.** Encourage students to fill this in — it turns the feedback into something actionable they take home. The confirmed flaws against their own design are the most valuable output of the exercise.
