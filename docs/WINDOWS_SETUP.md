# VINTA — Windows development setup

This guide is for developing VINTA on a Windows 10/11 laptop using PowerShell.

## 1. Install prerequisites

Install these tools:

- Node.js 22 LTS: https://nodejs.org/
- Git for Windows: https://git-scm.com/download/win
- Visual Studio Code: https://code.visualstudio.com/

During Git installation, the default options are fine for this project.

Open a new PowerShell window and verify:

```powershell
node --version
npm --version
git --version
```

Node should report version 22.x or newer.

## 2. Clone the repository

```powershell
git clone https://github.com/masterboy141/VINTA.git
cd VINTA
code .
```

If `code .` is not recognised, open VS Code and choose File → Open Folder → VINTA.

## 3. Install dependencies and start the site

In the VS Code terminal (PowerShell):

```powershell
npm install
Copy-Item .env.example .env.local
npm run dev
```

Open http://localhost:3000 in your browser.

## 4. Environment variables

The local `.env.local` file is ignored by Git. Never paste real credentials into source files, screenshots, public issues, or chat messages.

Phase 2 will use a Supabase project. Its project URL and public anon/publishable key can be configured locally. Never expose the Supabase service-role key in browser code.

## 5. Current limitations

The chat route is still a local UI preview. It does not send messages to another device. Login and registration screens are intentionally disabled until the authentication backend and account recovery design are ready. Do not enter real passwords or private messages into this preview.

## 6. Helpful workflow

After editing files:

```powershell
git status
git add .
git commit -m "describe your change"
git push
```

Use a private repository before storing operational configuration, and keep all secrets out of Git regardless of visibility.
