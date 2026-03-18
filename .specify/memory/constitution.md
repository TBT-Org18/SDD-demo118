# Contact App Constitution

## Core Principles

### I. Simple UX-First Design
Every feature must prioritize user experience simplicity above all else. User interfaces MUST be intuitive with minimal cognitive load. Navigation MUST be self-explanatory; if users require documentation to understand core flows, the design is too complex. Forms MUST be minimal—fewer fields, clearer labels, inline validation. Mobile-first approach enforced to ensure simplicity scales across all devices.

### II. Clean Code Standards
Code MUST be readable, maintainable, and self-documenting. Complexity requires explicit justification in comments or design documentation. Follow established coding conventions for the chosen language/framework. Name variables, functions, and classes declaratively. Avoid nested logic deeper than 3 levels; extract to separate functions when exceeded. Unnecessary abstractions prohibited—start simple, refactor only when patterns emerge.

### III. Responsive & Accessible UI
Every component MUST render correctly on mobile (320px+), tablet, and desktop viewports using responsive CSS breakpoints. Semantic HTML required; screen reader compatibility enforced for all interactive elements. Color contrast ratios MUST meet WCAG AA standards (4.5:1 for text). No image-only navigation; text alternatives required for all visual content.

### IV. Minimal Dependencies
External library additions require documented justification. Prefer native browser/framework APIs when functional equivalent exists. Each dependency addition MUST lower total codebase complexity or significantly improve maintainability. No dependency just for "convenience"—build core functionality in-house if minimal. Regularly audit and remove unused dependencies.

### V. No Automated Testing
Unit tests, integration tests, and end-to-end tests are explicitly NOT required. Confidence in quality is achieved through code review, manual testing, and clear documentation. Focus QA effort on user-facing feature validation and edge case manual verification.

## Development Constraints

**Technology Stack:**
- Frontend framework chosen for simplicity and minimal dependencies (e.g., vanilla JavaScript, lightweight framework)
- No build toolchain unless absolutely necessary; prefer static deployments
- Version code to match feature releases; use semantic versioning (MAJOR.MINOR.PATCH)

**Code Organization:**
- Feature-based folder structure for clarity
- Single-responsibility functions/components
- No unused code; remove dead branches before merge
- Comment non-obvious logic; code is not "self-documenting" for business logic

**Performance & Usability:**
- Initial page load MUST complete in <3 seconds on 4G networks
- Components MUST remain responsive (no janky animations or sluggish interactions)
- Accessibility checks required before feature completion

## Governance

This constitution supersedes all development guidelines and is non-negotiable. Every feature, code change, and design decision MUST align with the core principles. Violations discovered post-merge MUST be refactored immediately.

**Amendment Process:** Propose changes with rationale and impact assessment. Review and ratify as a team before implementation.

**Compliance Verification:** Code reviews MUST include explicit checks against these principles. Complexity tradeoffs MUST be documented and approved.

**Version**: 1.0.0 | **Ratified**: 2026-03-18 | **Last Amended**: 2026-03-18
