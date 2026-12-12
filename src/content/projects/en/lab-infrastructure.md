---
title: Lab infrastructure
order: 6
meta: "UBC · systems administration and research engineering"
summary: "The shared servers and software setup that let our lab process data, train AI models and run websites."
decision: "Let data processing, AI training and websites share the same machines without getting in each other's way."
tags: [linux, docker, hpc]
---

## The problem

A research lab runs very different kinds of computer work: crunching large datasets, training AI models, and hosting websites for the tools it publishes. They all need to share the same machines without breaking each other.

## What I did

I set up and looked after our lab's own Linux servers. I used Docker to give each kind of work its own self-contained environment, so a change for one project wouldn't break another. Doing this alongside my research meant I understood both sides: building models, and running the machines they depend on.

## Tools

Linux, Docker, high-performance computing.
