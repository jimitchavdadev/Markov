---
name: git-workflow-manager
description: >-
  Manages branching, bug fixing, staging integration, and main branch protection.
  Use whenever creating a feature branch, fixing a bug, or performing a merge.
---

# Git Workflow Manager Skill

Enforces Markov's branching model, zero-regression merges, and protected `main` branch policy.

## Rules & Protocol

### 1. The Protected Main Branch
- `main` is strictly protected.
- **NEVER merge or push to `main` without explicit user permission.**
- If a task is complete, notify the user and ask for authorization before touching `main`.

### 2. Working with Features and Bugs
- Never work directly on `staging` or `main`.
- For new capabilities: create `feat/<name>`.
- For every bug: create an isolated branch `fix/<bug-name>`.

### 3. Step-by-Step Merge Procedure
1. **Pre-Merge Check**:
   On your feature/bug branch, run:
   ```bash
   ./scripts/verify.sh
   ```
   Must pass with 0 warnings and 0 errors.

2. **Merge into Staging**:
   ```bash
   git checkout staging
   git pull origin staging 2>/dev/null || true
   git merge --no-ff <branch-name>
   ```

3. **Post-Merge Check**:
   Immediately run `./scripts/verify.sh` on `staging`.
   If any warning or error appears, resolve it immediately.
