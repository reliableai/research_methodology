# Session 2 — Elaborations

## Additional Evaluation Failure Mode: Baseline Dressing

Add to the failure modes table:

| Failure mode | What it looks like | Why it's dangerous |
|--------------|-------------------|-------------------|
| **Baseline dressing** | Choosing weak or outdated baselines; giving your method advantages baselines don't get (tuning, more data, better features) | Creates illusion of progress; hides that simpler methods might work |

### Baseline dressing in detail

**What it is:**
Baseline dressing is the practice of selecting, configuring, or presenting baselines in ways that make your method look better than it actually is.

**Common tactics (often unintentional):**

1. **Straw man baselines**
   - Comparing against methods known to be weak
   - "Our neural method beats TF-IDF" (well, yes...)
   - Ignoring strong recent baselines because they're "too similar" to your approach

2. **Unfair tuning**
   - Your method: carefully tuned hyperparameters
   - Baseline: default parameters from the paper/library
   - "We used the recommended settings" = "We didn't try to make it work"

3. **Data advantages**
   - Your method: trained on full dataset with augmentation
   - Baseline: trained on smaller subset, no augmentation
   - Or: your method uses pretrained embeddings, baseline doesn't

4. **Implementation advantages**
   - Your method: optimized implementation, GPU acceleration
   - Baseline: naive implementation you wrote in an afternoon
   - (Proper approach: use the original authors' implementation, or invest equal effort)

5. **Selective reporting**
   - Report metrics where you win
   - Omit metrics where baseline wins
   - "We focus on F1 because it's standard" (but you checked accuracy first and it was worse)

6. **Temporal dressing**
   - Comparing against 5-year-old methods
   - Ignoring recent work that's harder to beat
   - "To our knowledge, no prior work addresses exactly this problem" (because you defined it that way)

### Self-check questions

Before finalizing baselines, ask:

- Would an author of the baseline method agree this is a fair comparison?
- Did I invest equal effort in making the baseline work well?
- Am I comparing against the strongest reasonable baseline, or the most convenient one?
- If I showed this to a skeptical reviewer, what would they attack?

---

## Intrinsic → Extrinsic Conversion Exercise

### The exercise (20 min)

**Setup:** Students are given intrinsic metrics commonly used for clustering. They must design an extrinsic task that would validate whether the intrinsic metric actually measures something useful.

### Part 1: The conversion challenge

For each intrinsic metric, answer:
1. What does this metric actually measure?
2. What downstream task would validate it?
3. How would you run that validation?
4. What result would make you trust (or distrust) the intrinsic metric?

| Intrinsic Metric | What it measures | Extrinsic validation task |
|------------------|------------------|---------------------------|
| **Silhouette score** | How well-separated clusters are in embedding space | ? |
| **Davies-Bouldin index** | Ratio of within-cluster to between-cluster distance | ? |
| **Cluster purity** | How homogeneous clusters are (given labels) | ? |
| **Adjusted Rand Index** | Agreement with reference clustering | ? |

### Part 2: Worked example — Silhouette score

**Intrinsic:** Silhouette score measures how similar an item is to its own cluster compared to other clusters. Range: -1 to 1, higher is "better."

**The problem:** High silhouette score means embeddings are well-separated. But well-separated according to what? If embeddings encode topic but you care about user intent, high silhouette means nothing.

**Extrinsic validation design:**

*Scenario:* Conversational clustering for support ticket routing.

| Component | Design |
|-----------|--------|
| **Downstream task** | Ticket routing accuracy |
| **Setup** | Use cluster assignments to auto-route tickets. Measure whether tickets reach the right specialist. |
| **Ground truth** | Expert labels: "Which specialist should handle this?" |
| **Metric** | Routing accuracy = % of tickets correctly assigned |
| **Validation** | Correlate silhouette score with routing accuracy across multiple clustering runs |

**Possible outcomes:**

| If... | Then... |
|-------|---------|
| High silhouette → high routing accuracy | Silhouette is a valid proxy for this task |
| High silhouette → low routing accuracy | Silhouette measures the wrong thing; don't use it |
| No correlation | Silhouette is uninformative; need different metric |

### Part 3: Student exercise

**Breakout groups (15 min):** Each group takes one intrinsic metric and designs:

1. A specific downstream task for conversational clustering
2. How you'd collect ground truth
3. The extrinsic metric you'd use
4. How you'd validate whether the intrinsic metric is meaningful

**Report back (5 min):** Each group presents their validation design. Class discusses whether it's convincing.

### Instructor synthesis

**Key points:**

1. **Intrinsic metrics are hypotheses** — they hypothesize that the property they measure correlates with something useful. This hypothesis should be tested.

2. **Validation is expensive but necessary** — if you can't afford extrinsic validation, at least:
   - Acknowledge that intrinsic metrics are proxies
   - Explain what downstream task you believe they correlate with
   - Note this as a limitation

3. **When intrinsic metrics are acceptable:**
   - As sanity checks (silhouette = -0.3 is a red flag regardless)
   - In early exploration, with explicit caveats
   - When prior work has validated the correlation (cite it!)

4. **The meta-lesson:** Don't report intrinsic metrics as if they're success criteria. Report them as diagnostic tools while being clear about what success actually means.

---

## Expanded Baseline Justification Exercise

### Exercise: Design your baselines (15 min)

For conversational clustering, design a complete baseline suite:

**Baseline tier 1: Trivial baselines**
(These establish a floor—any method must beat these to be interesting)

| Baseline | What it tests |
|----------|---------------|
| Random assignment | Does the method do better than chance? |
| Single cluster | Does having multiple clusters add value? |
| All singletons | Is grouping conversations useful at all? |

**Baseline tier 2: Simple feature baselines**
(These test whether sophisticated methods are necessary)

| Baseline | What it tests |
|----------|---------------|
| K-means on TF-IDF | Do you need neural embeddings? |
| K-means on bag-of-words | Do you need TF-IDF weighting? |
| Topic modeling (LDA) | Does your method beat unsupervised topic discovery? |

**Baseline tier 3: Strong baselines**
(These test whether your specific contribution matters)

| Baseline | What it tests |
|----------|---------------|
| K-means on sentence-transformers | Do you need a better clustering algorithm, or just good embeddings? |
| Your method without component X | Does component X contribute? (ablation) |
| Recent published method | Do you advance over prior art? |

### Baseline justification template

For each baseline, complete:

```
Baseline: [Name]
Purpose: [What claim does beating this baseline support?]
Implementation: [How exactly will you implement it?]
Fair comparison: [What will you do to ensure fairness?]
Expected outcome: [What do you predict, and why?]
```

**Example:**

```
Baseline: K-means on sentence-transformer embeddings
Purpose: Tests whether our clustering algorithm contributes,
         or if good embeddings are sufficient
Implementation: all-MiniLM-L6-v2 embeddings, k-means++,
               same k as our method, 10 random restarts
Fair comparison: Same preprocessing, same k selection method,
                 hyperparameter search for k-means (k, init method)
Expected outcome: We expect to beat this by ~5% on routing accuracy
                  because our method handles multi-topic conversations
```
