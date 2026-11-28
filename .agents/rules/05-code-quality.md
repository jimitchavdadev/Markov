# Code Quality & Modularity Standards

Markov enforces strict software engineering standards across all languages and packages.

## 1. Max 200 Lines of Code per File
- **Hard Ceiling**: No single file in the repository may exceed 200 lines of code.
- **Early Refactoring**: When any file reaches ~180 lines, proactively decompose it into cohesive submodules, helper functions, or distinct types.
- **Enforcement**: Validated via `python3 scripts/check_loc.py` on every commit and verification step.

## 2. Modularity & Clean Abstractions
- **Single Responsibility**: Each module, function, and file should have one clear, well-defined purpose.
- **Decoupled Architecture**:
  - Keep domain logic independent of transport protocols (HTTP, gRPC, CLI).
  - Business services in Rust should not directly bind to HTTP requests; handlers convert requests into domain commands.
  - Frontend components should separate presentation logic from data fetching.

## 3. Zero Tolerance for Dead Code & Warnings
- Zero compiler warnings in Rust (`-D warnings`).
- Zero ESLint/TypeScript warnings or unused imports in Next.js.
- No debug statements (`console.log`, `dbg!`, `println!`) in committed code. Use structured tracing instead.

## 4. Verification Command
Always run the central verification script:
```bash
./scripts/verify.sh
```
