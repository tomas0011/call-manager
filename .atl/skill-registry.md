# Skill Registry - CallManager

## Project Info
- **Project**: CallManager
- **Stack**: TypeScript (Next.js 14 + Express.js + MongoDB)
- **Initialized**: 2025-05-07

## Available Skills

### SDD (Spec-Driven Development)
| Skill | Trigger | Description |
|-------|---------|-------------|
| sdd-init | "sdd init", "iniciar sdd" | Initialize SDD context |
| sdd-explore | /sdd-explore | Explore and investigate ideas |
| sdd-propose | /sdd-propose | Create change proposal |
| sdd-spec | /sdd-spec | Write specifications |
| sdd-design | /sdd-design | Create technical design |
| sdd-tasks | /sdd-tasks | Break into implementation tasks |
| sdd-apply | /sdd-apply | Implement tasks |
| sdd-verify | /sdd-verify | Validate implementation |
| sdd-archive | /sdd-archive | Archive completed change |

### Project Skills
| Skill | Trigger | Description |
|-------|---------|-------------|
| go-testing | Go tests | Go testing patterns (N/A for this project) |

## Project Standards

### TypeScript
- Strict mode enabled
- No implicit `any` (eslint rule: @typescript-eslint/no-explicit-any)
- Explicit function return types (warning)

### Backend (Express.js)
- Clean Architecture: modules/ with controllers/services/repositories/dtos/schemas
- Zod for validation
- Winston for logging
- Swagger for API documentation

### Frontend (Next.js 14)
- Feature-based: app/ with domain folders
- TailwindCSS + Radix UI
- React Hook Form + Zod
- TanStack Query for state

### Quality Tools
- ESLint: configured (frontend + backend)
- Prettier: configured (backend)
- TypeScript: strict mode

## Notes
- No test runner configured (vitest/jest not installed)
- Strict TDD Mode: disabled (no testing infrastructure)