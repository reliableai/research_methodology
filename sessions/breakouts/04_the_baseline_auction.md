# Breakout 4: The Baseline Auction

**Session:** 2, Part C (Baselines and Honest Reporting)
**Duration:** 20 minutes
**Replaces:** Baseline discussion section
**Groups:** ~16 groups of 4 students

---

## Learning Goal

A single well-chosen baseline can demolish or validate a paper's entire contribution. Students learn to think about baselines not as a checklist item but as the most powerful tool for testing whether a contribution is real.

---

## Setup (2 min)

Display the **Leaderboard Poster** (projector or large printout). Hand each group 3 **Baseline Bid Cards**.

> "You are reviewers for this paper. The authors claim state-of-the-art performance. Your job: propose the ONE baseline that would be most revealing — either it would confirm the contribution is real, or it would destroy the paper. Write your bid. We'll auction them off, and I'll reveal what each baseline actually scores."

---

## Leaderboard Poster (project or print large)

```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│              ConvCluster-2024 Benchmark Results                  │
│              ══════════════════════════════════                  │
│                                                                 │
│  Task: Cluster 5,000 customer support conversations by topic    │
│  Metric: Adjusted Rand Index (ARI)                              │
│  Ground truth: Expert-labeled topic categories (23 topics)      │
│                                                                 │
│  ┌──────────────────────────────────┬───────┐                   │
│  │ Method                           │  ARI  │                   │
│  ├──────────────────────────────────┼───────┤                   │
│  │ Random assignment                │  0.02 │                   │
│  │ K-means on TF-IDF               │  0.42 │                   │
│  │ K-means on Word2Vec (avg)       │  0.45 │                   │
│  │ ★ ConvCluster (ours)            │  0.68 │                   │
│  └──────────────────────────────────┴───────┘                   │
│                                                                 │
│  "ConvCluster achieves state-of-the-art performance,            │
│   significantly outperforming all baselines."                   │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## Baseline Bid Cards (3 per group — they pick the best one to submit)

```
┌─────────────────────────────────────────────────────────────────┐
│  BASELINE BID                                 Group: _______    │
│                                                                 │
│  Proposed baseline:                                             │
│  _______________________________________________________________│
│                                                                 │
│  What it tests:                                                 │
│  _______________________________________________________________│
│  _______________________________________________________________│
│                                                                 │
│  My prediction — it will score: _______                         │
│                                                                 │
│  If it scores HIGHER than ConvCluster:                          │
│  This proves: _________________________________________________ │
│  _______________________________________________________________│
│                                                                 │
│  If it scores LOWER than ConvCluster:                           │
│  This proves: _________________________________________________ │
│  _______________________________________________________________│
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## Phase 1: Bidding (10 min)

Each group gets **1 bid card** (not 3 — with 16 groups, 1 per group is enough variety). Groups discuss and fill it out.

**Project these nudge questions:**
- "What's the simplest method you know that uses modern embeddings?"
- "What would a 2024 practitioner try first before building a custom model?"
- "Is there a baseline that tests whether you even need the 'deep learning' part?"
- "What about human performance?"

**The key question:** "What method, if it beat ConvCluster, would make the paper's contribution disappear?"

---

## Phase 2: The Auction (5 min)

**With 16 groups, don't have each group present.** Instead:

1. **Collect all 16 bid cards** (or have groups hold them up).
2. **Cluster the bids on the board.** Read through quickly and group them:
   > "7 groups proposed some form of Sentence-BERT baseline. 4 groups proposed human performance. 3 groups proposed LLM-based clustering. 2 groups proposed something else — [read those]."
3. **Quick vote:** "Which baseline category do you think is most revealing?" Show of hands.

This takes 3 minutes instead of 16 x 30 seconds, and the clustering itself teaches something: convergent thinking suggests the missing baseline is "obvious" — which makes its absence from the paper even more damning.

---

## Phase 3: The Reveal (5 min)

Instructor reveals pre-prepared "results" one at a time. Add them to the leaderboard:

```
┌──────────────────────────────────────┬───────┬──────────────────┐
│ Method                                │  ARI  │ Verdict          │
├──────────────────────────────────────┼───────┼──────────────────┤
│ Random assignment                     │  0.02 │                  │
│ K-means on TF-IDF                    │  0.42 │                  │
│ K-means on Word2Vec (avg)            │  0.45 │                  │
│ ★ ConvCluster (ours)                 │  0.68 │                  │
│──────────────────────────────────────│───────│──────────────────│
│ K-means on Sentence-BERT             │  0.71 │ ← KILLS PAPER   │
│ Agglomerative on Sentence-BERT       │  0.65 │ ← competitive    │
│ K-means on OpenAI ada-002            │  0.73 │ ← KILLS PAPER   │
│ Human inter-annotator agreement      │  0.78 │ ← ceiling        │
│ Majority-class assignment            │  0.08 │ ← floor          │
│ HDBSCAN on Sentence-BERT            │  0.63 │ ← competitive    │
└──────────────────────────────────────┴───────┴──────────────────┘
```

**The punchline:** K-means on Sentence-BERT — an off-the-shelf, zero-research, 3-lines-of-code method — scores **0.71**, beating ConvCluster's **0.68**. The entire paper's contribution collapses.

Even worse: K-means on OpenAI embeddings hits **0.73**. The "novel deep learning approach" adds negative value compared to a commodity API call.

---

## Instructor Synthesis

> "The authors weren't lying. ConvCluster does beat TF-IDF and Word2Vec. But those baselines are from 2013. The question was never 'can you beat bag-of-words?' — the question was 'do you add value beyond what's freely available in 2024?'"
>
> "This is why baseline selection is not a formality. It's an honesty test. **Your baselines define what counts as a contribution.** Weak baselines make any method look good. Strong baselines force you to earn your contribution."

### The Baseline Selection Principle

> Choose baselines that, if they won, would make your paper unnecessary. If your method still wins, the contribution is real.

### Connect to Incentives

> "Why do authors choose weak baselines? Not usually because they're dishonest — but because they're not incentivized to include the baseline that might beat them. This is where methodology becomes responsibility: you have to include the baseline you're afraid of."

---

## Adapting the Reveal

The pre-prepared results above are designed to make a specific point (strong off-the-shelf embeddings kill the paper). If groups propose baselines not in the list, you can:

1. **Improvise a plausible score** — most strong baselines will land in 0.60-0.75 range
2. **Acknowledge it** — "Good call, I don't have that precomputed, but let's reason about where it would land"
3. **Use it as discussion** — "What do we think this would score? Why?"

The exact numbers don't matter. The pattern matters: commodity solutions in 2024 are very strong, and any "novel" method must beat them.

---

## Common Pitfalls & Instructor Notes

- **Groups only propose weak baselines.** Prompt: "Those are all from Tier 1 or 2. What's a Tier 3 baseline — something that would genuinely threaten the paper?"
- **Groups propose exotic baselines.** Good — but push: "Could an average practitioner run this in an afternoon? The most devastating baselines are usually simple."
- **Students feel bad for the fictional authors.** Good — that empathy will make them more careful with their own baselines.
- **All 16 groups propose the same thing.** Great outcome — "16 out of 16 reviewer groups identified the same missing baseline. And yet the paper didn't include it. Why?"
- **Bid collection is slow with 16 groups.** Have table captains collect from their 4 groups and bring forward. Or skip physical collection and just ask: "Raise your hand if your baseline uses Sentence-BERT." Count and cluster verbally.
