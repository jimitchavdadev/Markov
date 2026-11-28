# Git Branching & Merge Protocol

Markov follows a disciplined branch strategy to maintain rock-solid stability and zero-regression deployments.

## 1. Branch Roles & Protections
- **`main`**: Production-ready code.
  - **STRICTLY PROTECTED**: Never commit directly to `main`.
  - **NEVER merge or push to `main` without explicit user permission.**
- **`staging`**: Active integration and testing branch.
  - All completed feature and bugfix branches are merged into `staging`.
- **`feat/<name>`**: Feature branches branched from `staging`.
- **`fix/<name>`**: Dedicated bugfix branches branched from `staging`.

## 2. Feature & Bugfix Workflow
1. **Branch Creation**:
   ```bash
   git checkout staging
   git pull origin staging
   git checkout -b feat/your-feature-name  # or fix/your-bug-name
   ```
2. **Atomic Commits**:
   - Write clear, conventional commit messages (`feat: ...`, `fix: ...`, `refactor: ...`).
   - Every file must adhere to the 200 LOC ceiling.
3. **Pre-Merge Validation**:
   - Before attempting to merge into `staging`, execute:
     ```bash
     ./scripts/verify.sh
     ```
   - Must exit with status code 0. Zero warnings, zero errors.
4. **Merge into Staging**:
   ```bash
   git checkout staging
   git merge --no-ff feat/your-feature-name
   ```
5. **Post-Merge Validation**:
   - Re-run `./scripts/verify.sh` immediately after merging into `staging`.
   - If any failure occurs, revert or fix immediately in a `fix/` branch.
6. **Main Branch Promotion**:
   - ONLY when explicitly instructed by the user, create a PR or merge `staging` into `main`.
