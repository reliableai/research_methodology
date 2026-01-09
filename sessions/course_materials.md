# Course Materials

Supporting materials, templates, and reference sheets for the Research Methodology course.

---

## Course Overview

| Session | Duration | Focus | Key question |
|---------|----------|-------|--------------|
| 1 | 2.5h | Problem framing + hypotheses | *What are you actually trying to learn?* |
| 2 | 2h | Evaluation pitfalls and design | *How would you know if you succeeded?* |
| 3 | 3.5h | Uncertainty + integration + responsibility | *What can you honestly claim?* |

**Pedagogical rhythm (repeated throughout):**
> Think individually → Breakout groups → Report back → Instructor synthesis

---

## Session 1 Materials

### Conversational Clustering Scenario Brief

**Context:** You work at a company with a customer support system. Every day, thousands of customer conversations flow through the platform. Leadership wants to "understand what customers are talking about" and "find patterns in support requests."

**Your task:** Design a research project around "clustering conversations to discover structure."

**Deliberately vague:** The scenario is intentionally underspecified. Part of the exercise is identifying what questions must be answered before research can begin.

---

### Sample Paper Abstract (for Hypothesis Extraction)

> **ClusterChat: Deep Clustering for Conversational Understanding**
>
> Understanding customer conversations at scale is critical for modern support operations. We present ClusterChat, a novel approach that combines transformer-based embeddings with a custom clustering objective optimized for conversational data. Our method processes conversations end-to-end, learning representations that capture both semantic content and conversational dynamics.
>
> We evaluate ClusterChat on a large-scale dataset of 50,000 support conversations from multiple domains. Results show that our method produces coherent clusters that surface meaningful patterns in customer issues. Qualitative analysis reveals that discovered clusters correspond to interpretable topics. ClusterChat outperforms standard baselines including TF-IDF and sentence-BERT approaches on multiple clustering metrics.
>
> Our work demonstrates the potential of deep learning for automated conversation analysis and provides insights into customer support patterns that can inform business decisions.

**Exercise:** Identify:
- Implicit hypotheses
- Post-hoc claims
- Unfalsifiable statements
- What's missing?

---

## Session 2 Materials

### Evaluation Failure Modes Reference Sheet

| Failure Mode | Definition | Example | Red Flags |
|--------------|------------|---------|-----------|
| **Construct mismatch** | Measuring something different from what you claim to measure | Using silhouette score when you care about business impact | "We measure clustering quality using [intrinsic metric]" without justification |
| **Metric gaming** | System optimizes metric without solving underlying problem | High BLEU score but incoherent text | Perfect scores on easy metrics, poor real-world performance |
| **Evaluation leakage** | Information from test set influences training/design | Hyperparameters tuned on test set | Surprisingly high performance, unreproducible results |
| **Label noise** | Ground truth labels are incorrect or inconsistent | Crowdworker disagreement | Low inter-annotator agreement, no agreement analysis |
| **Distribution shift** | Evaluation data differs from deployment conditions | Training on Wikipedia, deploying on tweets | "Collected from [source]" without domain analysis |
| **Survivorship bias** | Only evaluating cases where method applies | Excluding "hard" examples | "We filtered cases where..." |
| **Baseline dressing** | Unfair comparison to alternatives | Tuned method vs. default baseline | Only weak baselines, no recent methods |

---

### Baseline Categories Checklist

**Tier 1: Trivial (floor)**
- [ ] Random assignment
- [ ] Single cluster (everything in one group)
- [ ] All singletons (each item its own cluster)

**Tier 2: Simple features (necessity check)**
- [ ] K-means on bag-of-words
- [ ] K-means on TF-IDF
- [ ] Topic modeling (LDA)
- [ ] Simple heuristics (keyword matching, length-based)

**Tier 3: Strong methods (contribution check)**
- [ ] K-means on pre-trained embeddings
- [ ] Recent published method (fairly implemented)
- [ ] Your method without key component (ablation)
- [ ] Human performance (if applicable)

---

## Session 3 Materials

### Uncertainty Sources Checklist

**Data-level:**
- [ ] Which data samples are included/excluded
- [ ] Train/validation/test split randomness
- [ ] Data collection methodology
- [ ] Annotation quality and consistency

**Model-level:**
- [ ] Random initialization (seeds)
- [ ] Architecture choices
- [ ] Hyperparameter values
- [ ] Training procedure variations

**Evaluation-level:**
- [ ] Metric selection
- [ ] Ground truth source
- [ ] Baseline implementations
- [ ] Statistical test choices

---

### Peer Review Rubric

| Criterion | Poor (1) | Adequate (2) | Strong (3) |
|-----------|----------|--------------|------------|
| **Problem clarity** | Vague task description | Scoped problem but unclear stakeholder | Clear problem, stakeholder, and decision context |
| **Hypothesis discipline** | No explicit hypotheses | Hypotheses stated but not falsifiable | Explicit, falsifiable hypotheses with criteria |
| **Evaluation credibility** | No evaluation plan | Evaluation exists but doesn't test hypotheses | Evaluation directly tests stated hypotheses |
| **Baseline appropriateness** | No baselines | Weak baselines only | Strong, fair baselines that challenge method |
| **Uncertainty awareness** | No limitations mentioned | Some limitations acknowledged | Systematic uncertainty analysis |
| **Falsifiability** | Nothing would change conclusion | Vague falsification criteria | Clear conditions for abandoning approach |

---

## Templates

### Hypotheses Table

| # | Hypothesis | Observable outcome | Would support | Would falsify | Would NOT count as evidence |
|---|------------|-------------------|---------------|---------------|----------------------------|
| H1 | | | | | |
| H2 | | | | | |
| H3 | | | | | |

---

### Evaluation Design Worksheet

| Component | Your choice | Justification | Assumptions | What could go wrong |
|-----------|-------------|---------------|-------------|---------------------|
| Primary metric | | | | |
| Secondary metric | | | | |
| Ground truth source | | | | |
| Baseline 1 | | | | |
| Baseline 2 | | | | |
| Baseline 3 | | | | |
| Ablation 1 | | | | |
| Ablation 2 | | | | |

---

### Baseline Justification Template

```
Baseline: _______________

Purpose: What claim does beating this baseline support?
_________________________________________________________________

Implementation: How exactly will you implement it?
_________________________________________________________________

Fair comparison: What will you do to ensure fairness?
_________________________________________________________________

Expected outcome: What do you predict, and why?
_________________________________________________________________
```

---

### Research Design Template (1 page)

```
PROBLEM
[Who cares? What decision does this enable? Why is it hard?]



RESEARCH QUESTION(S)
[Specific, answerable questions]



HYPOTHESES
[Explicit, falsifiable]
- H1:
- H2:
- H3:


EVALUATION

Metric(s): [what and why]


Ground truth: [source and limitations]


Baselines: [what and why]


Ablations: [what they test]



UNCERTAINTIES & LIMITATIONS
[What could invalidate this? What are you not claiming?]



FALSIFICATION
[What result would make you abandon this direction?]

```

---

### "What Would Change My Conclusion" Checklist

```
CLAIM: _______________________________________________

EVIDENCE SUPPORTING THIS CLAIM:
1.
2.
3.

WHAT WOULD WEAKEN THIS CLAIM:
- If _________________, confidence drops to ______
- If _________________, confidence drops to ______
- If _________________, claim is invalidated

WHAT WOULD STRENGTHEN THIS CLAIM:
- If _________________, confidence increases
- If _________________, claim becomes robust

ASSUMPTIONS REQUIRED:
- Assumption: _______________ | Confidence: _____ | If wrong: _______
- Assumption: _______________ | Confidence: _____ | If wrong: _______

ROBUSTNESS CHECKS I SHOULD RUN:
- [ ] _______________________________________________
- [ ] _______________________________________________
- [ ] _______________________________________________
- [ ] _______________________________________________
```

---

### Uncertainty Quantification Template

```
EXPLORATION LOG

| Choice category | # options explored | How final choice was made |
|-----------------|-------------------|---------------------------|
|                 |                   |                           |
|                 |                   |                           |
|                 |                   |                           |

Total configurations explored: _______

VARIANCE ANALYSIS

| Experiment | Mean | Std | Min | Max | # runs |
|------------|------|-----|-----|-----|--------|
|            |      |     |     |     |        |

SENSITIVITY ANALYSIS

| Parameter | Values tested | Effect on primary metric |
|-----------|---------------|--------------------------|
|           |               |                          |

HONEST REPORTING CHECKLIST

- [ ] Results include variance (mean ± std or confidence intervals)
- [ ] Number of random seeds specified
- [ ] Hyperparameter selection method described
- [ ] Development vs. evaluation data clearly separated
- [ ] All pre-specified metrics reported
- [ ] Number of explored configurations disclosed
```

---

## Course Outputs (Cumulative)

By the end of the course, each student has:
- [ ] A scoped research problem
- [ ] Artifact requirements analysis
- [ ] Clear research questions
- [ ] Explicit, falsifiable hypotheses
- [ ] A complete evaluation design (metric, ground truth, baselines, ablations)
- [ ] A risk and uncertainty analysis
- [ ] A peer-reviewed research methodology plan
