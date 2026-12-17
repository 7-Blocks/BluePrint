<p align="center">
  <img width="4000" height="2250" alt="blueprint" src="https://github.com/user-attachments/assets/eb779ab5-f9f0-45a1-b779-cbf06ec0c0a7" />
</p>

<p align="center" style="margin-top: 30px;">
  <!-- Website -->
  <a href="https://www.7block.in/">
    <img src="https://img.shields.io/badge/Website-7Blocks-8828CB?style=flat&logo=googlechrome&logoColor=white&labelColor=8828CB" alt="Website"/>
  </a>
  &nbsp;&nbsp;
  <!-- LinkedIn -->
  <a href="https://www.linkedin.com/company/7blocks">
    <img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=flat&logo=linkedin&logoColor=white" alt="LinkedIn Badge"/>
  </a>
  &nbsp;&nbsp;
  <!-- X -->
  <a href="https://x.com/_7_Blocks">
    <img src="https://img.shields.io/badge/X-000000?style=flat&logo=x&logoColor=white&labelColor=000000" alt="X"/>
  </a>
  &nbsp;&nbsp;
  <!-- YouTube -->
  <a href="https://www.youtube.com/@7-Blocks">
    <img src="https://img.shields.io/badge/YouTube-FF0000?style=flat&logo=youtube&logoColor=white&labelColor=FF0000" alt="YouTube"/>
  </a>
  &nbsp;&nbsp;
  <!-- Instagram -->
  <a href="https://www.instagram.com/7Block.in">
    <img src="https://img.shields.io/badge/Instagram-E4405F?style=flat&logo=instagram&logoColor=white&labelColor=E4405F" alt="Instagram"/>
  </a>
  &nbsp;&nbsp;
  <!-- Email -->
  <a href="mailto:info@7block.in">
    <img src="https://img.shields.io/badge/Email-EA4335?style=flat&logo=gmail&logoColor=white&labelColor=EA4335" alt="Email"/>
  </a>
</p>

<p align="center">
  <a href="https://blueprint.7block.in/">
    <img src="https://img.shields.io/badge/LIVE-blueprint.7block.in-16A34A?style=flat-square&logo=googlechrome&logoColor=white" alt="Live"/>
  </a>
  &nbsp;
  <a href="#-contributing">
    <img src="https://img.shields.io/badge/CONTRIBUTIONS-WELCOME-16A34A?style=flat-square&logo=github&logoColor=white" alt="Contributions Welcome"/>
  </a>
</p>



# Blueprint

Blueprint is an AI-powered project scoping platform designed to simplify the process of transforming ideas into actionable software project plans.

Planning a software project often involves scattered requirements, unclear communication, missing documentation, and frequent changes in project scope.

Blueprint brings these elements together in one workspace.

Users can describe their ideas, organize requirements with AI assistance, visualize application pages, connect workflows, collaborate with stakeholders, and review project scope before development begins.

**Our goal is simple: Make project planning easier, clearer, and more collaborative.**

## ✨ Key Features

| Feature | Description |
|---|---|
| 🧠 AI Requirement Extraction | Transform natural-language ideas into structured project requirements. |
| 🗺️ Visual Project Mapping | Understand application structure through visual page maps. |
| 🔗 Connected Workflows | Visualize relationships between pages, features, and workflows. |
| 📝 Requirement Management | Organize and refine project specifications. |
| 👥 Collaboration | Support project sharing, contextual comments, and feedback. |
| 🕒 Version History | Track project changes and compare different versions. |
| ✅ Scope Approval | Help clients and developers review and confirm project requirements. |

## 🔄 How It Works

```mermaid
flowchart TD
    A["💡 Describe Your Idea"] --> B["🧠 AI Requirement Extraction"]
    B --> C["📋 Structured Requirements"]
    C --> D["🗺️ Visual Project Mapping"]
    D --> E["🔗 Connect Workflows"]
    E --> F["👥 Collaborate & Review"]
    F --> G["✅ Approve Project Scope"]

    style A fill:#EEF2FF,stroke:#6366F1,color:#312E81
    style B fill:#F3E8FF,stroke:#9333EA,color:#581C87
    style C fill:#DBEAFE,stroke:#3B82F6,color:#1E3A8A
    style D fill:#E0E7FF,stroke:#6366F1,color:#312E81
    style E fill:#CCFBF1,stroke:#14B8A6,color:#134E4A
    style F fill:#FCE7F3,stroke:#EC4899,color:#831843
    style G fill:#DCFCE7,stroke:#22C55E,color:#14532D
```

## 🛠️ Technology Stack

Blueprint uses a modern web application architecture with AI-assisted capabilities.

The exact technology versions and dependencies should be referenced from the repository's package manifests.

| Layer | Purpose |
|---|---|
| Frontend | User interface and interactive experiences |
| Backend | Application logic and API services |
| Database | Project and user data management |
| AI Integration | Requirement extraction and intelligent processing |
| Authentication | User identity and access management |
| Deployment | Application hosting and delivery |

## 🚀 Getting Started

Want to contribute to Blueprint? Follow these steps to set up your development environment.

### Prerequisites

- Git
- Node.js (version specified by the repository)
- npm, pnpm, or the package manager used by the repository
- A code editor such as VS Code

### 1. Fork the Repository

Fork the Blueprint repository on GitHub.

### 2. Clone Your Fork

```bash
git clone <your-fork-url>
cd <repository-directory>
```

### 3. Add Upstream Remote

```bash
git remote add upstream <original-repository-url>
```

### 4. Install Dependencies

Use the package manager corresponding to the repository's lockfile.

```bash
npm install
```

### 5. Configure Environment Variables

Create your local environment file using the provided example:

```bash
cp .env.example .env.local
```

Configure the required credentials and services. Never commit secrets or API keys.

### 6. Start Development Server

Check the available scripts in `package.json`. For an npm-based development script:

```bash
npm run dev
```

Open the local development URL displayed in your terminal.

> **Note:** Follow the actual repository configuration and documentation for environment variables, database setup, and additional services.

---

## 📂 Project Structure

The following is a conceptual guide. Refer to the actual repository directories when navigating the codebase.

| Directory / File | Responsibility |
|---|---|
| `app/` or `src/app/` | Application pages and routing |
| `components/` | Reusable UI components |
| `lib/` | Shared utilities and configurations |
| `services/` | API integration and application services |
| `hooks/` | Reusable React hooks |
| `types/` | TypeScript types and interfaces |
| `public/` | Static assets and images |
| `package.json` | Dependencies and development scripts |
| `.env.example` | Environment configuration template |

## 🤝 Contributing

We welcome developers, designers, testers, and open-source enthusiasts to contribute to Blueprint.

Whether you're fixing a bug, improving the UI, building a new feature, or improving documentation, your contributions help make Blueprint better.

### Contribution Areas

| Area | Opportunities |
|---|---|
| Frontend Development | React components, pages, and interactions |
| UI/UX Design | Responsive layouts and accessibility |
| AI Integration | Requirement extraction and AI experiences |
| Visualization | Interactive project maps and workflows |
| Collaboration | Comments, sharing, and review interfaces |
| Performance | Rendering and loading optimizations |
| Testing | Bug fixes and automated testing |
| Documentation | Developer guides and documentation |

### Contribution Workflow

**1.** Find an existing issue or discuss a new idea.

**2.** Fork the repository.

**3.** Create a new branch.

```bash
git checkout -b feature/your-feature-name
```

**4.** Make your changes and test them.

**5.** Commit your changes.

```bash
git add .
git commit -m "feat: describe your changes"
```

**6.** Push your branch.

```bash
git push origin feature/your-feature-name
```

**7.** Open a Pull Request against the appropriate upstream branch.

### Branch Naming Convention

| Type | Example |
|---|---|
| Feature | `feature/project-onboarding` |
| Bug Fix | `fix/signup-validation` |
| Enhancement | `enhancement/project-editor` |
| Documentation | `docs/update-readme` |
| Refactoring | `refactor/reusable-components` |

### Pull Request Guidelines

- Keep changes focused and relevant.
- Follow existing coding conventions.
- Avoid unnecessary dependencies.
- Test your implementation.
- Include screenshots for UI changes.
- Link the related GitHub issue.
- Clearly explain what you changed and why.

Please check the repository's `CONTRIBUTING.md` and `CODE_OF_CONDUCT.md` if available.

## 🐛 Found a Bug?

Help us improve Blueprint by reporting reproducible issues.

When creating a bug report, include:

- A clear issue description.
- Steps to reproduce.
- Expected behaviour.
- Actual behaviour.
- Browser and environment details.
- Screenshots or error logs, if applicable.

Before opening an issue, check whether someone has already reported it.

## 💡 Have a Feature Idea?

We appreciate ideas that improve the Blueprint experience.

When proposing a feature, explain:

- What problem it solves.
- Why the feature is useful.
- How you imagine it working.
- Any relevant design or implementation references.

## 🗺️ Roadmap

Some areas we're interested in improving:

- [ ] Better first-time user onboarding.
- [ ] Improved project creation experience.
- [ ] Enhanced AI-generated requirement review.
- [ ] More powerful visual project editor.
- [ ] Editable page and feature properties.
- [ ] Interactive workflow connections.
- [ ] Improved client-facing project previews.
- [ ] Advanced version comparison.
- [ ] Better scope review and approval experiences.
- [ ] Accessibility and performance improvements.

*Roadmap items represent development directions and are subject to change.*

## 🔐 Security

We take security seriously.

If you discover a security vulnerability, please report it privately to the project maintainers rather than publishing exploitable details in a public GitHub issue.

Never commit credentials, API keys, tokens, or sensitive configuration files.

## 📜 License

Please refer to the repository's `LICENSE` file for licensing information and applicable usage terms.

---

## 🏢 Built by 7Blocks

<div align="center">

### 7Blocks
**We Make Software That Solves Pain Points.**

🌐 [Website](https://7block.in/) · 💻 [GitHub](https://github.com/7-Blocks) · 🚀 [Blueprint](https://blueprint.7block.in/)

## Backend and collaboration setup

The application uses Supabase Auth for identity, PostgreSQL through Prisma for durable project data, and a separate Hocuspocus process for Yjs WebSocket sessions. Copy `.env.example` to `.env.local`, configure a Supabase project and PostgreSQL connection, then apply the schema with `npx prisma migrate deploy` and generate the client with `npx prisma generate`. Supabase email confirmation and Google OAuth providers must be enabled in the Supabase dashboard if those flows are used.

For Google OAuth, add this Supabase callback to the Google Cloud OAuth client's **Authorized redirect URIs** and enter the Google client ID and secret under Supabase **Authentication → Providers → Google**:

`https://fpktpvljmzwohpdgjlxz.supabase.co/auth/v1/callback`

Set Supabase **Authentication → URL Configuration → Site URL** to the production app origin. Add `http://localhost:3000/**` and `https://your-production-domain/**` to **Redirect URLs**. The app's email-confirmation and Google flows return to `/api/auth/callback`, password recovery returns to `/reset-password`, and the Google callback carries a validated `next` query parameter. Add a constrained Vercel preview pattern only if preview deployments need sign-in. The Google redirect URI above and the app callback URL serve different steps in the OAuth flow.

Run the web application with `npm run dev`. The standalone collaboration image and Render service definition are in `collab-server/Dockerfile` and `render.yaml`; create a Render Blueprint from the repository and enter the prompted PostgreSQL, Supabase, and allowed-origin values. Render's deployed hostname is the WebSocket host, using `wss://`. Set `NEXT_PUBLIC_COLLAB_URL` to that address in the Vercel environment and redeploy the web app. For local collaboration, run the service from `collab-server` with `npm install` followed by `npm run dev`, using `collab-server/.env`. Keep the Supabase service role key only in server-side environments.

Prisma does not read Next.js `.env.local` automatically. After filling `.env.local`, use `npm run db:deploy` to load it and apply migrations; use `npm run db:generate` to regenerate the client.

Yjs documents are stored in PostgreSQL, with IndexedDB used as an offline client cache. Hocuspocus rejects unauthenticated users and applies read-only connections to viewer and client roles. Invitation delivery uses Resend when `RESEND_API_KEY` and `EMAIL_FROM` are configured on the Next.js server; otherwise the invite link is returned for manual sharing. Verify the sender domain with Resend before enabling delivery. Configure the database and Supabase credentials before treating backend features as deployed.
