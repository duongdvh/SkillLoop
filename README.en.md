<p align="right"><a href="./README.md"><img src="https://img.shields.io/badge/VN-Ti%E1%BA%BFng%20Vi%E1%BB%87t-138c78?style=for-the-badge" alt="Tiếng Việt"></a> <a href="./README.en.md"><img src="https://img.shields.io/badge/EN-English-355d91?style=for-the-badge" alt="English"></a></p>

# SkillLoop
<p align="center"><strong>Skill learning platform with guided practice, projects and community.</strong></p>

<p align="center">[Website / Release](https://duongdvh.github.io/SkillLoop/) · [GitHub](https://github.com/duongdvh/SkillLoop)</p>

<p align="center"><img src="docs/images/skillloop-preview.jpg" alt="SkillLoop" width="880"></p>

<p align="center"><sub>Existing project image.</sub></p>

| Highlights | Details |
|---|---|
| 01 | Skill pathways |
| 02 | AI Coach |
| 03 | Next.js / Supabase |

---


Skill learning platform with guided practice, projects and community.

## Features

- Skill pathways
- AI Coach
- Next.js / Supabase

## Getting started

```bash
npm install
npm run dev
```

See [the detailed documentation](README.md) for complete setup, safety and configuration notes.


---

## Detailed English guide

## For learners

The static website above is a project preview. To use the complete app, open a deployment maintained by the project owner or install it with the instructions below.

In the full app, learners can:

- Create an account and sign in after the owner configures Supabase.
- Set learning goals, add small tasks, and track progress.
- Search and filter skill paths, then save a path as a goal.
- Ask the AI Coach for a plan. Sample mode works without an OpenAI key.
- Share projects with the community, like posts, and join or leave study groups.

## Install the full app locally

### Requirements

- Windows, macOS, or Linux.
- Node.js **20.9 or newer** (the current LTS release is recommended) and npm.
- Git, or download the repository ZIP from GitHub.
- Supabase and an OpenAI API key are only needed for accounts, shared online data, and live AI.

Check Node.js and npm in PowerShell or Terminal:

~~~bash
node -v
npm -v
~~~

If Node.js is not installed, download the LTS release from [nodejs.org](https://nodejs.org/), install it, and open a new terminal.

### Step 1: Get the source

Open PowerShell or Terminal in the folder where you want the project, then run:

~~~bash
git clone https://github.com/duongdvh/SkillLoop.git
cd SkillLoop
~~~

Without Git, open the repository, choose **Code → Download ZIP**, extract it, and open a terminal in the extracted SkillLoop folder.

### Step 2: Install dependencies and start preview mode

~~~bash
npm install
npm run dev
~~~

Open [http://localhost:3000](http://localhost:3000). Without Supabase environment variables, the app uses sample data; accounts and changes are not saved to a server. Stop the server with Ctrl+C in the terminal.

### Step 3: Enable accounts and shared data (optional)

1. Create a project at [Supabase](https://supabase.com/).
2. In the project's API settings, copy the **Project URL** and **Publishable key**. Do not use the service-role key in the browser.
3. Create .env.local in the SkillLoop repository root. Copy the variable names from .env.example and fill in your values:

~~~dotenv
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=YOUR_PUBLISHABLE_KEY
~~~

4. In Supabase, open **SQL Editor**, create a query, paste the contents of [the schema migration](supabase/migrations/202612270001_initial_schema.sql), and run it. The migration creates the tables, sample data, a signup profile trigger, and Row Level Security policies.
5. Open **Authentication → URL Configuration**. Set **Site URL** to http://localhost:3000 and add http://localhost:3000/auth/callback to **Redirect URLs**.
6. Restart the app with npm run dev, open /login, create an account, and verify your email if Supabase requires it.

After changing .env.local, stop and restart the dev server so it loads the new values. Never put a service-role key in a NEXT_PUBLIC_* variable, in the browser, or in Git. Use only the publishable key in the client and keep the migration's RLS protections enabled.

### Step 4: Enable live AI Coach (optional)

Add your API key to .env.local:

~~~dotenv
OPENAI_API_KEY=YOUR_OPENAI_API_KEY
# Optional; the app uses a default model when omitted
OPENAI_MODEL=gpt-6.2-sol
~~~

Restart the server. Keep OPENAI_API_KEY server-side: do not add the NEXT_PUBLIC_ prefix or commit the key. Live AI also requires Supabase and sign-in; the current limit is 20 requests per account per day. Without the key, AI Coach returns a sample plan.

### Step 5: Build and run production mode locally (optional)

~~~bash
npm run build
npm run start
~~~

Then open http://localhost:3000.

## Deploy the complete app online

GitHub Pages serves static content only. It cannot run SkillLoop API routes, authentication, the database, or server-side AI. To enable these features, deploy this repository to a platform with a Next.js/server runtime (for example, Vercel), configure Supabase and OpenAI environment variables in that platform, and add the production domain plus /auth/callback to Supabase **Authentication → URL Configuration**.

## Privacy and limitations

- The sample preview does not persist data; do not enter sensitive information.
- In online mode, Supabase handles authentication and RLS protects data under the migration policies.
- Community projects and profile names shown with projects are visible to signed-in users.
- AI Coach receives the learning goal and weekly time you submit; do not include secrets or unnecessary personal data.
- Paths and plans are learning suggestions, not professional credentials.


## Naming and commit conventions

These notes describe the current structure and suggest a consistent approach for new changes; existing file names and history are not automatically renamed or rewritten.

### Naming

- Preserve Next.js convention files such as `page.tsx`, `route.ts`, `layout.tsx`, and dynamic `[id]` segments. Use `PascalCase` for React components, `camelCase` for TypeScript variables/functions, and existing kebab-case file style; do not rename applied migrations.
- Prefer descriptive names for new files and folders; use lowercase kebab-case where appropriate, without overriding framework conventions or existing Python/module names. Paths are case-sensitive; update references if a rename is necessary.
- New branch names may describe their purpose, e.g. `feat/short-description` or `fix/short-description`; keep the existing default branch.

### Commits

Some existing commits use Conventional Commits prefixes. For new work, prefer `type: short description`, e.g. `feat: add image preview`, `fix: handle empty state`, `docs: clarify setup`. Do not rewrite existing history.

- Keep each commit focused; inspect `git status`, `git diff`, and `git diff --cached`, then run the checks relevant to the change.
- Never commit secrets, real `.env` files, private data, or unnecessary generated files. Check third-party licenses and retain required notices and attribution.
- Add a `Co-authored-by: Name <email>` trailer only for a real consenting co-author; do not rewrite shared history. On GitHub use **Commit changes…**, or stage specific files and use `git commit -m "Describe the change"`.
