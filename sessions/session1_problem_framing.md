# Session 1 — Problem Framing and Hypotheses

**Duration:** 2.5 hours
**Goal:** Train problem framing and hypothesis discipline *before* any experimentation.

---

## Learning Objectives

By the end of this session, students will be able to:

**Problem Definition**
1. Distinguish between a research problem, a task, a benchmark, and a dataset—and explain why conflating them is dangerous
2. Identify the stakeholder and decision context for a given research problem
3. Transform a vague problem statement into a scoped, testable research question
4. Evaluate whether a problem statement is sufficiently specific to guide research design

**Artifact Requirements**
5. Enumerate the data, labels, and resources required to investigate a research problem
6. Assess the feasibility of a research project based on artifact availability
7. Revise problem framing when required artifacts are unavailable

**Hypothesis Discipline**
8. Distinguish between hypotheses, intuitions, and post-hoc rationalizations
9. Formulate explicit, falsifiable hypotheses for a given research question
10. Specify observable outcomes that would support or falsify each hypothesis
11. Recognize HARKing (Hypothesizing After Results are Known) in published work and their own thinking

---

## Part A: What Is the Research Problem? (~75 min)

### Core Ideas

- Problem ≠ task ≠ benchmark ≠ dataset
- Research questions vs engineering questions
- Exploratory vs confirmatory research
- The danger of "I tried things and something worked"
- Why most PhD projects start too big or too vague

### Running Example Introduction

Conversational clustering, introduced deliberately vaguely:

> "We want to cluster conversations to discover structure."

Used to show how the same data leads to **different research problems** depending on framing.

---

### Technical Primer (~20 min)

This section provides shared vocabulary so students can engage with methodological questions without getting lost in technical details.

#### What is a "conversation" in data terms?

A conversation is a **sequence of messages** exchanged between participants. But this simple definition hides many choices:

| Aspect | Questions to consider |
|--------|----------------------|
| **Structure** | Single-turn vs. multi-turn? How do you define conversation boundaries? |
| **Participants** | Two-party (user + agent) or multi-party? Are roles symmetric? |
| **Content** | Text only? Or also metadata (timestamps, channel, attachments, sentiment scores)? |
| **Context window** | Does message 47 "know about" message 1? How much history matters? |
| **Granularity** | Is the unit a message, a turn, a conversation, or a session? |

**Key insight:** Before you can cluster conversations, you must decide what a "conversation" *is*. This is already a research decision.

#### What does "clustering" mean operationally?

Clustering assigns items to groups such that items within a group are "similar" and items across groups are "different." But:

- **Similarity according to what?** Topic? Intent? Outcome? Length? Sentiment? Language?
- **How many clusters?** Fixed k? Data-driven? Hierarchical?
- **Hard or soft?** Does each conversation belong to exactly one cluster, or can it have partial membership?
- **What representation?** Raw text? Embeddings? Extracted features?

**Key insight:** "Cluster similar conversations" is not a method—it's a design space with hundreds of possible instantiations.

#### What are embeddings and why do they matter?

Embeddings are numerical representations (vectors) of text that attempt to capture semantic meaning.

```
"My order hasn't arrived" → [0.23, -0.87, 0.12, ..., 0.45]  (768 dimensions)
"Package not delivered"   → [0.21, -0.85, 0.14, ..., 0.43]  (similar vector)
"I love your product"     → [-0.12, 0.34, 0.78, ..., -0.22] (different vector)
```

**Critical choices hidden in embeddings:**
- Which model? (sentence-transformers, OpenAI, domain-specific?)
- Which layer? (last layer? pooled? CLS token?)
- Trained on what data? (Does it understand your domain?)
- What does "similarity" mean to this model?

**Key insight:** Embeddings are not neutral—they encode assumptions about what makes texts "similar." Choosing an embedding model is choosing a theory of similarity.

#### What decisions are hidden inside "cluster similar conversations"?

```
┌─────────────────────────────────────────────────────────────────┐
│                    "Cluster similar conversations"              │
├─────────────────────────────────────────────────────────────────┤
│  1. Define conversation boundaries                              │
│  2. Choose what content to include (text, metadata, context)    │
│  3. Preprocess (lowercase? remove stopwords? handle typos?)     │
│  4. Choose representation (embeddings? features? hybrid?)       │
│  5. Choose embedding model (if using embeddings)                │
│  6. Choose distance/similarity metric                           │
│  7. Choose clustering algorithm                                 │
│  8. Choose number of clusters (or selection method)             │
│  9. Handle edge cases (empty conversations, outliers)           │
│ 10. Decide what "success" means                                 │
└─────────────────────────────────────────────────────────────────┘
```

Each of these is a **research decision** that affects outcomes. Most papers report only a fraction of these choices.

---

### Problem Statement Transformation Example

Before the breakout exercise, show students how to transform vague problem statements into research-ready formulations.

#### The Transformation Process

**❌ Bad (vague, task-focused):**
> "We want to cluster customer support conversations."

*Problems:* No stakeholder. No decision. No success criterion. This is a task description, not a research problem.

---

**⚠️ Better (but still incomplete):**
> "We want to automatically categorize support tickets to help agents respond faster."

*Progress:* Has a stakeholder (agents) and a goal (faster response). But: What does "categorize" mean? How do we measure "faster"? Why is this hard?

---

**✓ Good (scoped, testable):**
> "Support agents at Company X spend ~40% of their time reading tickets to understand the issue type before responding. We hypothesize that semantically clustering conversations by issue type—where 'issue type' is defined by required resolution action—can reduce this triage time by surfacing similar resolved tickets. The research question is: can embedding-based clustering recover actionable issue categories that align with agent-defined resolution workflows?"

*Why this works:*
- **Stakeholder:** Support agents at Company X
- **Decision enabled:** How to prioritize/route tickets
- **Measurable outcome:** Triage time reduction
- **Specific framing:** "Issue type" defined by resolution action (not topic, not sentiment)
- **Testable hypothesis:** Clustering aligns with agent workflows
- **Implicit scope:** One company, one definition of "issue type"

---

#### Transformation Checklist

When refining a problem statement, ensure you can answer:

| Question | If you can't answer... |
|----------|------------------------|
| Who cares about this? | Your problem has no stakeholder |
| What decision does solving this enable? | Your problem is academic navel-gazing |
| What would "success" look like, concretely? | Your problem is unfalsifiable |
| Why is this hard? (What's the technical challenge?) | Your problem might be trivial |
| Why hasn't this been solved? | Your problem might already be solved |
| What's the scope boundary? | Your problem is too big |

---

### Structure & Hands-On

→ **Run Breakout 1: "From Needs to Research Questions"** (30 min)
See `breakouts/01_from_needs.md` for full materials and facilitation guide.

Groups meet different stakeholders (Support Ops, Product, Risk, ML Research) who all have the same data but different real-world needs. Each group formulates a research question grounded in their stakeholder's problem. The collision: 4 incompatible research questions from the same data and technique. Teaches: problem ≠ task ≠ benchmark ≠ dataset.

With 65 students: 4 groups per stakeholder, consolidation round to elect spokespersons, 4 presentations not 16.

---

### Artifact Investigation (15 min)

Instructor poses: "What would you need to actually investigate this problem?"

Groups brainstorm:
- What data would you need? Does it exist?
- What labels or ground truth? Who would provide them?
- What prior work should you look for?

**Guiding questions for data:**
- How much data? (10 conversations? 10,000? 1 million?)
- What format? What fields?
- Is it accessible? (Privacy, licensing, company restrictions)
- Is it representative of the problem you're studying?

**Guiding questions for labels/ground truth:**
- What constitutes "correct" clustering for your framing?
- Who would provide labels? (Experts? Crowdworkers? Users?)
- How much would labeling cost?
- What if annotators disagree?
- Can you even get ground truth, or is it fundamentally subjective?

**The feasibility trap:**
> **If the artifacts don't exist, that reshapes the research.**

Common scenarios:
- You need labeled data, but labeling would cost $50,000 → Research question changes
- You need production data, but it's under NDA → Scope to public datasets
- You need expert annotators, but experts disagree → The "ground truth" itself becomes a research question

**Instructor point:** Problem formulation and artifact requirements are coupled. A beautiful problem with no feasible data is not a research project—it's a wish.

---

## Part B: Hypotheses, Claims, and Self-Deception (~75 min)

### Core Ideas

- Hypotheses vs post-hoc rationalization (HARKing)
- Exploratory work still implies hypotheses
- Claims as commitments
- What evidence actually supports (or fails to support) a claim
- The value of negative results

### Running Example Continued

Conversational clustering used to surface implicit hypotheses such as:
- "Semantic embeddings capture issue similarity"
- "Clusters correspond to actionable categories"
- "Human labels approximate ground truth"

Students learn that clustering always encodes **assumptions and hypotheses**, even when framed as exploratory.

### Structure & Hands-On

**Provocation** (5 min)
- Statement posed to the class:
  > "Clustering is exploratory, so hypotheses don't apply."

→ **Run Breakout 2: "Hypothesis Autopsy"** (28 min)
See `breakouts/02_hypothesis_autopsy.md` for full materials and facilitation guide.

Groups analyze the same flawed ClusterNet abstract through different forensic lenses: Prosecutor (find unsupported claims), Defense Attorney (steel-man the paper), Reviewer (write a structured review), Author (plan a revision). The gap between prosecution and defense is where bad methodology lives.

With 65 students: 4 groups per forensic role, consolidation round, 4 spokesperson presentations.

---

### Falsification Exercise (25 min)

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

---

## Session 1 Artifacts

- **Problem statement v1** (scoped, with stakeholder lens explicit)
- **Artifact requirements list** (what data/labels/resources would you need?)
- **Hypotheses table** (hypothesis · observable · falsification criteria)

### Hypotheses Table Template

| Hypothesis | Observable outcome | Would support | Would falsify | Would NOT count as evidence |
|------------|-------------------|---------------|---------------|----------------------------|
| H1: ... | ... | ... | ... | ... |
| H2: ... | ... | ... | ... | ... |
| H3: ... | ... | ... | ... | ... |

---

## Anti-Pattern Discussion (Optional)

### The Unfalsifiable Contribution

**From a paper abstract:**
> "We propose ClusterNet, a novel deep learning approach for conversation clustering. Our method leverages transformer-based representations to capture semantic similarity. Experiments on our curated dataset show that ClusterNet produces meaningful clusters that reveal underlying conversation structure."

**Discussion questions:**
- What's the falsifiable hypothesis here?
- What does "meaningful" mean?
- What result would make the authors conclude their method failed?
- How should this have been written?
