# Session 3 — Elaborations

## Honest Reporting: Norms vs. Standards

### The reporting gap

**What papers typically report:**
- Best result across all experiments
- Single random seed (or no seed mentioned)
- Hyperparameters that "worked best"
- Selected metrics that favor the method

**What honest reporting requires:**
- Results across multiple seeds
- Sensitivity to hyperparameters
- All metrics (including unfavorable ones)
- Clear distinction between exploratory and confirmatory experiments

### Current norms vs. better standards

| Aspect | Current norm (problematic) | Better standard |
|--------|---------------------------|-----------------|
| **Random seeds** | Report best run, or single arbitrary seed | Report mean ± std across 5+ seeds |
| **Hyperparameters** | Report final values only | Report search space, selection method, sensitivity |
| **Metrics** | Report metrics where method excels | Report all pre-specified metrics |
| **Baselines** | Minimal comparison | Strong baselines with equal tuning effort |
| **Negative results** | Omit or minimize | Document what didn't work and why |
| **Exploratory vs. confirmatory** | Blend without distinction | Clearly label each experiment's status |

### The exploration-exploitation confusion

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

**The problem:** Most papers present exploratory results as if they were confirmatory. The 50 configurations you tried to find something that works? That was exploration. The final "experiment" is exploratory dressed as confirmatory.

### How to report honestly

**In the paper:**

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

**Minimum honest reporting checklist:**

- [ ] Results reported with variance (mean ± std, or confidence intervals)
- [ ] Number of random seeds specified
- [ ] Hyperparameter selection method described
- [ ] Sensitivity analysis for key hyperparameters
- [ ] Development vs. evaluation data clearly separated
- [ ] All pre-specified metrics reported (not just favorable ones)
- [ ] Limitations section acknowledges exploration done

---

## The Portfolio Problem: A Concrete Example

### Setup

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

### The statistical problem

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

### The winner's curse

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

### What to do about it

**Option 1: Holdout test set (minimum standard)**
- Reserve a test set that is NEVER used during exploration
- Report results only on this test set
- The winner's curse still affects your development scores, but test scores are unbiased

**Option 2: Cross-validation with proper aggregation**
- Use nested cross-validation
- Inner loop: select hyperparameters
- Outer loop: estimate performance
- More honest but computationally expensive

**Option 3: Pre-registration**
- Before running experiments, specify exactly what you'll do
- Register the protocol publicly (or with your advisor)
- Reduces temptation to tweak and re-run

**Option 4: Bayesian approaches**
- Model the exploration process explicitly
- Estimate performance with appropriate uncertainty
- Requires statistical sophistication

**Option 5: Honest disclosure (minimum)**
- Report how many configurations you tried
- Report variance across configurations
- Report sensitivity to choices
- Let readers adjust their confidence accordingly

### Exercise: Quantifying your exploration

**For your research project, fill in:**

| Choice | # options explored | How selected |
|--------|-------------------|--------------|
| | | |
| | | |
| | | |
| **Total configurations** | | |

**Questions to answer:**
1. How many total configurations did you explore?
2. What's your effective multiple comparison factor?
3. How will you ensure your final evaluation is unbiased?
4. What will you disclose in your paper?

---

## Expanded "What Would Change My Conclusion" Checklist

This checklist forces students to think adversarially about their own research.

### Template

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

### Worked example: Conversational clustering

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
  ground truth is unreliable, ARI is meaningless

WHAT WOULD STRENGTHEN THIS CLAIM:
- If ARI holds across multiple companies/domains → generalizable
- If agent efficiency measurably improves → practical impact
- If multiple embedding models give similar clusters → robust finding

ASSUMPTIONS REQUIRED:
- Agent labels represent "ground truth": MEDIUM confidence
  (What if: labels reflect current workflow, not optimal categories?)
- Embedding model captures relevant similarity: MEDIUM confidence
  (What if: embeddings encode topic, but actionability depends on other factors?)
- Sample is representative: LOW confidence
  (What if: we only have data from low-complexity tickets?)

ROBUSTNESS CHECKS I COULD RUN:
- [ ] Test with 3+ different embedding models
- [ ] Measure inter-annotator agreement on labels
- [ ] Evaluate on held-out data from different time period
- [ ] Conduct larger agent study (n=20+)
- [ ] Test on different company's data
```

### Class discussion prompts

1. **What's the weakest assumption in your research?**
   - The one most likely to be wrong
   - The one that would most damage your claims if wrong

2. **What's the robustness check you're avoiding?**
   - Because it's expensive?
   - Because you're afraid of the result?

3. **If a skeptical reviewer attacked your paper, where would they strike?**
   - Now go run that experiment before they make you do it in revision
