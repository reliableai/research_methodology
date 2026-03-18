# Breakout 1: From Needs to Research Questions

**Session:** 1, Part A (Problem Framing)
**Duration:** 30 minutes
**Replaces:** Stakeholder lens breakout exercise
**Groups:** ~16 groups of 4 students (4 groups per stakeholder)

---

## Learning Goal

Students experience viscerally that the same data and technique become completely different research projects depending on whose real need drives the framing. Research worth doing starts with someone's actual problem — not with a technique looking for a purpose.

---

## Setup (2 min)

> "A company has shared a large corpus of customer support conversations with your research group. Different people in that company have different problems they need help with. Each group will meet a different stakeholder. Your job: turn their real-world need into a concrete research question and a plan to answer it."

**With 65 students (~16 groups):** Assign 4 groups per stakeholder. Groups with the same stakeholder should NOT sit next to each other — they'll compare notes later, and independent work first makes that comparison richer.

Project the **shared context card**. Project (or read aloud) each **stakeholder card** — groups only need to focus on their assigned stakeholder. Alternatively, print 4 copies per role (16 total) and distribute.

---

## Shared Context Card

```
┌─────────────────────────────────────────────────────────────────┐
│                        SHARED CONTEXT                           │
│                                                                 │
│  Available data:                                                │
│  • 50,000 customer support conversations (text)                 │
│  • Metadata: timestamps, agent ID, resolution status            │
│  • Average conversation: 12 messages, 2 participants            │
│  • Domain: SaaS product (project management tool)               │
│  • Time span: 18 months                                         │
│                                                                 │
│  Available tools:                                               │
│  • Embedding models (e.g., Sentence-BERT, OpenAI)               │
│  • Standard clustering algorithms                               │
│  • Human annotators (limited budget: 500 labels max)            │
│                                                                 │
│  Constraint:                                                    │
│  • 3-month project timeline                                     │
│  • Deliverable: research report + prototype                     │
└─────────────────────────────────────────────────────────────────┘
```

---

## Stakeholder Cards

### Card A — VP of Support Operations

```
┌─────────────────────────────────────────────────────────────────┐
│  STAKEHOLDER CARD                                    Group A    │
│                                                                 │
│  DANA CHEN, VP of Support Operations                            │
│                                                                 │
│  What Dana told you:                                            │
│                                                                 │
│  "My agents spend 40% of their time just figuring out what      │
│  the problem is before they can start helping. We have 50       │
│  agents handling 200 tickets/day. If I could auto-route         │
│  tickets to the right specialist, I'd save $2M/year in          │
│  agent time. I don't care how you do it — I need tickets        │
│  going to the right person within 30 seconds."                  │
│                                                                 │
│  Dana's success metric: "Faster resolution, fewer transfers     │
│  between agents."                                               │
│                                                                 │
│  FORMULATE A RESEARCH QUESTION THAT ADDRESSES DANA'S NEED.     │
│  Include: what you'd investigate, how you'd know if you         │
│  succeeded, and what would change in practice if you're right.  │
└─────────────────────────────────────────────────────────────────┘
```

### Card B — Head of Product

```
┌─────────────────────────────────────────────────────────────────┐
│  STAKEHOLDER CARD                                    Group B    │
│                                                                 │
│  MARCO SILVA, Head of Product                                   │
│                                                                 │
│  What Marco told you:                                           │
│                                                                 │
│  "I have no idea what our users actually struggle with.         │
│  Product decisions are based on gut feel and whoever            │
│  shouts loudest in the Slack channel. I need a systematic       │
│  way to understand: what are the top pain points? Are they      │
│  changing over time? When we ship a fix, does the               │
│  conversation pattern actually change?"                         │
│                                                                 │
│  Marco's success metric: "I can point to data when I            │
│  prioritize the roadmap."                                       │
│                                                                 │
│  FORMULATE A RESEARCH QUESTION THAT ADDRESSES MARCO'S NEED.    │
│  Include: what you'd investigate, how you'd know if you         │
│  succeeded, and what would change in practice if you're right.  │
└─────────────────────────────────────────────────────────────────┘
```

### Card C — Chief Risk Officer

```
┌─────────────────────────────────────────────────────────────────┐
│  STAKEHOLDER CARD                                    Group C    │
│                                                                 │
│  PRIYA KAPOOR, Chief Risk Officer                               │
│                                                                 │
│  What Priya told you:                                           │
│                                                                 │
│  "Last quarter we had a billing bug that affected 2,000         │
│  users. Support tickets about it started trickling in on        │
│  Monday, but we didn't notice the pattern until Thursday        │
│  when it hit social media. By then we had 500 angry             │
│  public posts. I need an early warning system. I need to        │
│  know when a NEW type of problem is emerging before it          │
│  becomes a crisis."                                             │
│                                                                 │
│  Priya's success metric: "We detect emerging issues at          │
│  least 48 hours before they escalate."                          │
│                                                                 │
│  FORMULATE A RESEARCH QUESTION THAT ADDRESSES PRIYA'S NEED.    │
│  Include: what you'd investigate, how you'd know if you         │
│  succeeded, and what would change in practice if you're right.  │
└─────────────────────────────────────────────────────────────────┘
```

### Card D — ML Research Lead

```
┌─────────────────────────────────────────────────────────────────┐
│  STAKEHOLDER CARD                                    Group D    │
│                                                                 │
│  ALEX NOVAK, ML Research Lead at a lab                          │
│                                                                 │
│  What Alex told you:                                            │
│                                                                 │
│  "I'm interested in whether current embedding models            │
│  actually capture the pragmatic structure of multi-turn         │
│  conversations, or whether they just encode surface             │
│  lexical features. Conversations have structure that            │
│  single sentences don't — turn-taking, topic drift,             │
│  resolution patterns. I want to understand what                 │
│  clustering reveals about representation quality.               │
│  Publication is the goal."                                      │
│                                                                 │
│  Alex's success metric: "Novel finding about conversation       │
│  representations, publishable at a top NLP venue."              │
│                                                                 │
│  FORMULATE A RESEARCH QUESTION THAT ADDRESSES ALEX'S NEED.     │
│  Include: what you'd investigate, how you'd know if you         │
│  succeeded, and what would change in practice if you're right.  │
└─────────────────────────────────────────────────────────────────┘
```

---

## Phase 1: The Pitch (12 min)

Groups formulate their research questions. With 16 groups, you can't circulate to all of them. Use **table captains** (see overview) or project the nudge questions:

**Nudge questions (project these):**
- "What is the actual problem this person faces?"
- "What would change in practice if your research succeeds?"
- "How would you know if your answer is right or wrong?"
- "Is your question answerable with the data you have?"

If a group drifts to generic "we'll cluster conversations and see what comes out," push them: "That's a technique, not a research question. What does Dana actually need to know?"

---

## Phase 1.5: Role Cluster Consolidation (5 min)

**This step is key for scaling.** Before the full-class report-back, same-stakeholder groups find each other.

> "All Dana groups — stand up and find each other. You have 3 minutes: compare your research questions. Did you frame the problem the same way? Pick one spokesperson to present."

Repeat for Marco, Priya, Alex. 4 clusters of 4 groups each, ~16 students per cluster. They don't need to merge — just compare and elect a spokesperson.

**Bonus:** Intra-role disagreement is a powerful teaching moment. If all 4 Dana groups wrote different research questions despite the same brief, that proves the point before you even get to the collision.

## Phase 2: The Collision (8 min)

**4 spokespersons present (1.5 min each),** not 16 groups. Put this table on the board/projector and fill it as they present:

| | Dana (Support Ops) | Marco (Product) | Priya (Risk) | Alex (ML Research) |
|---|---|---|---|---|
| **Research question** | | | | |
| **What "success" means** | | | | |
| **How you'd know** | | | | |
| **What changes in practice** | | | | |
| **Key assumption** | | | | |

After the 4 spokespersons, quick show of hands within each role cluster: "Did your group arrive at a different research question than your spokesperson? Raise your hand." Expect 30-50% of hands up — this is gold.

The incompatibilities will be obvious:
- Dana wants **static categories** (route to specialist X). Marco wants **trends over time**.
- Priya wants to detect **novelty** (new clusters). Alex wants to understand **representation quality**.
- Dana's ground truth is **agent routing decisions**. Alex's ground truth is **representation probing tasks**.
- They all said "clustering" but mean completely different things.
- AND groups with the same stakeholder still disagreed — framing is subjective even with the same brief.

---

## Phase 3: The Point (5 min)

Instructor synthesis:

> "Every group had the same data and the same technique — clustering. Yet you produced four incompatible research questions. The algorithm doesn't know which question matters. The data doesn't know. **You** have to decide, and that decision determines whether your research is meaningful or just technically busy."
>
> "The moment you grounded your work in someone's real need, the vague phrase 'cluster conversations' became a specific, testable, *falsifiable* research question. Without the need, you have a technique looking for a purpose. With the need, you have research worth doing."

Connect to the four-level framework:
- **Problem:** each stakeholder's need
- **Task:** clustering conversations
- **Benchmark:** the specific evaluation each group designed
- **Dataset:** the 50K conversations

Same dataset and task, four different problems, four different benchmarks. This is why "problem ≠ task ≠ benchmark ≠ dataset."

---

## Common Pitfalls & Instructor Notes

- **Groups write too generic questions.** The projected nudge questions help. Table captains can also push.
- **Groups focus on the algorithm.** Redirect: "DBSCAN vs K-means is a design choice, not a research question. What's the question?"
- **Consolidation is noisy.** 65 people standing up and finding their stakeholder cluster is loud. Assign seating by role beforehand if the room allows, or use colored cards (same color = same stakeholder).
- **Spokesperson is too brief.** Prompt: "Tell us your research question, how you'd know if you succeeded, and what would change in practice."
- **Intra-role disagreement is low.** If all Dana groups agreed, ask: "What if Dana also said she wants to predict which issues will escalate? Does that change your question?" Introduce a wrinkle to show framing sensitivity.
