<div align="right">
  <a href="README.md"><img src="https://img.shields.io/badge/Tiếng_Việt-red" alt="Tiếng Việt"></a>
  <a href="README.en.md"><img src="https://img.shields.io/badge/English-blue" alt="English"></a>
</div>

# SkillLoop

Skill-learning platform with pathways, projects and community.


## Demo

<p align="center"><img src="docs/images/skillloop-preview.jpg" width="880" alt="SkillLoop"></p>

Existing preview; Pages is only a sample.

[Open demo / view releases](https://duongdvh.github.io/SkillLoop/)

## Table of contents

- [Introduction](#introduction)
- [Features](#features)
- [Technology](#technology)
- [System requirements and installation](#system-requirements-and-installation)
- [Usage](#usage)
- [Configuration](#configuration)
- [Directory structure](#directory-structure)
- [Testing](#testing)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [FAQ](#faq)
- [License and contact](#license-and-contact)

## Introduction

For learners who want to break goals into practical tasks and track progress.

## Features

- Skill pathways, goals and tasks.
- Sample AI Coach or live OpenAI when configured.
- Supabase sign-in, project sharing/likes and groups.

## Technology

Next.js 16, React 19, TypeScript, Tailwind CSS, Supabase.

## System requirements and installation

Windows/macOS/Linux, Node.js 20.9+, npm and Git. Run:

```bash
git clone https://github.com/duongdvh/SkillLoop.git
cd SkillLoop
npm install
npm run dev
```

Open http://localhost:3000/. Sample mode needs no keys.

## Usage

Choose a path, create goals/tasks, try AI Coach, share projects or join groups when signed in. `npm run build` then `npm run start` for local production.

## Configuration

Copy `.env.example` to `.env.local`; set `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`. Run the [migration](supabase/migrations/202612270001_initial_schema.sql) in Supabase SQL Editor, configure Site URL and `/auth/callback` redirect. `OPENAI_API_KEY` and `OPENAI_MODEL` are server-side; never expose keys. Pages is demo only; deploy full app to a Next.js host with matching auth URL.

## Directory structure

- `src/app/`
- `src/components/`
- `src/lib/`
- `supabase/migrations/`
- `demo/`
- `docs/`
- `package.json`
- `.env.example`

## Testing

```sh
npm run lint && npm run build
```

## Roadmap

[CẦN BỔ SUNG] — official roadmap not confirmed.

## Contributing

Dedicated `CONTRIBUTING.md`: [CẦN BỔ SUNG]. Open an issue or PR, keep the scope focused, verify changes and do not commit tokens or private data.

## FAQ

**Does demo persist accounts?** No. Shared data requires Supabase and RLS; live AI requires sign-in and a key. Do not enter sensitive data in demo.

## License and contact

See the terms and scope in the [existing LICENSE](LICENSE). This documentation does not modify licensing or asset rights.

Repository owner / contact: [@duongdvh](https://github.com/duongdvh). Report issues via [Issues](https://github.com/duongdvh/SkillLoop/issues).

**Detailed documentation before standardization:** [README.en.md](https://github.com/duongdvh/SkillLoop/blob/552efb9cbdae1cf7398c8c880c70534f5f2575e3/README.en.md). Retained for advanced instructions and prior conventions; recheck against current source.
