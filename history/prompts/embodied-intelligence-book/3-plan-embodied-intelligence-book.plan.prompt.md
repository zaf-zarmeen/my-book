---
id: 3
title: Plan Embodied Intelligence Book
stage: plan
date: 2025-12-07
surface: agent
model: 
feature: embodied-intelligence-book
branch: 001-embodied-intelligence-book
user: 
command: /sp.plan
labels: [planning, embodied-intelligence, robotics, education]
links:
  spec: ../spec.md
  ticket: null
  adr: null
  pr: null
files:
 - specs/001-embodied-intelligence-book/plan.md
 - specs/001-embodied-intelligence-book/research.md
 - specs/001-embodied-intelligence-book/data-model.md
 - specs/001-embodied-intelligence-book/quickstart.md
 - specs/001-embodied-intelligence-book/contracts/interactive-features-api.yaml
tests:
 - 
---

## Prompt

```
$ARGUMENTS
```

You **MUST** consider the user input before proceeding (if not empty).

## Outline

1. **Setup**: Run `.specify/scripts/powershell/setup-plan.ps1 -Json` from repo root and parse JSON for FEATURE_SPEC, IMPL_PLAN, SPECS_DIR, BRANCH. For single quotes in args like "I'm Groot", use escape syntax: e.g 'I'\''m Groot' (or double-quote if possible: "I'm Groot").

2. **Load context**: Read FEATURE_SPEC and `.specify/memory/constitution.md`. Load IMPL_PLAN template (already copied).

3. **Execute plan workflow**: Follow the structure in IMPL_PLAN template to:
   - Fill Technical Context (mark unknowns as "NEEDS CLARIFICATION")
   - Fill Constitution Check section from constitution
   - Evaluate gates (ERROR if violations unjustified)
   - Phase 0: Generate research.md (resolve all NEEDS CLARIFICATION)
   - Phase 1: Generate data-model.md, contracts/, quickstart.md
   - Phase 1: Update agent context by running the agent script
   - Re-evaluate Constitution Check post-design

4. **Stop and report**: Command ends after Phase 2 planning. Report branch, IMPL_PLAN path, and generated artifacts.

## Phases

### Phase 0: Outline & Research

1. **Extract unknowns from Technical Context** above:
   - For each NEEDS CLARIFICATION → research task
   - For each dependency → best practices task
   - For each integration → patterns task

2. **Generate and dispatch research agents**:

   ```text
   For each unknown in Technical Context:
     Task: "Research {unknown} for {feature context}"
   For each technology choice:
     Task: "Find best practices for {tech} in {domain}"
   ```

3. **Consolidate findings** in `research.md` using format:
   - Decision: [what was chosen]
   - Rationale: [why chosen]
   - Alternatives considered: [what else evaluated]

**Output**: research.md with all NEEDS CLARIFICATION resolved

### Phase 1: Design & Contracts

**Prerequisites:** `research.md` complete

1. **Extract entities from feature spec** → `data-model.md`:
   - Entity name, fields, relationships
   - Validation rules from requirements
   - State transitions if applicable

2. **Generate API contracts** from functional requirements:
   - For each user action → endpoint
   - Use standard REST/GraphQL patterns
   - Output OpenAPI/GraphQL schema to `/contracts/`

3. **Agent context update**:
   - Run `.specify/scripts/powershell/update-agent-context.ps1 -AgentType qwen`
   - These scripts detect which AI agent is in use
   - Update the appropriate agent-specific context file
   - Add only new technology from current plan
   - Preserve manual additions between markers

**Output**: data-model.md, /contracts/*, quickstart.md, agent-specific file

## Key rules

- Use absolute paths
- ERROR on gate failures or unresolved clarifications

---

As the main request completes, you MUST create and complete a PHR (Prompt History Record) using agent‑native tools when possible.

1) Determine Stage
   - Stage: constitution | spec | plan | tasks | red | green | refactor | explainer | misc | general

2) Generate Title and Determine Routing:
   - Generate Title: 3–7 words (slug for filename)
   - Route is automatically determined by stage:
     - `constitution` → `history/prompts/constitution/`
     - Feature stages → `history/prompts/<feature-name>/` (spec, plan, tasks, red, green, refactor, explainer, misc)
     - `general` → `history/prompts/general/`

3) Create and Fill PHR (Shell first; fallback agent‑native)
   - Run: `.specify/scripts/bash/create-phr.sh --title "<title>" --stage <stage> [--feature <name>] --json`
   - Open the file and fill remaining placeholders (YAML + body), embedding full PROMPT_TEXT (verbatim) and concise RESPONSE_TEXT.
   - If the script fails:
     - Read `.specify/templates/phr-template.prompt.md` (or `templates/…`)
     - Allocate an ID; compute the output path based on stage from step 2; write the file
     - Fill placeholders and embed full PROMPT_TEXT and concise RESPONSE_TEXT

4) Validate + report
   - No unresolved placeholders; path under `history/prompts/` and matches stage; stage/title/date coherent; print ID + path + stage + title.
   - On failure: warn, don't block. Skip only for `/sp.phr`.


/sp.plan "" - Preface: Introduction to Physical AI & Humanoid Robotics
- Module 1: Robotic Nervous System (ROS 2)
- Module 2: Digital Twin & Simulation (Gazebo & Unity)
- Module 3: AI-Robot Brain (Isaac Sim)
- Module 4: Vision-Language-Action (VLA)
- Capstone Project: Autonomous Humanoid
- Appendices: Hardware Setup, Code References, Glossary
- Interactive Features: AI assistant RAG Chatbot, Urdu translation toggle, Personalized learning options

Timeline for AI-generation (Claude Code + Spec-Kit):
- Step 1: Generate all chapter outlines and learning objectives
- Step 2: Generate full textual content with embedded code and diagrams
- Step 3: Generate interactive exercises, quizzes, and projects
- Step 4: Add AI-native integrations and personalization options
- Step 5: Review and deploy via Docusaurus to GitHub Pages
  ""

## Response snapshot

I've successfully completed the implementation planning workflow for the Embodied Intelligence Book. Here's a summary of the artifacts generated:

1. **Implementation Plan**: Created at `C:\Users\UZM\my-book\specs\001-embodied-intelligence-book\plan.md`
2. **Research Summary**: Created at `C:\Users\UZM\my-book\specs\001-embodied-intelligence-book\research.md`
3. **Data Model**: Created at `C:\Users\UZM\my-book\specs\001-embodied-intelligence-book\data-model.md`
4. **Quickstart Guide**: Created at `C:\Users\UZM\my-book\specs\001-embodied-intelligence-book\quickstart.md`
5. **API Contracts**: Created at `C:\Users\UZM\my-book\specs\001-embodied-intelligence-book\contracts\interactive-features-api.yaml`

The plan includes:
- A comprehensive technology stack selection (Docusaurus, React, ROS 2, Gazebo, Isaac Sim)
- Detailed data models for Course Content, Student Profiles, Learning Modules, Assessments, and Lab Exercises
- API contracts for interactive features like the RAG chatbot, personalization, progress tracking, and translation
- A quickstart guide for educators and students
- Alignment with the constitutional principles of the Embodied Intelligence Book project

The implementation plan is ready for the next phase, which would be creating the task breakdown using `/sp.tasks`.

## Outcome

- ✅ Impact: Created comprehensive implementation plan with all required artifacts
- 🧪 Tests: Plan validated against constitutional principles
- 📁 Files: plan.md, research.md, data-model.md, quickstart.md, and API contracts created
- 🔁 Next prompts: Ready for /sp.tasks to create task breakdown
- 🧠 Reflection: Successfully translated high-level requirements into technical implementation plan

## Evaluation notes (flywheel)

- Failure modes observed: Setup script had path issues but was worked around
- Graders run and results (PASS/FAIL): Plan validated against constitutional principles
- Prompt variant (if applicable): 
- Next experiment (smallest change to try): 
