# Session 2 — Evaluation: Pitfalls and Practice

**Duration:** 2 hours
**Goal:** Make students understand that **evaluation defines the contribution**—and that most evaluation is broken.

---

## Learning Objectives

By the end of this session, students will be able to:

**Evaluation Concepts**
1. Explain why "evaluation defines the contribution"—and why evaluation is research, not afterthought
2. Identify common evaluation failure modes (construct mismatch, metric gaming, leakage, label noise, distribution shift, survivorship bias, baseline dressing)
3. Distinguish between intrinsic and extrinsic evaluation and articulate when each is appropriate

**Evaluation Design**
4. Design an evaluation that actually tests the stated hypotheses
5. Select appropriate metrics and justify why they measure what matters
6. Identify ground truth sources and articulate their limitations
7. Design a baseline suite that provides fair, informative comparisons
8. Plan ablation studies that isolate the contribution of specific components

**Critical Analysis**
9. Critique evaluation designs in published papers—identifying weaknesses and unstated assumptions
10. Recognize when intrinsic metrics are being used as success criteria without validation
11. Identify baseline dressing and unfair comparisons

---

## Part A: Why Evaluation Is Hard (~50 min)

### Instructor-Led: The Evaluation Problem

Evaluation is not a downstream concern—it *is* the research. Your contribution is only as strong as your ability to measure it.

### Core Concepts

**Measurement ≠ truth**
- Every metric is a proxy
- The map is not the territory
- "Accuracy" on what? According to whom?

**The evaluation trinity**

For any evaluation, you must answer:
1. What are you measuring? (construct validity)
2. How are you measuring it? (measurement validity)
3. Why should anyone believe the measurement? (credibility)

---

### Evaluation Failure Modes (with examples)

| Failure mode | What it looks like | Why it's dangerous |
|--------------|-------------------|-------------------|
| **Construct mismatch** | Measuring "clustering quality" with silhouette score when you care about actionability | You optimize the wrong thing |
| **Metric gaming** | System learns to exploit metric without solving the problem | High scores, useless system |
| **Evaluation set leakage** | Test set statistics leak into design decisions | Overfitting disguised as generalization |
| **Label noise** | Human annotators disagree or make errors | Your "ground truth" isn't |
| **Distribution shift** | Eval set doesn't match deployment conditions | Lab success, field failure |
| **Survivorship bias** | Only evaluating cases where your method applies | Inflated performance |
| **Baseline dressing** | Choosing weak or outdated baselines; giving your method advantages baselines don't get | Creates illusion of progress |

#### Baseline Dressing in Detail

**What it is:** Selecting, configuring, or presenting baselines in ways that make your method look better than it actually is.

**Common tactics (often unintentional):**

1. **Straw man baselines**
   - Comparing against methods known to be weak
   - "Our neural method beats TF-IDF" (well, yes...)
   - Ignoring strong recent baselines

2. **Unfair tuning**
   - Your method: carefully tuned hyperparameters
   - Baseline: default parameters from the paper/library

3. **Data advantages**
   - Your method: full dataset with augmentation
   - Baseline: smaller subset, no augmentation

4. **Selective reporting**
   - Report metrics where you win
   - Omit metrics where baseline wins

**Self-check questions:**
- Would an author of the baseline method agree this is a fair comparison?
- Did I invest equal effort in making the baseline work well?
- Am I comparing against the strongest reasonable baseline?

---

### Running Example: Conversational Clustering as Evaluation Nightmare

- No canonical ground truth—who decides if two conversations belong together?
- Human labels are noisy, biased, and expensive
- Intrinsic metrics (silhouette, Davies-Bouldin) don't measure usefulness
- What does "good clustering" even mean without a downstream task?

**Class discussion:** What would it take to *actually* evaluate conversational clustering?

---

## Part B: Intrinsic vs Extrinsic Evaluation (~30 min)

### Definitions

- **Intrinsic:** Measures properties of the output itself (cluster coherence, perplexity, BLEU score)
- **Extrinsic:** Measures performance on a downstream task (user satisfaction, task completion, business metric)

### The Intrinsic Trap

Intrinsic metrics are:
- Easy to compute
- Reproducible
- Often meaningless

**Example:** A clustering with perfect silhouette score that groups conversations by sentence length, not topic.

### When Intrinsic Metrics Are Appropriate

- As a sanity check (not a success criterion)
- When tightly coupled to a validated downstream task
- In early exploration (with explicit caveats)

### The Extrinsic Challenge

Extrinsic metrics are:
- Expensive to obtain
- Often noisy
- Dependent on confounders
- But they're what actually matters

---

### Intrinsic → Extrinsic Conversion Exercise (20 min)

**The challenge:** For each intrinsic metric, design an extrinsic task that would validate whether the intrinsic metric actually measures something useful.

| Intrinsic Metric | What it measures | Your extrinsic validation task |
|------------------|------------------|-------------------------------|
| **Silhouette score** | How well-separated clusters are in embedding space | ? |
| **Davies-Bouldin index** | Ratio of within-cluster to between-cluster distance | ? |
| **Cluster purity** | How homogeneous clusters are (given labels) | ? |
| **Adjusted Rand Index** | Agreement with reference clustering | ? |

#### Worked Example: Silhouette Score

**Intrinsic:** Silhouette score measures how similar an item is to its own cluster compared to other clusters. Range: -1 to 1, higher is "better."

**The problem:** High silhouette score means embeddings are well-separated. But well-separated according to what? If embeddings encode topic but you care about user intent, high silhouette means nothing.

**Extrinsic validation design:**

*Scenario:* Conversational clustering for support ticket routing.

| Component | Design |
|-----------|--------|
| **Downstream task** | Ticket routing accuracy |
| **Setup** | Use cluster assignments to auto-route tickets |
| **Ground truth** | Expert labels: "Which specialist should handle this?" |
| **Metric** | Routing accuracy = % of tickets correctly assigned |
| **Validation** | Correlate silhouette score with routing accuracy across multiple clustering runs |

**Possible outcomes:**

| If... | Then... |
|-------|---------|
| High silhouette → high routing accuracy | Silhouette is a valid proxy for this task |
| High silhouette → low routing accuracy | Silhouette measures the wrong thing |
| No correlation | Silhouette is uninformative |

---

→ **Run Breakout 3: "Evaluation Swap"** (30 min)
See `breakouts/03_evaluation_swap.md` for full materials and facilitation guide.

Groups design an evaluation plan (metric, ground truth, baselines, success criterion), then swap with a partner group who tries to break it — finding a trivially simple system that would "pass" the evaluation without being useful. Teaches adversarial thinking about evaluation design.

With 65 students: 8 pre-assigned swap pairs, parallel exchanges, instructor samples 2-3 best attacks for the full class.

---

## Part C: Ground Truth, Baselines, and Honest Reporting (~40 min)

### The Ground Truth Problem

**Where does ground truth come from?**
- Expert annotation (expensive, doesn't scale)
- Crowdsourcing (noisy, needs aggregation)
- Existing labels (may not match your task)
- Synthetic generation (may not match reality)
- No ground truth (now what?)

**When there is no ground truth:**
- Acknowledge it explicitly
- Use multiple proxy measures
- Report disagreement, not consensus
- Consider whether the research question is answerable

#### Running Example

For conversational clustering:
- Support agents might label by "root cause"
- Product managers might label by "feature area"
- Users might label by "urgency"
- These are different ground truths—which is "right"?

---

### Baselines as Honesty Tools

**Why baselines matter:**
- They establish what "trivial" performance looks like
- They expose whether your method adds value
- They force you to justify complexity

**Common baseline failures:**
- Weak baselines (straw men) that make your method look good
- Missing baselines (no comparison at all)
- Unfair baselines (your method gets tuning, baseline doesn't)

---

### Designing Your Baseline Suite

**Tier 1: Trivial baselines** (floor—any method must beat these)

| Baseline | What it tests |
|----------|---------------|
| Random assignment | Does the method do better than chance? |
| Single cluster | Does having multiple clusters add value? |
| All singletons | Is grouping conversations useful at all? |

**Tier 2: Simple feature baselines** (are sophisticated methods necessary?)

| Baseline | What it tests |
|----------|---------------|
| K-means on TF-IDF | Do you need neural embeddings? |
| K-means on bag-of-words | Do you need TF-IDF weighting? |
| Topic modeling (LDA) | Does your method beat unsupervised topic discovery? |

**Tier 3: Strong baselines** (does your specific contribution matter?)

| Baseline | What it tests |
|----------|---------------|
| K-means on sentence-transformers | Do you need a better clustering algorithm? |
| Your method without component X | Does component X contribute? (ablation) |
| Recent published method | Do you advance over prior art? |

---

### Baseline Justification Template

For each baseline, complete:

```
Baseline: [Name]
Purpose: [What claim does beating this baseline support?]
Implementation: [How exactly will you implement it?]
Fair comparison: [What will you do to ensure fairness?]
Expected outcome: [What do you predict, and why?]
```

---

→ **Run Breakout 4: "The Baseline Auction"** (20 min)
See `breakouts/04_the_baseline_auction.md` for full materials and facilitation guide.

Groups act as reviewers for a paper with weak baselines. Each group proposes the one missing baseline that would most threaten or validate the paper's claims. Instructor reveals pre-prepared results — the punchline: off-the-shelf Sentence-BERT + K-means beats the paper's "novel" method. A single well-chosen baseline demolishes the entire contribution.

With 65 students: collect 16 bids, cluster them by category on the board ("7 groups proposed Sentence-BERT..."), then reveal.

---

### Ablations and Failure Cases

**Ablations:**
- Remove components systematically
- Shows what actually contributes
- Prevents "kitchen sink" research

**Failure cases:**
- Where does your method break?
- Reporting failures is not weakness—it's honesty
- Helps others know when (not) to use your work

---

### Instructor Synthesis: The Evaluation Design Checklist

Before running any experiment, answer:
1. What metric? Why this one?
2. What is ground truth? How confident are you in it?
3. What baselines? Are they fair?
4. What ablations? What do they test?
5. What failure modes are you looking for?
6. What would make you conclude your method *doesn't* work?

---

## Session 2 Artifacts

- **Evaluation design worksheet** (metric · ground truth source · assumptions · limitations)
- **Baseline justification** (what baselines and why)
- **Explicit assumptions list** (what must be true for this evaluation to be valid)

### Evaluation Design Worksheet Template

| Component | Your choice | Justification | Assumptions | What could go wrong |
|-----------|-------------|---------------|-------------|---------------------|
| Primary metric | | | | |
| Ground truth | | | | |
| Baseline 1 | | | | |
| Baseline 2 | | | | |
| Ablation 1 | | | | |

---

## Anti-Pattern Discussion

### The Kitchen Sink

**From a methods section:**
> "Our model combines: multi-head attention, graph neural network, contrastive pre-training, custom tokenization, ensemble of 5 variants, and post-processing rules. Ablation study: Removing the graph component reduces performance by 2%."

**Discussion questions:**
- Why is ablating only one component problematic?
- How should ablations be structured?
- What's the real contribution here?

### The Convenient Baseline

**From a results section:**
> "Our approach outperforms all baselines: Random (0.15), TF-IDF + K-means (0.42), Word2Vec + K-means (0.45), Ours (0.68)"

**Discussion questions:**
- What's missing from this baseline suite?
- Why might these specific baselines have been chosen?
- What baselines would make this evaluation more credible?
