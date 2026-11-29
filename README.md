# Texas Mental Health Law Navigator

Professional legal knowledge, procedure navigation, and practice resources for attorneys, courts, and mental health professionals navigating Texas mental health law.

**Tagline:** *Where criminal law meets mental health, every pathway is mapped.*

---

## What this is

TMHL Navigator is a legal reference and procedure navigation tool — not case management software. It has no patient database, no client records, no billing, and no automated filing. It provides:

- Procedure navigation for civil commitment, emergency detention, criminal mental health, diversion, and more
- Dallas County and Harris County deep profiles
- Statewide Texas directory covering all 254 counties
- 56 attorney-drafting templates (representation letters, motions, records requests, checklists)
- Statute reference with citations, source links, and review status
- Attorney access workflows for six entry-scenario types

## Stack

- React 18 + TypeScript
- Vite
- Microsoft Fluent UI React v9 (`@fluentui/react-components`)
- Convex (backend/data layer)
- React Router v6
- Vitest + Testing Library

## Quick start

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Test

```bash
npm test
npm run test:coverage
```

## Type check

```bash
npm run typecheck
```

## Project structure

```
src/
  types/          # All TypeScript interfaces — Procedure, Template, Contact, etc.
  theme/          # Fluent 2 brand theme + TMHL color tokens
  components/
    layout/       # AppShell, AppHeader, Sidebar
    procedure/    # Workflow steps, SOP view, decision trees
    documents/    # Template viewer, form editor, export
    directory/    # Contact cards, county profiles
    shared/       # ReviewStatusBadge, SourceCitation, etc.
  pages/
    dallas/       # Dallas County deep profile
    harris/       # Harris County deep profile
    statewide/    # Statewide Texas + 254 counties
    attorney/     # Attorney access center (6 scenarios)
    criminal/     # Criminal mental health procedures
  data/
    procedures/   # 60 procedure records
    statutes/     # Statute references
    contacts/     # Directory entries
    templates/    # 56 form/template records
    counties/     # 254 county data
  hooks/          # useThemeMode, useSearch, useBookmarks
  utils/          # formatters, validators
convex/           # Convex schema and functions
docs/             # Architecture, deploy, content update guide
tests/            # Unit and integration tests
```

## Legal disclaimer

Content is provided for professional reference only. It is **not** legal advice. All content must be verified against current official sources. Content marked **draft** or **pending review** has not been verified by a licensed Texas attorney and must not be relied upon for legal decisions. This tool does not store, transmit, or process protected health information (PHI). Professionals must store exported documents in their own secure environments.

## License

Proprietary — owner retains all rights. See LICENSE file.
