---
title: "AI is a power-up, not a player"
author: Seth Lumnah
date: August 2026
theme:
  override:
    footer:
      style: template
      left: ""
      center: ""
      right: ""
      height: 6 # ~20% of a 28-row presenting terminal (captions overlay reserves this band)
---

# AI is a power-up, not a player

## Scaling Go Library Maintenance with AI

<!-- end_slide -->

# About Me

<!-- column_layout: [1, 2] -->

<!-- column: 0 -->

![](assets/seth.png)

<!-- column: 1 -->

<!-- newlines: 2 -->

**Seth Lumnah**

Senior Lead Software Engineer, Capital One

- Go Community of Practice Lead
- Shared Libraries Maintainer

<!-- reset_layout -->

<!-- end_slide -->

# The Problem

The bottleneck is **human attention**.

## Review & Quality

- Proposals and PRs pile up
- Feedback is slow, inconsistent, dependent on who's available
- Every proposal deserves rigorous evaluation, but maintainers are busy

## Communication & Visibility

- Status updates
- Contributor outreach
- Progress tracking

All manual. All expensive.

<!-- end_slide -->

![image:width:85%](assets/gopher-tired.png)

_Go Gopher by Renee French (CC BY 4.0) · Generated with Gemini_

<!-- end_slide -->

# Foundation

## You Can't Automate What Isn't Standardized

<!-- end_slide -->

# Foundation

## You Can't Automate What Isn't Standardized

Conventions must live **in a repo, as plain text**:

- Lint configs
- Style guides in markdown
- Proposal templates
- Contribution guides

Without these, AI generates plausible noise.

With them, AI enforces your actual standards.

**Every game has rules. These are yours.**

<!-- end_slide -->

![image:width:85%](assets/gopher-rulebook.png)

_Go Gopher by Renee French (CC BY 4.0) · Generated with Gemini_

<!-- end_slide -->

# What AI Actually Does

## Time to Build the Skill Tree

![image:width:60%](assets/gopher-skill-tree.png)

_Go Gopher by Renee French (CC BY 4.0) · Generated with Gemini_

<!-- end_slide -->

# Open Agent Skills

## Markdown All the Way Down

The instructions you'd give a new maintainer — written down.

- Step-by-step instructions for how to perform the task
- Pointers to your codified standards (lint config, style guide, CONTRIBUTING.md)
- Shell scripts to handle the mechanical parts (fetching PRs, posting comments)
- A few agent affordances: where to fetch context, what format to output

<!-- end_slide -->

# /review-proposal

- Checks out a clean copy of `main` AND the style-guide repo

- Reads the **entire conversation** — not just the description

- Evaluates against 5 dimensions:
  - API clarity
  - Go best practices
  - Library conventions
  - Compatibility
  - Dependency impact

- Produces a structured review the maintainer can edit and post

<!-- end_slide -->

# /review-pr

- Checks out the PR to an isolated worktree — reviews against real code, not diffs

- Fetches the linked proposal, reads the full thread to understand what was **accepted**

- Catches deviations, convention violations, concurrency issues, simplification opportunities

- Inline file comments — maintainer edits, then posts

<!-- end_slide -->

# /cop-post-weekly and /cop-post-monthly

- **Weekly:** newly accepted proposals, discussions wanting feedback, unclaimed work

- **Monthly:** merged PRs by package, open proposals, contributor shout-outs

- Both went from "too expensive to produce" to "generated in seconds, edited in minutes"

<!-- end_slide -->

# The Key Insight

## Review the Full Context

![image:width:60%](assets/gopher-quest-log.png)

_Go Gopher by Renee French (CC BY 4.0) · Generated with Gemini_

<!-- end_slide -->

# Review the Full Context

- Issues and PRs evolve through discussion

- The opening post is often outdated by the time review happens

- A proposal might start as "add package X" and end up as "add two functions to existing package Y" after 20 comments

<!-- end_slide -->

# Review the Full Context

- The skill reads every comment in the discussion before it moves

- The difference between "AI that rubber-stamps" and "AI that gives the review a senior maintainer would give with unlimited time to read every thread"

<!-- end_slide -->

# The Impact

![image:width:70%](assets/gopher-level-up.png)

_Go Gopher by Renee French (CC BY 4.0) · Generated with Gemini_

<!-- end_slide -->

# The Impact

## Communication

- Monthly community updates died because compiling them took too long
- Weekly updates? Not even considered.

<!-- pause -->

- Monthly posts now exist every month
- Weekly posts now happen every week

<!-- end_slide -->

# The Impact

## Review

- Highest-output month in the repo's history coincided with consistent AI-assisted review and communication

- The harder-to-measure win: **review quality and consistency**
  - Every proposal gets the same rigorous evaluation regardless of which maintainer is available

<!-- end_slide -->

# Lessons for Any Go Library Maintainer

<!-- end_slide -->

# Lessons for Any Go Library Maintainer

- **Codify before you automate**
  - AI can't enforce standards that only exist in your head
  - Lint rules, templates, guides — write them down

- **Communication is the real bottleneck**
  - Most projects die from silence, not bad code
  - Automated "here's what's happening, here's where you can help" keeps contributors engaged

<!-- end_slide -->

# Lessons for Any Go Library Maintainer

- **AI is a power-up, not a player**
  - Skills clear the trash mobs — design judgment and community trust are the boss fight

- **Lower friction → more contributors**
  - Fast, consistent, helpful feedback makes first-time contributors come back

<!-- end_slide -->

# Call to Action

- Start with your conventions: style guide, lint config, proposal template, CONTRIBUTING.md

- Build skills that encode your review process
  - They're just markdown instructions

- The goal: spend your time on design decisions and mentorship
  - The things only you can do

<!-- end_slide -->

<!-- jump_to_middle -->

**AI is a power-up, not a player.**

<!-- end_slide -->

# Thank You!

**Seth Lumnah**

linkedin.com/in/sethdlumnah
