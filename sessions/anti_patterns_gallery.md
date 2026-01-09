# Anti-Patterns Gallery

Real-world examples of methodological failures. Names and details changed to protect the guilty—but these patterns appear in published, peer-reviewed work.

**Purpose:** Nothing teaches like seeing mistakes. These examples make abstract methodological concepts concrete.

**Usage:** Present 1-2 anti-patterns per session as discussion triggers. Ask students to identify what's wrong before revealing the analysis.

---

## Anti-Pattern 1: The Unfalsifiable Contribution

**Best for:** Session 1 (Problem Framing)

### The claim (from a paper abstract)

> "We propose ClusterNet, a novel deep learning approach for conversation clustering. Our method leverages transformer-based representations to capture semantic similarity. Experiments on our curated dataset show that ClusterNet produces meaningful clusters that reveal underlying conversation structure."

### What's wrong

**Problem 1: No falsifiable hypothesis**
- "Produces meaningful clusters" — according to whom? By what standard?
- "Reveal underlying structure" — what structure? How do we know it's there?
- There's no possible outcome that would falsify this claim

**Problem 2: Circular evaluation**
- "Our curated dataset" — curated how? To confirm our hypothesis?
- No external ground truth
- No comparison to alternatives

**Problem 3: Vague success criterion**
- "Meaningful" is subjective
- No metric that could show failure

### How it should have been written

> "We hypothesize that transformer-based embeddings capture issue-type similarity in support conversations, where 'issue type' is defined by the resolution action required. We test this by measuring cluster alignment with expert-labeled issue categories (ARI and V-measure). We compare against TF-IDF and sentence-transformer baselines. If our method fails to significantly outperform baselines, we conclude that our architectural choices do not contribute beyond standard approaches."

### Discussion questions
- What would it take for the authors to conclude their method failed?
- Why is "our curated dataset" a red flag?
- How does vague language enable overclaiming?

---

## Anti-Pattern 2: The Kitchen Sink

**Best for:** Session 2 (Evaluation)

### The setup (from a methods section)

> "Our model combines:
> - Multi-head attention over conversation turns
> - Graph neural network for conversation structure
> - Contrastive pre-training objective
> - Custom tokenization for dialogue
> - Ensemble of 5 model variants
> - Post-processing rules from domain experts
>
> Ablation study: Removing the graph component reduces performance by 2%."

### What's wrong

**Problem 1: No isolation of contribution**
- 6 components, but only 1 ablated
- We have no idea which components matter
- The 2% could be noise

**Problem 2: Complexity without justification**
- Why do you need all of these?
- Each component should be justified
- Simpler alternatives not explored

**Problem 3: The "everything helps a little" trap**
- Adding components rarely hurts (more parameters = more capacity)
- Real question: is each component necessary?
- Should ablate: what's the performance with JUST [component]?

### How it should have been done

| Component | Added alone | Full model - component | Verdict |
|-----------|-------------|------------------------|---------|
| Multi-head attn | +12% | -8% | Essential |
| GNN | +1% | -2% | Marginal |
| Contrastive | +7% | -5% | Important |
| Custom tokens | +0.5% | -0.5% | Skip it |
| Ensemble | +3% | -3% | Nice to have |
| Post-processing | +2% | -2% | Domain hack |

**The honest conclusion:** "Multi-head attention and contrastive pre-training drive performance. GNN and custom tokenization contribute marginally and may not justify complexity."

### Discussion questions
- If a component improves performance by 1%, is it worth including?
- What's the cost of unnecessary complexity?
- How should ablations be structured to isolate contributions?

---

## Anti-Pattern 3: The Convenient Baseline

**Best for:** Session 2 (Evaluation)

### The claim

> "Our approach outperforms all baselines:
> - Random: 0.15
> - TF-IDF + K-means: 0.42
> - Word2Vec + K-means: 0.45
> - **Ours: 0.68**"

### What's missing

**Problem 1: Only weak baselines**
- Where are recent methods? (papers from 2022-2024)
- Where are strong pre-trained models?
- Word2Vec is a 2013 method

**Problem 2: Unfair comparison**
- Did baselines get hyperparameter tuning?
- Did baselines get the same preprocessing?
- Were baseline implementations optimized?

**Problem 3: Missing context**
- What's state-of-the-art on similar tasks?
- What's human performance?
- What's the upper bound?

### What the baselines should have included

| Category | Baseline | Why |
|----------|----------|-----|
| Trivial | Random, single cluster | Floor |
| Classic | TF-IDF + K-means (tuned) | Do we need deep learning? |
| Strong embedding | Sentence-BERT + K-means | Do we need custom architecture? |
| Recent method | [2023 paper on similar task] | Are we improving over prior art? |
| Upper bound | Human agreement | What's achievable? |

### Discussion questions
- What incentives lead researchers to choose weak baselines?
- How can reviewers detect baseline dressing?
- What makes a baseline suite "complete"?

---

## Anti-Pattern 4: The Implicit Data Leak

**Best for:** Session 2 (Evaluation)

### The setup (reconstructed from methods section)

> "We collected 10,000 conversations from Company X. We processed all conversations using our preprocessing pipeline (lowercasing, stopword removal, conversation boundary detection). We then split into 80% train, 20% test. Our model achieves 0.82 accuracy."

### The leak

**Problem: Global preprocessing before split**

The preprocessing pipeline—especially "conversation boundary detection"—was fit on the entire dataset including test data.

**What this means:**
- Boundary detection learned patterns from test conversations
- Model has implicit information about test data
- 0.82 accuracy is an overestimate

**Other common leaks:**
- Feature normalization (mean/std) computed on full dataset
- Vocabulary built on full dataset
- Any "tuning" done while looking at test metrics

### How it should be done

```
Full dataset
    │
    ├── Train (80%) ────────────────┐
    │   │                           │
    │   ├─ Fit preprocessing        │
    │   ├─ Fit vocabulary           │
    │   └─ Train model              │
    │                               │
    └── Test (20%)                  │
        │                           │
        └─ Apply train preprocessing│
           (DO NOT fit anything)    │
```

### Discussion questions
- What preprocessing steps can leak information?
- How do you audit your pipeline for leaks?
- Why is "we processed all data before splitting" a red flag?

---

## Anti-Pattern 5: The Precision Theater

**Best for:** Session 3 (Uncertainty)

### The claim

> "Our method achieves **0.7834** F1 score, compared to the baseline's **0.7812**. This represents a statistically significant improvement (p < 0.05)."

### What's wrong

**Problem 1: Reporting precision that doesn't exist**
- 4 decimal places implies measurement precision of ±0.0001
- But: random seed variation is typically ±0.02-0.05
- The claimed difference (0.0022) is likely noise

**Problem 2: p-value abuse**
- p < 0.05 with enough runs will occur by chance
- No correction for multiple comparisons
- Statistical significance ≠ practical significance

**Problem 3: Missing variance**
- No confidence intervals
- No standard deviation across runs
- Single number hides uncertainty

### What should have been reported

> "Our method achieves **0.78 ± 0.03** F1 (mean ± std across 10 seeds), compared to the baseline's **0.78 ± 0.02**. The difference is not statistically significant (p = 0.42, paired t-test). The methods perform comparably on this benchmark."

### Discussion questions
- How many decimal places are meaningful given your variance?
- When does statistical significance matter?
- What's the cost of admitting "no significant difference"?

---

## Anti-Pattern 6: The Moving Target

**Best for:** Session 3 (Uncertainty)

### The evolution (across a project's Git history)

```
Commit 1: "Evaluate using accuracy"
Commit 2: "Accuracy is problematic due to class imbalance, switch to F1"
Commit 3: "F1 doesn't capture our goals, use custom metric"
Commit 4: "Custom metric v2 (fixed bug in v1)"
Commit 5: "Report macro-F1 instead of micro-F1"
Commit 6: "Final results look good!"
```

### What's wrong

**The pattern:**
- Metric changed until results looked favorable
- Each change was locally "justified"
- Final metric was selected *because* the method performed well on it

**This is HARKing (Hypothesizing After Results are Known):**
- You didn't predict which metric would show improvement
- You searched until you found one
- The "justification" was constructed post-hoc

### The honest alternative

**Pre-specify metrics:**
> "We will report: accuracy, macro-F1, micro-F1, and ARI. Our primary metric is macro-F1 because [justification]. We will consider the method successful if it improves macro-F1 by at least 5% over the strongest baseline."

**If you discover metric problems during experiments:**
- Acknowledge the exploration explicitly
- Report all metrics you tried
- Don't hide the ones where you didn't win

### Discussion questions
- How do you distinguish legitimate metric refinement from p-hacking?
- What should you do if you realize your pre-specified metric is flawed?
- How does pre-registration prevent this pattern?

---

## Using the Gallery in Class

### Suggested Schedule

| Session | Anti-Pattern | Teaching Point |
|---------|--------------|----------------|
| 1 | #1 Unfalsifiable Contribution | Hypothesis discipline |
| 2 | #2 Kitchen Sink | Ablation design |
| 2 | #3 Convenient Baseline | Fair comparison |
| 2 | #4 Data Leak | Evaluation integrity |
| 3 | #5 Precision Theater | Uncertainty quantification |
| 3 | #6 Moving Target | Pre-registration |

### Discussion Format

1. **Present** (3 min): Show the anti-pattern without labeling it as such
2. **Identify** (5 min): Students discuss in pairs what seems wrong
3. **Reveal** (5 min): Instructor explains the issues
4. **Connect** (2 min): Link to course concepts
5. **Prevent** (5 min): How would you avoid this mistake?

### Student Exercise (Optional)

Ask students to find an anti-pattern in a published paper (from a lower-tier venue to avoid embarrassing authors). Present anonymously. Discuss:
- What went wrong?
- Why might it have happened?
- What should the authors have done?
- What should reviewers have caught?
