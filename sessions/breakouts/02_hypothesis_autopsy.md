# Breakout 2: Hypothesis Autopsy

**Session:** 1, Part B (Hypotheses, Claims, and Self-Deception)
**Duration:** 28 minutes
**Replaces:** Paper abstract analysis breakout
**Groups:** ~16 groups of 4 students (4 groups per forensic role)

---

## Learning Goal

Students analyze the same flawed abstract through different critical lenses. The adversarial framing (prosecutor, defense, reviewer, author) makes them more incisive than "find what's wrong." The defense attorney role is particularly valuable — it forces constructive thinking.

---

## Setup (2 min)

Hand out the **ClusterNet abstract** (one copy per student — 65 copies). Assign each group a forensic role: 4 groups per role. Project the role card text, or print 4 copies per role (16 total).

> "This abstract was submitted to a conference. It has problems — but also potential. Each group will examine it from a different perspective. Read your role assignment carefully. You have 12 minutes to prepare your analysis, then same-role groups will consolidate and elect a spokesperson."

---

## The ClusterNet Abstract (Handout — 1 per student)

```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│                CLUSTERNET: A DEEP LEARNING APPROACH              │
│             FOR CONVERSATIONAL STRUCTURE DISCOVERY               │
│                                                                 │
│  We propose ClusterNet, a novel deep learning approach for      │
│  conversation clustering. Our method leverages transformer-     │
│  based representations with a custom contrastive objective      │
│  to capture semantic similarity between multi-turn              │
│  conversations.                                                 │
│                                                                 │
│  We collect and annotate a new dataset of 8,000 customer        │
│  support conversations from an e-commerce platform.             │
│  Conversations are labeled by topic using three annotators,     │
│  with majority vote for disagreements.                          │
│                                                                 │
│  Experiments on our dataset show that ClusterNet significantly  │
│  outperforms baseline methods:                                  │
│                                                                 │
│       Method              NMI      ARI      Purity              │
│       ─────────────────────────────────────────────             │
│       K-means (TF-IDF)    0.42     0.38     0.51               │
│       K-means (Word2Vec)  0.45     0.41     0.54               │
│       ClusterNet (ours)   0.71     0.68     0.83               │
│                                                                 │
│  Our results demonstrate that ClusterNet produces meaningful    │
│  clusters that reveal underlying conversational structure,      │
│  enabling new applications in customer support analytics.       │
│                                                                 │
│  We release our code and model weights for reproducibility.     │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## Forensic Role Cards

### Card A — The Prosecutor

```
┌─────────────────────────────────────────────────────────────────┐
│  FORENSIC ROLE CARD                                  Group A    │
│                                                                 │
│  You are: THE PROSECUTOR                                        │
│                                                                 │
│  Your job: Find every claim that is NOT supported by the        │
│  evidence described. Write the indictment.                      │
│                                                                 │
│  For each unsupported claim, state:                             │
│  1. The exact claim (quote it)                                  │
│  2. What evidence would be needed to support it                 │
│  3. Why the evidence in the abstract is insufficient            │
│                                                                 │
│  Be specific. "It's vague" is not an indictment.               │
│  "The claim 'meaningful clusters' is unsupported because        │
│  no definition of 'meaningful' is provided and no extrinsic     │
│  evaluation validates utility" — that's an indictment.          │
│                                                                 │
│  Prepare a 2-minute prosecution statement.                      │
└─────────────────────────────────────────────────────────────────┘
```

### Card B — The Defense Attorney

```
┌─────────────────────────────────────────────────────────────────┐
│  FORENSIC ROLE CARD                                  Group B    │
│                                                                 │
│  You are: THE DEFENSE ATTORNEY                                  │
│                                                                 │
│  Your job: Steel-man the paper. Find the strongest version      │
│  of what the authors COULD have claimed given their evidence.   │
│                                                                 │
│  1. What IS legitimately supported by the evidence shown?       │
│  2. Rewrite the abstract so that every claim is honest          │
│     and supported — change claims, not evidence.                │
│  3. What additional experiments (1-2) would make the            │
│     original stronger claims legitimate?                        │
│                                                                 │
│  Your rewritten abstract should be something you'd be           │
│  comfortable defending at a conference. Keep what's real,       │
│  cut what's not.                                                │
│                                                                 │
│  Prepare a 2-minute defense: read your rewritten abstract       │
│  and explain what you changed and why.                          │
└─────────────────────────────────────────────────────────────────┘
```

### Card C — The Reviewer

```
┌─────────────────────────────────────────────────────────────────┐
│  FORENSIC ROLE CARD                                  Group C    │
│                                                                 │
│  You are: THE REVIEWER (for a top venue)                        │
│                                                                 │
│  Your job: Write a structured review.                           │
│                                                                 │
│  Format:                                                        │
│  SUMMARY (2 sentences): What the paper claims to do.            │
│                                                                 │
│  STRENGTHS (2-3 bullets): What's good about this work?          │
│                                                                 │
│  WEAKNESSES (3 bullets, ranked by severity):                    │
│  For each: state the weakness, explain why it matters,          │
│  and suggest how to fix it.                                     │
│                                                                 │
│  QUESTIONS FOR AUTHORS (2):                                     │
│  Questions that, if answered well, would change your            │
│  assessment.                                                    │
│                                                                 │
│  RECOMMENDATION: Accept / Weak Accept / Weak Reject / Reject   │
│  (with 1-sentence justification)                                │
│                                                                 │
│  Prepare a 2-minute review presentation.                        │
└─────────────────────────────────────────────────────────────────┘
```

### Card D — The Author (Revision)

```
┌─────────────────────────────────────────────────────────────────┐
│  FORENSIC ROLE CARD                                  Group D    │
│                                                                 │
│  You are: THE AUTHOR preparing a revision                       │
│                                                                 │
│  Your job: You wrote this paper and the reviews came back       │
│  saying "interesting direction but claims are not supported."   │
│  You need to plan a revision.                                   │
│                                                                 │
│  1. Identify the 3 biggest gaps between claims and evidence     │
│  2. For each gap, propose a concrete experiment that would      │
│     close it. Be specific:                                      │
│     - What would you run?                                       │
│     - What result would support the claim?                      │
│     - What result would make you weaken the claim?              │
│  3. Is there a claim you should DROP entirely? Which one?       │
│                                                                 │
│  You have 2 months and a budget for 500 more annotations.      │
│  What's your revision plan?                                     │
│                                                                 │
│  Prepare a 2-minute revision plan presentation.                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## Phase 1: Analysis (12 min)

Groups work on their assigned role. Project the nudge questions so table captains (or groups themselves) can self-facilitate:

**Nudge questions (project these):**
- **Prosecutor:** "Quote the exact words. What specific evidence is missing?"
- **Defense:** "The numbers ARE real. What can you legitimately say about 0.71 NMI vs 0.45?"
- **Reviewer:** "Would you stake your reputation on accepting this paper?"
- **Author:** "You have 2 months and budget for 500 annotations. Pick the ONE experiment that matters most."

---

## Phase 1.5: Role Cluster Consolidation (3 min)

Same as Breakout 1 — same-role groups find each other, compare notes, elect a spokesperson.

> "All Prosecutor groups, compare your indictments. Did you find the same problems? Pick a spokesperson. You have 3 minutes."

This is faster than Breakout 1 because students already know the drill.

---

## Phase 2: Presentations (8 min)

**4 spokespersons present** (2 min each), not 16 groups. Order matters:

1. **Prosecutor** first — sets the critical frame
2. **Defense** second — shows what's salvageable (contrast with prosecution)
3. **Reviewer** third — provides balanced assessment
4. **Author** last — shows the path forward

After each spokesperson, quick show of hands in their role cluster: "Did your group find something different? One sentence."

---

## Phase 3: Instructor Synthesis (2 min)

> "Notice the gap between what the Prosecutor found and what the Defense could save. That gap is where bad methodology lives. The Defense couldn't save 'meaningful clusters' or 'enabling new applications' — those claims have no evidence. But they COULD save 'our architecture outperforms these baselines on intrinsic clustering metrics for this dataset.' That's a real, if modest, finding."
>
> "The Author group showed what it would take to earn the bigger claims back. That's the key insight: **claims must be earned by evidence, and the gap between what you want to claim and what you can claim defines your experimental work.**"

### Key Points to Surface

Across the groups, these issues should emerge:
- **"Meaningful clusters"** — undefined and unfalsifiable
- **"Significantly outperforms"** — no statistical test, no confidence intervals, no variance reported
- **Baselines are weak** — no sentence-transformer baseline, no recent methods
- **"Our dataset"** — evaluated only on data the authors collected and annotated
- **"Reveal underlying structure"** — what structure? According to whom?
- **Majority vote for disagreements** — hides annotator disagreement, discards signal
- **No extrinsic evaluation** — high NMI doesn't mean useful clusters
- **"Enabling new applications"** — no application was tested

---

## Common Pitfalls & Instructor Notes

- **Prosecutor and Reviewer overlap too much.** The Prosecutor focuses on claim-evidence gaps specifically; the Reviewer provides a holistic assessment including strengths.
- **Defense group gives up.** Remind them: "The numbers are real. The code is released. There IS something here — your job is to find it."
- **Consolidation produces groupthink.** If all 4 Prosecutor groups found the same 2 issues, ask: "Did anyone find something the spokesperson didn't mention?" Hands up. This recovers unique insights.
- **Students unfamiliar with peer review.** Show a 1-minute example of a real review format before the exercise. With 65 PhD students, at least some will have review experience — ask "Who has reviewed a paper?" and leverage those students.
- **Room logistics for consolidation.** If the room makes it hard for groups to physically cluster, use a simpler approach: spokesperson stands and presents, then ask "Other Prosecutor groups — raise your hand if you found something different" and take 1-2 additions from the floor.
