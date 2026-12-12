---
title: Snappio
order: 1
featured: true
badge: main quest
meta: Next World Ventures · AI application architecture and development · 2024 – now
summary: A web app that helps people follow stories over time. Save a story, and Snappio tracks new developments across publications, newsletters, podcasts and videos.
decision: Embed the workflow in the agent, with lifecycle hooks enforcing required steps, so it keeps shared context without skipping work.
tags: [agent-harness, architecture, aws, iac]
links:
  - label: snappio.com
    href: https://www.snappio.com/
---

People may struggle to describe what they want to follow, yet recognize a story they care about as soon as they see it. In Snappio, users can browse and save a story. The system then tracks new developments, sparing them repeated searches and the effort of piecing the background together each time.

Snappio monitors publications, newsletters, podcasts, and videos. It groups related developments into a continuing story over days or weeks. For each development, it combines overlapping coverage while preserving details unique to individual sources. Readers can move from a summary to key facts, figures, and different perspectives, check original sources, and ask follow-up questions.

## My contributions

- I designed the architecture and helped implement the AI feature that tracks a story when a user saves it.
- **Embedding a workflow in an agent.** I helped develop Snappio's agent harness. Splitting a task across independent model calls makes the sequence easy to control but complicates sharing context. A single autonomous agent can retain that context, yet skip required steps or leave deliverables incomplete. We embedded the workflow in the agent and used lifecycle hooks to enforce critical steps at runtime, reducing reliance on prompt instructions. The agent retains context across the task and can decide how to carry out each step. Our goal was to let smaller, less expensive models complete the entire workflow as specified.
- I designed the machine learning algorithms for automatic tracking, accounting for evaluation, service deployment, and increasing data volumes.
- I helped bring the application to production using the team's AWS infrastructure and IaC tooling.

## Technical focus

AI applications, agent harness development, machine learning system design, web development, AWS, infrastructure as code.
