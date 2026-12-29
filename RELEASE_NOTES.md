# Note de release — Gzeu/contentforge-ai

Bump sugerat din mesajele de commit: **minor** (major = schimbări incompatibile, minor = funcționalități noi, patch = corecții).
Tag sugerat: verifică local cu `git tag --sort=-v:refname | head -5` și alege următoarea versiune; dacă e primul release, începe cu v1.0.0.

## ✨ Funcționalități noi
- random placeholders for nisa/subiect, remove hardcoded defaults, add shuffle button
- inject platform/tone/length into prompt - full dynamic generation
- update main.py - add platform/tone/length params to request
- update route.ts - pass platform/tone/length, add maxDuration=60
- add platform/tone/length dropdowns, history, regenerate button

## 🐛 Corecții
- make prompt 100% general - remove hardcoded EGLD/MultiversX references
- add pydantic-core explicitly + use flexible versions
- downgrade to pydantic v1 + fastapi 0.95.2 (no Rust needed)
- pin requirements.txt to stable versions (fix pydantic-core build error)
- move tailwindcss/postcss/autoprefixer to dependencies
- use moduleResolution node for Next.js compatibility
- fix syntax error in route.ts (commit message was in code)
- import globals.css in layout.tsx
- add globals.css with Tailwind directives

## 📚 Documentație
- upgrade README with professional template + full docs

