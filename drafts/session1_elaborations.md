# Session 1 — Elaborations

## Expanded Technical Primer (~20 min)

This section provides shared vocabulary so students can engage with methodological questions without getting lost in technical details.

### What is a "conversation" in data terms?

A conversation is a **sequence of messages** exchanged between participants. But this simple definition hides many choices:

| Aspect | Questions to consider |
|--------|----------------------|
| **Structure** | Single-turn vs. multi-turn? How do you define conversation boundaries? |
| **Participants** | Two-party (user + agent) or multi-party? Are roles symmetric? |
| **Content** | Text only? Or also metadata (timestamps, channel, attachments, sentiment scores)? |
| **Context window** | Does message 47 "know about" message 1? How much history matters? |
| **Granularity** | Is the unit a message, a turn, a conversation, or a session? |

**Key insight:** Before you can cluster conversations, you must decide what a "conversation" *is*. This is already a research decision.

### What does "clustering" mean operationally?

Clustering assigns items to groups such that items within a group are "similar" and items across groups are "different." But:

- **Similarity according to what?** Topic? Intent? Outcome? Length? Sentiment? Language?
- **How many clusters?** Fixed k? Data-driven? Hierarchical?
- **Hard or soft?** Does each conversation belong to exactly one cluster, or can it have partial membership?
- **What representation?** Raw text? Embeddings? Extracted features?

**Key insight:** "Cluster similar conversations" is not a method—it's a design space with hundreds of possible instantiations.

### What are embeddings and why do they matter?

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

### What decisions are hidden inside "cluster similar conversations"?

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

## Problem Statement Transformation Example

Before the breakout exercise, show students how to transform vague problem statements into research-ready formulations.

### The Transformation Process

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

### Transformation checklist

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

## Artifact Requirements Investigation (Expanded)

After groups define their problem framings, push them to confront feasibility:

### Guiding questions

**Data:**
- What data would you need? Does it exist?
- How much data? (10 conversations? 10,000? 1 million?)
- What format? What fields?
- Is it accessible? (Privacy, licensing, company restrictions)
- Is it representative of the problem you're studying?

**Labels / Ground Truth:**
- What constitutes "correct" clustering for your framing?
- Who would provide labels? (Experts? Crowdworkers? Users?)
- How much would labeling cost?
- What if annotators disagree?
- Can you even get ground truth, or is it fundamentally subjective?

**Prior Work:**
- What has been tried before?
- Why didn't it work? (Or did it work, and you're solving a solved problem?)
- What methods exist that you could adapt or compare against?

**Resources:**
- Compute requirements?
- Human annotation time?
- Domain expertise needed?

### The feasibility trap

> **If the artifacts don't exist, that reshapes the research.**

Common scenarios:
- You need labeled data, but labeling would cost $50,000 → Research question changes
- You need production data, but it's under NDA → Scope to public datasets
- You need expert annotators, but experts disagree → The "ground truth" itself becomes a research question

**Instructor point:** Problem formulation and artifact requirements are coupled. A beautiful problem with no feasible data is not a research project—it's a wish.
