# Learning Objectives

Explicit, measurable learning objectives for each session. These help both instructor and students track progress.

---

## Session 1 — Problem Framing and Hypotheses

### By the end of this session, students will be able to:

**Problem Definition (Cognitive)**
1. **Distinguish** between a research problem, a task, a benchmark, and a dataset — and explain why conflating them is dangerous
2. **Identify** the stakeholder and decision context for a given research problem
3. **Transform** a vague problem statement into a scoped, testable research question
4. **Evaluate** whether a problem statement is sufficiently specific to guide research design

**Artifact Requirements (Practical)**
5. **Enumerate** the data, labels, and resources required to investigate a research problem
6. **Assess** the feasibility of a research project based on artifact availability
7. **Revise** problem framing when required artifacts are unavailable

**Hypothesis Discipline (Cognitive)**
8. **Distinguish** between hypotheses, intuitions, and post-hoc rationalizations
9. **Formulate** explicit, falsifiable hypotheses for a given research question
10. **Specify** observable outcomes that would support or falsify each hypothesis
11. **Recognize** HARKing (Hypothesizing After Results are Known) in published work and their own thinking

**Self-Assessment Questions:**
- Can I take a vague research idea and turn it into a specific, testable problem statement?
- Can I look at a paper and identify the implicit hypotheses the authors didn't state?
- Do I know what data I would need before I start designing experiments?

---

## Session 2 — Evaluation: Pitfalls and Practice

### By the end of this session, students will be able to:

**Evaluation Concepts (Cognitive)**
1. **Explain** why "evaluation defines the contribution" — and why evaluation is research, not afterthought
2. **Identify** common evaluation failure modes (construct mismatch, metric gaming, leakage, label noise, distribution shift, survivorship bias, baseline dressing)
3. **Distinguish** between intrinsic and extrinsic evaluation and articulate when each is appropriate

**Evaluation Design (Practical)**
4. **Design** an evaluation that actually tests the stated hypotheses
5. **Select** appropriate metrics and justify why they measure what matters
6. **Identify** ground truth sources and articulate their limitations
7. **Design** a baseline suite that provides fair, informative comparisons
8. **Plan** ablation studies that isolate the contribution of specific components

**Critical Analysis (Cognitive)**
9. **Critique** evaluation designs in published papers — identifying weaknesses and unstated assumptions
10. **Recognize** when intrinsic metrics are being used as success criteria without validation
11. **Identify** baseline dressing and unfair comparisons

**Self-Assessment Questions:**
- If someone asked "how do you know your method works?", could I give a rigorous answer?
- Can I look at a paper's experiments and identify what's actually being tested vs. what's claimed?
- Do I understand what my baselines are testing and why I chose them?

---

## Session 3 — Uncertainty, Integration, and Responsibility

### By the end of this session, students will be able to:

**Uncertainty and Variance (Cognitive)**
1. **Enumerate** sources of uncertainty in ML experiments (seeds, hyperparameters, sampling, choice of method)
2. **Explain** the portfolio problem and winner's curse in the context of hyperparameter exploration
3. **Calculate** the effective number of comparisons in their experimental setup
4. **Distinguish** between exploratory and confirmatory experiments

**Honest Reporting (Practical)**
5. **Design** experiments that separate exploration from confirmation
6. **Report** results with appropriate uncertainty quantification
7. **Disclose** the exploration process honestly (what was tried, how selections were made)
8. **Apply** robustness checks (multiple seeds, sensitivity analysis, holdout evaluation)

**Research Integration (Practical)**
9. **Synthesize** problem framing, hypotheses, and evaluation into a coherent 1-page research design
10. **Identify** the weakest methodological point in their own research design
11. **Specify** what evidence would make them abandon their approach

**Scientific Responsibility (Cognitive)**
12. **Distinguish** between reproducibility and replicability
13. **Articulate** what claims are (and are not) supported by given evidence
14. **Recognize** how research incentives can lead to hype and overclaiming
15. **Explain** how the same results should be framed differently in different contexts (thesis, industry report, product decision)

**Self-Assessment Questions:**
- Can I honestly say how many configurations I tried before finding one that worked?
- Do I know what would make me conclude my method doesn't work?
- Could I defend every claim in my paper to a skeptical reviewer?

---

## Cross-Session Integration

### Cumulative competencies (by end of course):

Students should be able to take a vague research idea and:

1. **Frame** it as a specific, scoped research problem with clear stakeholder context
2. **Identify** artifact requirements and assess feasibility
3. **Formulate** explicit, falsifiable hypotheses
4. **Design** an evaluation that actually tests those hypotheses, with appropriate metrics, ground truth, baselines, and ablations
5. **Quantify** uncertainty and disclose the exploration process
6. **Critique** their own work and others' work for methodological weaknesses
7. **Report** results honestly, with claims calibrated to evidence

### The meta-skill:

> **Students should internalize the habit of asking: "How would I know if I'm fooling myself?"**

This is the core methodological competency. Every tool taught in this course—hypothesis discipline, evaluation design, uncertainty quantification, honest reporting—serves this fundamental question.
