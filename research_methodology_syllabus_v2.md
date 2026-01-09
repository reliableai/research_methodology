# Research Methodology for AI Systems
**8 hours · 3 sessions · 1st-year PhD students (Computer Science)**

This course trains students to design **sound, crisp, research projects** systems.  
The focus is on  :

- problem definition: this is the most important aspect: finding the right problem, scoping it right, and framing it in a way that is both technically feasible and scientifically interesting. This also includes finding "good" research questions

- defining and scoping down the problem so that it is manageable, limiting the domain or types of data, identifying reasonable assumptions that keep the problem interesting but allow us to have a controlled, well-defined context that is actually manageable and addressable

- detailing research questions into experiments and hypotheses we want to test

- experiment design

- evaluation and reporting 

A key part is finding a really interesting and impactful problem, and framing it in a way that is both technically feasible and scientifically interesting.



A **running example**—*conversational clustering*—is used throughout the course to expose common methodological traps.  
No code is written; students design projects, experiments, and evaluations.

Pedagogical rhythm (repeated throughout):

> **Think individually → Breakout groups → Report back → Instructor synthesis**

---

## Session 1 — Problem Framing and Hypotheses
**Duration:** 2.5 hours  
**Goal:** Train problem framing and hypothesis discipline *before* any experimentation.

### Part A: What Is the Research Problem? (~75 min)

#### Core ideas
- Problem ≠ task ≠ benchmark ≠ dataset
- Research questions vs engineering questions
- Exploratory vs confirmatory research
- The danger of "I tried things and something worked"
- Why most PhD projects start too big or too vague

#### Running example introduction
Conversational clustering, introduced deliberately vaguely:
> "We want to cluster conversations to discover structure."

Used to show how the same data leads to **different research problems** depending on framing.

<!-- NEW: Technical primer -->
#### Technical primer (~15 min)
Brief instructor-led introduction to ground the running example:
- What is a conversation (in data terms)?
- What does "clustering" mean operationally?
- What are embeddings and why do they matter here?
- What decisions are hidden inside "cluster similar conversations"?

No deep ML knowledge assumed—just enough shared vocabulary to engage with the methodological questions.
<!-- END NEW -->

#### Structure & hands-on

**Individual thinking** (10 min)
- Students write what *they think* conversational clustering means as a research problem.

**Breakout groups** (20 min)
- Groups are assigned different stakeholder lenses (e.g., support operations, product insights, ML research).
- Each group defines:
  - the problem being addressed
  - the decision the research would support
  - what "success" would mean

**Report & synthesis** (15 min)
- Groups report back.
- Instructor highlights incompatibilities and ambiguities.
- Explicit discussion of task–problem slippage.

<!-- NEW: Artifact investigation -->
#### Artifact investigation (15 min)
- Instructor poses: "What would you need to actually investigate this problem?"
- Groups brainstorm:
  - What data would you need? Does it exist?
  - What labels or ground truth? Who would provide them?
  - What prior work should you look for?
- Discussion: the problem formulation implies artifact requirements—if artifacts don't exist, that reshapes the research.
<!-- END NEW -->

---

### Part B: Hypotheses, Claims, and Self-Deception (~75 min)

#### Core ideas
- Hypotheses vs post-hoc rationalization (HARKing)
- Exploratory work still implies hypotheses
- Claims as commitments
- What evidence actually supports (or fails to support) a claim
- The value of negative results

#### Running example continued
Conversational clustering used to surface implicit hypotheses such as:
- "Semantic embeddings capture issue similarity"
- "Clusters correspond to actionable categories"
- "Human labels approximate ground truth"

Students learn that clustering always encodes **assumptions and hypotheses**, even when framed as exploratory.

#### Structure & hands-on

**Provocation** (5 min)
- Statement posed to the class:
  > "Clustering is exploratory, so hypotheses don't apply."

**Breakout groups** (25 min)
- Given a short (fictional or real) conversational clustering paper/abstract.
- Groups identify:
  - implicit hypotheses
  - post-hoc claims
  - unfalsifiable statements

**Report & synthesis** (20 min)
- Instructor distinguishes:
  - hypotheses vs intuitions
  - claims vs observations
  - legitimate vs illegitimate conclusions

<!-- NEW: Expanded falsification exercise -->
#### Falsification exercise (25 min)
**Individual work** (10 min)
- For the conversational clustering problem, students write:
  - 2–3 explicit hypotheses
  - What observable outcome would support each
  - What would falsify each hypothesis
  - What would *not* count as evidence (and why)

**Pair critique** (10 min)
- Students swap with a neighbor
- Check: Is the falsification criterion actually testable? Or is it vague?

**Instructor synthesis** (5 min)
- Common failure modes: unfalsifiable hypotheses, circular definitions, hypotheses that can't fail
<!-- END NEW -->

### Session 1 Artifacts
- **Problem statement v1** (scoped, with stakeholder lens explicit)
- **Artifact requirements list** (what data/labels/resources would you need?)
- **Hypotheses table** (hypothesis · observable · falsification criteria)

---

## Session 2 — Evaluation: Pitfalls and Practice
**Duration:** 2 hours  
**Goal:** Make students understand that **evaluation defines the contribution**—and that most evaluation is broken.

<!-- NEW: This entire session is significantly expanded and restructured for teaching -->

### Part A: Why Evaluation Is Hard (~50 min)

#### Instructor-led: The evaluation problem
Evaluation is not a downstream concern—it *is* the research. Your contribution is only as strong as your ability to measure it.

#### Core concepts

**Measurement ≠ truth**
- Every metric is a proxy
- The map is not the territory
- "Accuracy" on what? According to whom?

**The evaluation trinity**
For any evaluation, you must answer:
1. What are you measuring? (construct validity)
2. How are you measuring it? (measurement validity)
3. Why should anyone believe the measurement? (credibility)

#### Evaluation failure modes (with examples)

| Failure mode | What it looks like | Why it's dangerous |
|--------------|-------------------|-------------------|
| **Construct mismatch** | Measuring "clustering quality" with silhouette score when you care about actionability | You optimize the wrong thing |
| **Metric gaming** | System learns to exploit metric without solving the problem | High scores, useless system |
| **Evaluation set leakage** | Test set statistics leak into design decisions | Overfitting disguised as generalization |
| **Label noise** | Human annotators disagree or make errors | Your "ground truth" isn't |
| **Distribution shift** | Eval set doesn't match deployment conditions | Lab success, field failure |
| **Survivorship bias** | Only evaluating cases where your method applies | Inflated performance |

#### Running example: Conversational clustering as evaluation nightmare
- No canonical ground truth—who decides if two conversations belong together?
- Human labels are noisy, biased, and expensive
- Intrinsic metrics (silhouette, Davies-Bouldin) don't measure usefulness
- What does "good clustering" even mean without a downstream task?

**Class discussion:** What would it take to *actually* evaluate conversational clustering?

---

### Part B: Intrinsic vs Extrinsic Evaluation (~30 min)

#### Definitions
- **Intrinsic:** Measures properties of the output itself (cluster coherence, perplexity, BLEU score)
- **Extrinsic:** Measures performance on a downstream task (user satisfaction, task completion, business metric)

#### The intrinsic trap
Intrinsic metrics are:
- Easy to compute
- Reproducible
- Often meaningless

**Example:** A clustering with perfect silhouette score that groups conversations by sentence length, not topic.

#### When intrinsic metrics are appropriate
- As a sanity check (not a success criterion)
- When tightly coupled to a validated downstream task
- In early exploration (with explicit caveats)

#### The extrinsic challenge
Extrinsic metrics are:
- Expensive to obtain
- Often noisy
- Dependent on confounders
- But they're what actually matters

#### Breakout exercise (15 min)
For conversational clustering, design:
1. An intrinsic evaluation (what metric? what does it assume?)
2. An extrinsic evaluation (what downstream task? what would you measure?)
3. How would the results differ? What would each tell you?

---

### Part C: Ground Truth, Baselines, and Honest Reporting (~40 min)

#### The ground truth problem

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

#### Running example
For conversational clustering:
- Support agents might label by "root cause"
- Product managers might label by "feature area"
- Users might label by "urgency"
- These are different ground truths—which is "right"?

#### Baselines as honesty tools

**Why baselines matter:**
- They establish what "trivial" performance looks like
- They expose whether your method adds value
- They force you to justify complexity

**Common baseline failures:**
- Weak baselines (straw men) that make your method look good
- Missing baselines (no comparison at all)
- Unfair baselines (your method gets tuning, baseline doesn't)

**Good baselines for clustering:**
- Random assignment
- Single-cluster (everything in one group)
- K-means on simple features (bag of words, TF-IDF)
- Previous published method (fairly implemented)

#### Ablations and failure cases

**Ablations:**
- Remove components systematically
- Shows what actually contributes
- Prevents "kitchen sink" research

**Failure cases:**
- Where does your method break?
- Reporting failures is not weakness—it's honesty
- Helps others know when (not) to use your work

#### Instructor synthesis: The evaluation design checklist
Before running any experiment, answer:
1. What metric? Why this one?
2. What is ground truth? How confident are you in it?
3. What baselines? Are they fair?
4. What ablations? What do they test?
5. What failure modes are you looking for?
6. What would make you conclude your method *doesn't* work?

---

### Session 2 Artifacts
- **Evaluation design worksheet** (metric · ground truth source · assumptions · limitations)
- **Baseline justification** (what baselines and why)
- **Explicit assumptions list** (what must be true for this evaluation to be valid)

<!-- END NEW -->

---

## Session 3 — Uncertainty, Integration, and Responsibility
**Duration:** 3.5 hours  
**Goal:** Confront uncertainty honestly, integrate all components into a coherent research design, and connect methodology to scientific responsibility.

### Part A: Uncertainty, Noise, and Winner's Curse (~75 min)

#### Core ideas
- Multiple hypothesis testing
- Winner's curse and portfolio bias
- Hidden degrees of freedom in experiments
- Why point estimates are dangerous
- Error bars as intellectual humility
- Sensitivity to seeds, sampling, and design choices

#### Running example
Conversational clustering revisited:
- Different embeddings, distances, algorithms, preprocessing choices
- Reporting only the "best" clustering as implicit p-hacking
- Apparent improvements driven by exploration, not signal

#### Structure & hands-on

**Thought experiment** (10 min)
- Instructor poses:
  > "We tried 50 clustering configurations and reported the best one. Our method achieves state-of-the-art performance."
- Class discussion: What's wrong with this?

**Breakout groups** (25 min)
- Groups enumerate all choices that could change outcomes:
  - embeddings (which model? which layer? how to pool?)
  - distance metrics (cosine, euclidean, learned?)
  - clustering algorithms (k-means, hierarchical, DBSCAN?)
  - preprocessing (lowercase? remove stopwords? truncate?)
  - number of clusters (fixed? selected how?)
  - sampling (which conversations? how many?)
  - random seeds
  - hyperparameters (for every component)

**Report & synthesis** (20 min)
- Instructor builds a full **choice tree** on the board
- Back-of-envelope: if each choice has 3 options, how many configurations exist?
- Discussion of where uncertainty enters and accumulates

<!-- NEW: Expanded uncertainty quantification -->
#### What to do about it (20 min)

**Approaches to honest reporting:**
- Report variance across seeds (not just best run)
- Report sensitivity to key hyperparameters
- Pre-register your evaluation protocol
- Distinguish exploratory from confirmatory experiments
- Adjust claims to match evidence strength

**The portfolio problem:**
- You tried many things; only some worked
- The "working" things may be noise
- Solutions: holdout test sets, pre-registration, explicit disclosure

**Class discussion:** What's the minimum honest reporting for conversational clustering?
<!-- END NEW -->

### Part A Artifact
- **Risk & uncertainty map** (where does uncertainty enter?)
- **'What would change my conclusion?' checklist**

---

### Part B: Research Design Integration (~60 min)

<!-- NEW: Structured integration exercise -->
#### Full design exercise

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

**Structured template provided** (see Course Materials below)
<!-- END NEW -->

---

### Part C: Peer Review and Responsibility (~75 min)

#### Student presentations (45 min)
- Each student (or group) presents:
  - Full research project design (5 min)
  - Self-identified weakest methodological point

#### Peer review (20 min)
- Structured rubric focusing on:
  - Problem clarity: Is it scoped? Is it a research question or an engineering task?
  - Hypothesis discipline: Are hypotheses explicit and falsifiable?
  - Evaluation credibility: Does the evaluation actually test the hypotheses?
  - Awareness of uncertainty: Are limitations acknowledged?

<!-- NEW: Expanded responsibility discussion -->
#### From Experiment to Knowledge (10 min)

**Core ideas**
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

#### Final synthesis
- Instructor closes with:
  - Methodology as responsibility
  - Rigor as protection against self-deception
  - Why many research failures are methodological, not technical
  - The goal: research that you can defend, that others can build on, that moves the field forward honestly
<!-- END NEW -->

### Session 3 Artifacts
- **Research Design Document v1** (complete 1-page design)
- **Peer review feedback** (given and received)

---

## Course Materials

<!-- NEW: Supporting materials section -->

### Provided to students

**Session 1:**
- Conversational clustering scenario brief
- Sample paper abstract for hypothesis extraction exercise
- Hypotheses table template

**Session 2:**
- Evaluation failure modes reference sheet
- Evaluation design worksheet template
- Baseline justification template

**Session 3:**
- Research design template (1-page structured format)
- Peer review rubric
- "What would change my conclusion?" checklist template

### Templates

#### Hypotheses Table
| Hypothesis | Observable outcome | Would support | Would falsify | Would NOT count as evidence |
|------------|-------------------|---------------|---------------|----------------------------|
| H1: ... | ... | ... | ... | ... |

#### Evaluation Design Worksheet
| Component | Your choice | Justification | Assumptions | What could go wrong |
|-----------|-------------|---------------|-------------|---------------------|
| Primary metric | | | | |
| Ground truth | | | | |
| Baseline 1 | | | | |
| Baseline 2 | | | | |
| Ablation 1 | | | | |

#### Research Design Template (1 page)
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
<!-- END NEW -->

---

## Course Outputs (Cumulative)
By the end of the course, each student has:
- A scoped research problem
- Artifact requirements analysis
- Clear research questions
- Explicit, falsifiable hypotheses
- A complete evaluation design (metric, ground truth, baselines, ablations)
- A risk and uncertainty analysis
- A peer-reviewed research methodology plan

---

## Summary: Session Overview

| Session | Duration | Focus | Key question |
|---------|----------|-------|--------------|
| 1 | 2.5h | Problem framing + hypotheses | *What are you actually trying to learn?* |
| 2 | 2h | Evaluation pitfalls and design | *How would you know if you succeeded?* |
| 3 | 3.5h | Uncertainty + integration + responsibility | *What can you honestly claim?* |

