# Breakout 5: The Replication Crisis

**Session:** 3, Part A (Uncertainty, Noise, and Winner's Curse)
**Duration:** 30 minutes
**Replaces:** Thought experiment + choice enumeration breakout
**Groups:** ~16 groups of 4 students

---

## Learning Goal

Students literally experience the multiple comparisons problem. They make experimental design choices, see the full landscape of results, and realize their "winning" configuration was one of 64. The lesson lands harder than any lecture because they participated in the selection process.

---

## Setup (2 min)

Hand each group a **Decision Sheet**. Keep the **Results Table** hidden (do NOT project yet).

> "You're running a conversational clustering experiment. You have 6 design choices to make. Each has two options. Pick whichever you think is best — use your judgment, intuition, whatever you want. You have 3 minutes."

---

## Decision Sheet (1 per group)

```
┌─────────────────────────────────────────────────────────────────┐
│  EXPERIMENT DESIGN SHEET                      Group: _______    │
│                                                                 │
│  Make your choices. Circle ONE option per row.                  │
│                                                                 │
│  ┌─────┬─────────────────────┬──────────────┬──────────────┐    │
│  │  #  │ Design choice        │ Option A     │ Option B     │    │
│  ├─────┼─────────────────────┼──────────────┼──────────────┤    │
│  │  1  │ Embedding model      │ Sentence-    │ OpenAI       │    │
│  │     │                      │ BERT         │ ada-002      │    │
│  ├─────┼─────────────────────┼──────────────┼──────────────┤    │
│  │  2  │ Distance metric      │ Cosine       │ Euclidean    │    │
│  ├─────┼─────────────────────┼──────────────┼──────────────┤    │
│  │  3  │ Clustering algo      │ K-means      │ HDBSCAN      │    │
│  ├─────┼─────────────────────┼──────────────┼──────────────┤    │
│  │  4  │ Preprocessing        │ Stopwords    │ No stopword  │    │
│  │     │                      │ removed      │ removal      │    │
│  ├─────┼─────────────────────┼──────────────┼──────────────┤    │
│  │  5  │ Number of clusters   │ k = 10       │ k = 20       │    │
│  ├─────┼─────────────────────┼──────────────┼──────────────┤    │
│  │  6  │ Random seed          │ seed = 42    │ seed = 123   │    │
│  └─────┴─────────────────────┴──────────────┴──────────────┘    │
│                                                                 │
│  Your configuration code (e.g., AABBA = choices in order):     │
│  _______________________________________________________________│
│                                                                 │
│  Predicted ARI score (0-1, gut feeling): ___________            │
│                                                                 │
│  Why these choices (brief):                                     │
│  _______________________________________________________________│
│  _______________________________________________________________│
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## Phase 1: Choose (5 min)

Groups fill out their decision sheets. Encourage them to discuss and justify choices.

After 3 minutes, **poll by show of hands** (don't try to collect 16 configuration codes on the board — it's too slow):

> "Choice 1 — Embedding model. How many groups picked Sentence-BERT? [count] How many picked OpenAI? [count]"

Repeat for all 6 choices. Write the tallies on the board:

```
                        Option A    Option B
Embedding (SBERT/OAI):    9           7
Distance (Cos/Euc):      12           4
Algorithm (KM/HDB):      10           6
Preprocess (SW/No):       8           8
Clusters (10/20):        11           5
Seed (42/123):            7           9
```

This takes 2 minutes and immediately shows the class that they made different choices — setting up Phase 3.

---

## Phase 2: The Reveal (5 min)

Now project the **Full Results Table**. This shows ALL 64 possible configurations and their ARI scores.

> "Here are the results for all 64 configurations. Find yours."

### Full Results Table

The table is organized by configuration code (6 binary choices = 64 rows). Below is the full table. Print large or project.

```
┌────────────────────────────────────────────────────────────────────────────────┐
│  ALL 64 CONFIGURATIONS — Conversational Clustering ARI Scores                  │
│  Format: [Embedding]-[Distance]-[Algorithm]-[Preprocess]-[k]-[seed] → ARI     │
├────────────────────────────────────────────────────────────────────────────────┤
│                                                                                │
│  SBERT = Sentence-BERT    OAI = OpenAI ada-002                                │
│  COS = Cosine             EUC = Euclidean                                     │
│  KM = K-means             HDB = HDBSCAN                                      │
│  SW = Stopwords removed   NO = No stopword removal                            │
│  k10 = 10 clusters        k20 = 20 clusters                                  │
│  s42 = seed 42            s123 = seed 123                                     │
│                                                                                │
│  AAAAAA  SBERT-COS-KM-SW-k10-s42    │ 0.58                                   │
│  AAAAAB  SBERT-COS-KM-SW-k10-s123   │ 0.55                                   │
│  AAAABA  SBERT-COS-KM-SW-k20-s42    │ 0.52                                   │
│  AAAABB  SBERT-COS-KM-SW-k20-s123   │ 0.54                                   │
│  AAABAA  SBERT-COS-KM-NO-k10-s42    │ 0.61                                   │
│  AAABAB  SBERT-COS-KM-NO-k10-s123   │ 0.57                                   │
│  AAABBA  SBERT-COS-KM-NO-k20-s42    │ 0.50                                   │
│  AAABBB  SBERT-COS-KM-NO-k20-s123   │ 0.53                                   │
│  AABAAA  SBERT-COS-HDB-SW-k10-s42   │ 0.56                                   │
│  AABAAB  SBERT-COS-HDB-SW-k10-s123  │ 0.59                                   │
│  AABABA  SBERT-COS-HDB-SW-k20-s42   │ 0.48                                   │
│  AABABB  SBERT-COS-HDB-SW-k20-s123  │ 0.51                                   │
│  AABBAA  SBERT-COS-HDB-NO-k10-s42   │ 0.60                                   │
│  AABBAB  SBERT-COS-HDB-NO-k10-s123  │ 0.55                                   │
│  AABBBA  SBERT-COS-HDB-NO-k20-s42   │ 0.47                                   │
│  AABBBB  SBERT-COS-HDB-NO-k20-s123  │ 0.52                                   │
│  ABAAAA  SBERT-EUC-KM-SW-k10-s42    │ 0.54                                   │
│  ABAAAB  SBERT-EUC-KM-SW-k10-s123   │ 0.56                                   │
│  ABAABA  SBERT-EUC-KM-SW-k20-s42    │ 0.49                                   │
│  ABAABB  SBERT-EUC-KM-SW-k20-s123   │ 0.51                                   │
│  ABABAA  SBERT-EUC-KM-NO-k10-s42    │ 0.57                                   │
│  ABABAB  SBERT-EUC-KM-NO-k10-s123   │ 0.53                                   │
│  ABABBA  SBERT-EUC-KM-NO-k20-s42    │ 0.46                                   │
│  ABABBB  SBERT-EUC-KM-NO-k20-s123   │ 0.50                                   │
│  ABBAAA  SBERT-EUC-HDB-SW-k10-s42   │ 0.52                                   │
│  ABBAAB  SBERT-EUC-HDB-SW-k10-s123  │ 0.48                                   │
│  ABBABA  SBERT-EUC-HDB-SW-k20-s42   │ 0.45                                   │
│  ABBABB  SBERT-EUC-HDB-SW-k20-s123  │ 0.47                                   │
│  ABBBAA  SBERT-EUC-HDB-NO-k10-s42   │ 0.53                                   │
│  ABBBAB  SBERT-EUC-HDB-NO-k10-s123  │ 0.49                                   │
│  ABBBBA  SBERT-EUC-HDB-NO-k20-s42   │ 0.44                                   │
│  ABBBBB  SBERT-EUC-HDB-NO-k20-s123  │ 0.46                                   │
│  BAAAAA  OAI-COS-KM-SW-k10-s42      │ 0.64                                   │
│  BAAAAB  OAI-COS-KM-SW-k10-s123     │ 0.62                                   │
│  BAAABA  OAI-COS-KM-SW-k20-s42      │ 0.57                                   │
│  BAAABB  OAI-COS-KM-SW-k20-s123     │ 0.59                                   │
│  BAABAA  OAI-COS-KM-NO-k10-s42      │ 0.66                                   │
│  BAABAB  OAI-COS-KM-NO-k10-s123     │ 0.63                                   │
│  BAABBA  OAI-COS-KM-NO-k20-s42      │ 0.56                                   │
│  BAABBB  OAI-COS-KM-NO-k20-s123     │ 0.58                                   │
│  BABAAA  OAI-COS-HDB-SW-k10-s42     │ 0.62                                   │
│  BABAAB  OAI-COS-HDB-SW-k10-s123    │ 0.65                                   │
│  BABABA  OAI-COS-HDB-SW-k20-s42     │ 0.53                                   │
│  BABABB  OAI-COS-HDB-SW-k20-s123    │ 0.56                                   │
│  BABBAA  OAI-COS-HDB-NO-k10-s42     │ 0.63                                   │
│  BABBAB  OAI-COS-HDB-NO-k10-s123    │ 0.60                                   │
│  BABBBA  OAI-COS-HDB-NO-k20-s42     │ 0.52                                   │
│  BABBBB  OAI-COS-HDB-NO-k20-s123    │ 0.55                                   │
│  BBAAAA  OAI-EUC-KM-SW-k10-s42      │ 0.60                                   │
│  BBAAAB  OAI-EUC-KM-SW-k10-s123     │ 0.58                                   │
│  BBAABA  OAI-EUC-KM-SW-k20-s42      │ 0.53                                   │
│  BBAABB  OAI-EUC-KM-SW-k20-s123     │ 0.56                                   │
│  BBABAA  OAI-EUC-KM-NO-k10-s42      │ 0.62                                   │
│  BBABAB  OAI-EUC-KM-NO-k10-s123     │ 0.59                                   │
│  BBABBA  OAI-EUC-KM-NO-k20-s42      │ 0.51                                   │
│  BBABBB  OAI-EUC-KM-NO-k20-s123     │ 0.54                                   │
│  BBBAAA  OAI-EUC-HDB-SW-k10-s42     │ 0.58                                   │
│  BBBAAB  OAI-EUC-HDB-SW-k10-s123    │ 0.55                                   │
│  BBBABA  OAI-EUC-HDB-SW-k20-s42     │ 0.49                                   │
│  BBBABB  OAI-EUC-HDB-SW-k20-s123    │ 0.52                                   │
│  BBBBAA  OAI-EUC-HDB-NO-k10-s42     │ 0.57                                   │
│  BBBBAB  OAI-EUC-HDB-NO-k10-s123    │ 0.53                                   │
│  BBBBBA  OAI-EUC-HDB-NO-k20-s42     │ 0.48                                   │
│  BBBBBB  OAI-EUC-HDB-NO-k20-s123    │ 0.50                                   │
├────────────────────────────────────────────────────────────────────────────────┤
│  STATISTICS                                                                    │
│  ─────────                                                                     │
│  Best:    BAABAA (OAI-COS-KM-NO-k10-s42)         = 0.66                      │
│  Worst:   ABBBBA (SBERT-EUC-HDB-NO-k20-s42)      = 0.44                      │
│  Mean:    0.544                                                                │
│  Std:     0.053                                                                │
│  Median:  0.545                                                                │
│  Range:   0.22                                                                 │
│                                                                                │
│  ★ Top reported result if you cherry-pick: 0.66                               │
│  ★ Honest result (mean ± std): 0.54 ± 0.05                                   │
│  ★ Gap between cherry-picked and honest: +0.12 (+22%)                         │
└────────────────────────────────────────────────────────────────────────────────┘
```

### Design Notes on the Results Table

The scores are constructed to encode realistic patterns:
- **OpenAI > Sentence-BERT** (by ~0.05 on average) — embedding quality matters
- **Cosine > Euclidean** (by ~0.03) — distance metric matters a little
- **K-means ≈ HDBSCAN** — algorithm choice matters less than representation
- **k=10 > k=20** (by ~0.05) — 23 ground truth topics, so k=10 is wrong but scores better due to metric properties
- **Stopwords: mixed** — no clear winner, sometimes helps, sometimes hurts
- **Seed variation: ±0.02-0.04** — non-trivial noise
- **No single factor dominates** — the interaction effects make cherry-picking easy

---

## Phase 3: The Question (10 min)

> "The best configuration scored **0.66**. The mean across all 64 is **0.54 ± 0.05**. Now imagine a paper that reports only the 0.66 result, with this sentence:"

Project:
```
"Our optimized pipeline achieves 0.66 ARI on ConvCluster-2024,
 representing a significant advance over baseline methods."
```

Discussion questions for groups (5 min), then full class (5 min):

1. **Is 0.66 the "real" performance?** What is? (Answer: somewhere around 0.54, the mean — or better yet, the mean of the best configuration evaluated on held-out data)

2. **How many of these 64 configurations "significantly outperform" the 0.54 mean?** (Answer: by chance, several will — that's the multiple comparisons problem)

3. **What should the authors report?**
   - Just the best? (No — that's cherry-picking)
   - The mean of all 64? (Better — but hides that they explored)
   - The best, with disclosure of how many they tried? (Better still)
   - The best on a held-out set they never peeked at during exploration? (Best)

4. **The seed changed the score by up to 0.04.** If your "improvement" over a baseline is 0.03, what does that mean?

---

## Phase 4: The Math (5 min)

Instructor-led back-of-envelope calculation:

> "6 binary choices = 64 configurations. But in a real project, you'd have more options. Let's be conservative:"

| Choice | Realistic options | In our exercise |
|--------|-------------------|-----------------|
| Embedding model | 5 | 2 |
| Distance metric | 4 | 2 |
| Algorithm | 3 | 2 |
| Preprocessing | 4 | 2 |
| Number of clusters | 5 | 2 |
| Random seed | 5 | 2 |
| **Total configs** | **6,000** | **64** |

> "With 6,000 configurations, the gap between the best and the mean will be even larger. The cherry-picked result becomes even more misleading."

> "This is the **garden of forking paths**: every choice you make during experimentation is a fork. The more forks, the more opportunities for noise to masquerade as signal."

### Connect to Solutions

1. **Pre-register:** Decide your configuration BEFORE seeing results
2. **Hold out data:** Keep a test set you NEVER look at during exploration
3. **Report honestly:** "We explored N configurations; the best scored X; the mean scored Y; on held-out data, the selected configuration scored Z"
4. **Report variance:** mean ± std across seeds, not a single number

---

## Summary Card (optional handout or slide)

```
┌─────────────────────────────────────────────────────────────────┐
│  THE REPLICATION CRISIS IN ONE TABLE                            │
│                                                                 │
│  What the paper says:    "Our method achieves 0.66 ARI"        │
│  What actually happened: Tried 64 configs, reported the best   │
│  The real performance:   0.54 ± 0.05                           │
│  The inflated amount:    +22%                                   │
│                                                                 │
│  And this was only 64 configurations.                           │
│  Real projects try thousands.                                   │
│                                                                 │
│  ─────────────────────────────────────────────────────────────  │
│                                                                 │
│  THE FIX:                                                       │
│  1. Explore on dev set → select configuration                   │
│  2. Lock configuration → evaluate on held-out test set          │
│  3. Report: exploration range, selected config, held-out score  │
│  4. Always: mean ± std across seeds                             │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## Common Pitfalls & Instructor Notes

- **Students pick the same configuration.** The hand-count histogram makes this visible. Point out: "Even if you all agreed, the 64 results still exist. And you DON'T all agree — look at the split on preprocessing."
- **Students want to argue about which choice is "right."** That IS the point. There is no objectively right choice — it depends on assumptions. And the scores show that the "right" choice varies with the seed.
- **The numbers feel fake.** Acknowledge this: "I constructed these to illustrate a pattern. But the pattern is real — here's a meta-analysis showing the same effect in published NLP papers..." (optionally cite Reimers & Gurevych 2017 on seed variance, or Dodge et al. 2020 on fine-tuning instability)
- **Students focus on which embedding is "better."** Redirect: "Yes, OpenAI scores higher on average. But the POINT is that your reported result depends on ALL these choices, not just the one you think matters."
- **With 16 groups, multiple groups will have the same config.** Good — compare their predicted scores to the actual. "Groups 3, 7, and 12 all picked BAABAA. Did you all predict the same score?" (They won't have — expectations vary even for the same method.)
