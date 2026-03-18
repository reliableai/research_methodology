# Session 3 — Uncertainty, Integration, and Responsibility

**Duration:** 3.5 hours
**Goal:** Confront uncertainty honestly, integrate all components into a coherent research design, and connect methodology to scientific responsibility.

---

## Learning Objectives

By the end of this session, students will be able to:

**Uncertainty and Variance**
1. Enumerate sources of uncertainty in ML experiments (seeds, hyperparameters, sampling, choice of method)
2. Explain the portfolio problem and winner's curse in the context of hyperparameter exploration
3. Calculate the effective number of comparisons in their experimental setup
4. Distinguish between exploratory and confirmatory experiments

**Honest Reporting**
5. Design experiments that separate exploration from confirmation
6. Report results with appropriate uncertainty quantification
7. Disclose the exploration process honestly
8. Apply robustness checks (multiple seeds, sensitivity analysis, holdout evaluation)

**Research Integration**
9. Synthesize problem framing, hypotheses, and evaluation into a coherent 1-page research design
10. Identify the weakest methodological point in their own research design
11. Specify what evidence would make them abandon their approach

**Scientific Responsibility**
12. Distinguish between reproducibility and replicability
13. Articulate what claims are (and are not) supported by given evidence
14. Recognize how research incentives can lead to hype and overclaiming

---

## Part A: Uncertainty, Noise, and Winner's Curse (~75 min)

### Core Ideas

- Multiple hypothesis testing
- Winner's curse and portfolio bias
- Hidden degrees of freedom in experiments
- Why point estimates are dangerous
- Error bars as intellectual humility
- Sensitivity to seeds, sampling, and design choices

### Running Example

Conversational clustering revisited:
- Different embeddings, distances, algorithms, preprocessing choices
- Reporting only the "best" clustering as implicit p-hacking
- Apparent improvements driven by exploration, not signal

---

### Structure & Hands-On

→ **Run Breakout 5: "The Replication Crisis"** (30 min)
See `breakouts/05_the_replication_crisis.md` for full materials and facilitation guide.

Groups make 6 binary design choices for a clustering experiment, then see the full results table for all 64 possible configurations. The best scores 0.66, the mean is 0.54 ± 0.05. Students experience the multiple comparisons problem first-hand: their "winning" configuration was one of 64, and the gap between cherry-picked and honest reporting is +22%.

With 65 students: poll choices by show of hands ("How many picked OpenAI?"), building a histogram. Project the full results table for the reveal.

---

### The Portfolio Problem: A Concrete Example

#### Setup

You're working on conversational clustering. You want to find the best approach.

**Your exploration:**

| Choice | Options tried |
|--------|---------------|
| Embedding model | 5 models (MiniLM, MPNet, E5, BGE, OpenAI) |
| Distance metric | 4 metrics (cosine, euclidean, manhattan, learned) |
| Clustering algorithm | 3 algorithms (k-means, HDBSCAN, spectral) |
| Number of clusters | 4 values (5, 10, 20, auto) |

**Total configurations:** 5 × 4 × 3 × 4 = **240 configurations**

You run all 240 and report the best one.

#### The Statistical Problem

**If the null hypothesis is true** (all configurations are equally good), what's the probability that at least one configuration looks significantly better by chance?

Assume:
- Each configuration has 5% chance of appearing "significantly better" by random variation
- Configurations are not fully independent, but let's approximate

**Probability of at least one false positive:**
```
P(at least one significant) = 1 - P(none significant)
                            = 1 - (0.95)^240
                            ≈ 1 - 0.00005
                            ≈ 99.995%
```

**You are almost guaranteed to find something that "works" even if nothing actually works.**

#### The Winner's Curse

Even if your best configuration genuinely works, your estimate of *how well* it works is biased upward.

**Why:**
- You selected it *because* it had the highest score
- High scores are a mix of true performance + positive noise
- By selecting the highest, you're selecting for positive noise
- Expected performance in new data will be lower

**Illustration:**

```
True performance of all 240 configs: μ = 0.60 (same for all)
Observed performance (with noise):   0.58, 0.61, 0.59, 0.63, ..., 0.67
You select: 0.67 (the max)
Expected true performance of selected config: still 0.60
Expected performance on new test set: ~0.60 (not 0.67)
```

The gap between 0.67 and 0.60 is the winner's curse.

---

### What to Do About It (20 min)

**Approaches to honest reporting:**
- Report variance across seeds (not just best run)
- Report sensitivity to key hyperparameters
- Pre-register your evaluation protocol
- Distinguish exploratory from confirmatory experiments
- Adjust claims to match evidence strength

**The portfolio problem solutions:**
- **Holdout test set:** Reserve data NEVER used during exploration
- **Nested cross-validation:** Inner loop selects hyperparameters, outer loop estimates performance
- **Pre-registration:** Specify protocol before running experiments
- **Honest disclosure:** Report how many configurations you tried

---

### Honest Reporting: Norms vs. Standards

| Aspect | Current norm (problematic) | Better standard |
|--------|---------------------------|-----------------|
| **Random seeds** | Report best run, or single arbitrary seed | Report mean ± std across 5+ seeds |
| **Hyperparameters** | Report final values only | Report search space, selection method, sensitivity |
| **Metrics** | Report metrics where method excels | Report all pre-specified metrics |
| **Baselines** | Minimal comparison | Strong baselines with equal tuning effort |
| **Negative results** | Omit or minimize | Document what didn't work and why |
| **Exploratory vs. confirmatory** | Blend without distinction | Clearly label each experiment's status |

---

### The Exploration-Exploitation Confusion

**Exploratory experiments:**
- Goal: discover patterns, generate hypotheses
- Many configurations tested
- Results inform next steps
- NOT evidence for claims

**Confirmatory experiments:**
- Goal: test pre-specified hypotheses
- Protocol fixed before seeing results
- Limited configurations (ideally pre-registered)
- VALID evidence for claims

**The problem:** Most papers present exploratory results as if they were confirmatory.

---

### How to Report Honestly (In a Paper)

```markdown
## Experimental Setup

### Development experiments (exploratory)
We explored [X configurations] to identify promising approaches.
This included varying: [list all choices].
Based on these experiments, we selected [final approach] because [reason].

### Evaluation experiments (confirmatory)
Using the approach selected above, we evaluated on held-out test data
that was not used during development. We report results across [N] random
seeds. The evaluation protocol was fixed before running these experiments.

### Limitations
- Our development experiments explored [N] configurations;
  the reported results may benefit from this exploration
- We did not pre-register our evaluation protocol
- Results may not generalize beyond [scope limitations]
```

---

### Exercise: Quantifying Your Exploration

**Fill in for your research project:**

| Choice | # options explored | How selected |
|--------|-------------------|--------------|
| | | |
| | | |
| **Total configurations** | | |

**Questions to answer:**
1. How many total configurations did you explore?
2. What's your effective multiple comparison factor?
3. How will you ensure your final evaluation is unbiased?
4. What will you disclose in your paper?

---

### Part A Artifacts

- **Risk & uncertainty map** (where does uncertainty enter?)
- **'What would change my conclusion?' checklist**

---

## Part B: Research Design Integration (~60 min)

### Full Design Exercise

Students now integrate everything from Sessions 1 and 2 into a complete research design for conversational clustering.

**Individual work** (30 min)

Each student produces a **1-page research design** covering:
1. Problem statement (who cares and why)
2. Research question(s)
3. Hypotheses (with falsification criteria)
4. Proposed evaluation
   - Metric(s) and justification
   - Ground truth source
   - Baselines
   - Ablations
5. Key uncertainties and limitations
6. What would make you abandon this approach

---

### "What Would Change My Conclusion" Checklist

For each major claim, complete:

```
CLAIM: [State the claim precisely]

EVIDENCE: [What evidence supports this claim?]

WHAT WOULD WEAKEN THIS CLAIM:
- If [condition 1], confidence drops to [low/medium]
- If [condition 2], confidence drops to [low/medium]
- If [condition 3], claim is invalidated entirely

WHAT WOULD STRENGTHEN THIS CLAIM:
- If [additional evidence 1], confidence increases
- If [additional evidence 2], claim becomes robust

ASSUMPTIONS REQUIRED:
- [Assumption 1]: How confident? What if wrong?
- [Assumption 2]: How confident? What if wrong?

ROBUSTNESS CHECKS I COULD RUN:
- [ ] [Check 1]
- [ ] [Check 2]
- [ ] [Check 3]
```

#### Worked Example

```
CLAIM: Our embedding-based clustering discovers actionable issue categories
       that align with support agent workflows.

EVIDENCE:
- Clustering achieves 0.72 ARI with agent-labeled categories (n=500)
- Qualitative review: 8/10 clusters have coherent themes
- Agents reported clusters were "useful" in pilot (n=3 agents)

WHAT WOULD WEAKEN THIS CLAIM:
- If ARI drops below 0.5 on new data → claim is context-dependent
- If different embedding model gives very different clusters →
  finding is model-specific, not general
- If agents disagree on labels (low inter-annotator agreement) →
  ground truth is unreliable

WHAT WOULD STRENGTHEN THIS CLAIM:
- If ARI holds across multiple companies/domains → generalizable
- If agent efficiency measurably improves → practical impact
- If multiple embedding models give similar clusters → robust finding

ASSUMPTIONS REQUIRED:
- Agent labels represent "ground truth": MEDIUM confidence
- Embedding model captures relevant similarity: MEDIUM confidence
- Sample is representative: LOW confidence

ROBUSTNESS CHECKS I COULD RUN:
- [ ] Test with 3+ different embedding models
- [ ] Measure inter-annotator agreement on labels
- [ ] Evaluate on held-out data from different time period
- [ ] Conduct larger agent study (n=20+)
```

---

## Part C: Peer Review and Responsibility (~75 min)

### Student Presentations + Peer Review via "Peer Review Poker" (30 min)

**With 65 students, presentations run in parallel within groups of 4.** Each student presents their research design (3 min) to their 3 group members, who play the Peer Review Poker game (see `breakouts/06_peer_review_poker.md` for full rules and materials).

Each presenter receives:
- Confirmed methodological weaknesses (identified by 2+ reviewers)
- Specific flaw categories from the 8-card taxonomy
- Immediate verbal feedback and response opportunity

This replaces sequential full-class presentations (which would take 5+ hours with 65 students) while ensuring every student both presents and reviews.

After the within-group rounds, instructor polls the full class to aggregate which flaws were most common (see Breakout 6 synthesis).

**Peer review criteria** (embedded in the flaw cards):
- **Problem clarity:** "The Problem Isn't a Problem" card
- **Hypothesis discipline:** "Unfalsifiable Hypothesis" + "Post-Hoc Rationalization" cards
- **Evaluation credibility:** "Construct Mismatch" + "Missing Baseline" + "Leaky Evaluation" cards
- **Awareness of uncertainty:** "Precision Theater" + "Survivorship Bias" cards

---

### From Experiment to Knowledge (10 min)

**Core ideas:**
- Reproducibility vs replicability
- Research incentives and hype dynamics
- What you are *allowed* to claim
- When negative results are the right outcome
- Academic vs industry standards of evidence
- Research ≠ demo ≠ benchmark

**Running example synthesis:**

For conversational clustering, what can we *honestly* conclude?
- What should *not* be claimed?
- How would framing differ in:
  - a PhD thesis (contribution to knowledge)
  - an industry report (business decision support)
  - a product decision memo (ship or not ship)

---

### Final Synthesis

Instructor closes with:
- Methodology as responsibility
- Rigor as protection against self-deception
- Why many research failures are methodological, not technical
- The goal: research that you can defend, that others can build on, that moves the field forward honestly

> **The meta-skill students should internalize:**
> "How would I know if I'm fooling myself?"

This is the core methodological competency. Every tool taught in this course—hypothesis discipline, evaluation design, uncertainty quantification, honest reporting—serves this fundamental question.

---

## Session 3 Artifacts

- **Research Design Document v1** (complete 1-page design)
- **Peer review feedback** (given and received)

### Research Design Template (1 page)

```
PROBLEM
[Who cares? What decision does this enable? Why is it hard?]

RESEARCH QUESTION(S)
[Specific, answerable questions]

HYPOTHESES
[Explicit, falsifiable]
- H1: ...
- H2: ...

EVALUATION
- Metric: [what and why]
- Ground truth: [source and limitations]
- Baselines: [what and why]
- Ablations: [what they test]

UNCERTAINTIES & LIMITATIONS
[What could invalidate this? What are you not claiming?]

FALSIFICATION
[What result would make you abandon this direction?]
```

---

## Anti-Pattern Discussion

### The Precision Theater

**From a results section:**
> "Our method achieves 0.7834 F1 score, compared to the baseline's 0.7812. This represents a statistically significant improvement (p < 0.05)."

**Discussion questions:**
- What does 4 decimal places imply about precision?
- If random seed variation is ±0.02, what's the actual difference?
- What should have been reported?

### The Moving Target

**Across a project's history:**
```
Commit 1: "Evaluate using accuracy"
Commit 2: "Accuracy problematic, switch to F1"
Commit 3: "F1 doesn't capture our goals, use custom metric"
Commit 5: "Report macro-F1 instead of micro-F1"
```

**Discussion questions:**
- Is each change individually justified?
- What's the cumulative effect?
- How should metric selection be done?
