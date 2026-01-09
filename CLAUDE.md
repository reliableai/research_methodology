# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a PhD course on Research Methodology (10 hours, 3 sessions) for the University of Trento. The repository contains course materials and a website for the course.

## Repository Structure

- `docs/` - Static HTML/CSS/JS course website (GitHub Pages)
  - `index.html` - Main page with course overview, sessions, materials, anti-patterns
  - `css/style.css` - Complete styling with CSS custom properties
  - `js/main.js` - Scroll effects, animations, navigation highlighting
- `sessions/` - Detailed session content in markdown
- `drafts/` - Work-in-progress elaborations
- `research_methodology_syllabus_v2.md` - Master syllabus document

## Course Structure

3 sessions of ~3-4 hours each:
1. **Problem Framing & Scoping** - Research questions, assumptions, hypotheses
2. **Experimentation & Evaluation** - Experiment design, evaluation pitfalls, baselines
3. **Student Presentations** - Individual 4-slide presentations with peer review

## Website Development

The website is static HTML. To preview:
```bash
open docs/index.html
```

The CSS uses custom properties defined in `:root` for colors, spacing, and typography. Key design tokens:
- `--color-primary`: Deep blue (#1e3a5f)
- `--color-accent`: Terracotta (#c9553d)
- Fonts: Source Serif 4 (headings), Inter (body), JetBrains Mono (code)

## Content Guidelines

- The course uses "conversational clustering" as a running example throughout
- Anti-patterns gallery shows real methodological failures
- Key concept: "How would I know if I'm fooling myself?"
- Student presentations follow a strict 4-slide format: Problem, Scope, Definition of Done, Data & Experiments
