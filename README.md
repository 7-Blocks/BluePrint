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

**Blueprint is an open-source project scoping platform that turns a rough idea into a visual project plan of pages, features, user roles and workflows, which your team and clients can review before development begins.**

Software projects often start with requirements scattered across chats, emails and documents, which leads to unclear expectations and scope creep. Blueprint brings them into one workspace. Describe your idea, get a starting structure, refine it on an interactive canvas with your collaborators, and agree on the scope.

Find out more at [https://blueprint.7block.in/](https://blueprint.7block.in/).

## Features

### Planning

* Guided project creation from a plain-English idea
* Starting structure of pages, features, roles and workflows (currently template and keyword based; LLM-powered extraction is planned)
* Interactive visual canvas to add, connect and organize blocks

### Collaboration

* Real-time editing with live cursors and presence
* Email invitations with role-based access
* Comments, review and scope approval
* Version history

> **Project status:** Blueprint is in active development. Project storage and live editing use the database, while the review, approval, version and share pages still use browser storage. Moving them to the backend is a great area to contribute.

## Demonstration

<p align="center">
  <a href="https://blueprint.7block.in/share/share-eduflow-demo">
    <img src="public/screen.png" alt="Blueprint visual project editor" width="100%">
  </a>
</p>

## Technology Stack

| Component          | Technology                |
| ------------------ | ------------------------- |
| Framework          | Next.js 16, React 19      |
| Language           | TypeScript                |
| Canvas             | React Flow                |
| State Management   | Zustand                   |
| Styling            | Tailwind CSS 4            |
| Animation          | Motion, GSAP              |
| Database           | PostgreSQL with Prisma    |
| Authentication     | Supabase Auth             |
| Real-time Sync     | Yjs, Hocuspocus           |
| Email              | Resend                    |
| Testing            | Vitest                    |
| Deployment         | Render (collab server)    |

## High Level Architecture

```mermaid
flowchart LR
    U["Browser"] -->|pages and API| N["Next.js app"]
    U <-->|WebSocket| H["Hocuspocus server"]
    N --> S["Supabase Auth"]
    H --> S
    N --> P[("PostgreSQL")]
    H --> P
    N --> R["Resend"]
```

## Development

### Setup

**Prerequisites:** Git, Node.js 22.12 or newer, npm and a [Supabase](https://supabase.com/) project (or your own PostgreSQL database plus Supabase Auth).

1. Fork the repository, then clone your fork:

   ```bash
   git clone https://github.com/<your-username>/BluePrint.git
   cd BluePrint
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create your environment file and fill in the values:

   ```bash
   cp .env.example .env.local
   ```

4. Set up the database:

   ```bash
   npm run db:generate
   npm run db:deploy
   ```

5. In Supabase, add `http://localhost:3000/api/auth/callback` to the allowed redirect URLs.

6. Start the app:

   ```bash
   npm run dev
   ```

7. In a second terminal, start the collaboration server (needed to save canvas edits):

   ```bash
   npx dotenv -e .env.local -- node collab-server/server.js
   ```

8. Open <http://localhost:3000>.

### Project Structure

| Path             | Responsibility                      |
| ---------------- | ----------------------------------- |
| `app/`           | Pages and API routes                |
| `components/`    | UI, landing and editor components   |
| `lib/`           | Auth, database, collaboration, email |
| `store/`         | Zustand store                       |
| `prisma/`        | Database schema and migrations      |
| `collab-server/` | Real-time collaboration server      |
| `tests/`         | Unit tests                          |

### Working with AI Coding Agents

Start with [`AGENTS.md`](AGENTS.md). This project uses a newer Next.js version, so agents should read its bundled docs before writing code. You remain the author of everything you submit, so read your diff before opening a PR.

### Testing

Run these before opening a PR:

```bash
npm run lint
npx tsc --noEmit
npm test
npm run build
```

### Additional Resources

* [Next.js Documentation](https://nextjs.org/docs)
* [React Flow Documentation](https://reactflow.dev/)
* [Prisma Documentation](https://www.prisma.io/docs)
* [Supabase Documentation](https://supabase.com/docs)
* [Hocuspocus Documentation](https://tiptap.dev/docs/hocuspocus/introduction)

## Want to Contribute?

1. Read [CONTRIBUTING.md](./CONTRIBUTING.md).
2. Find an [open issue](https://github.com/7-Blocks/BluePrint/issues), or open one to discuss your idea first.
3. Keep your pull request focused, link the issue and add screenshots for UI changes.

Found a security problem? Please report it privately as described in [SECURITY.md](./SECURITY.md).

Don't forget to star this repository if you find it useful! ⭐

Our Code of Conduct: [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md)

## License

This project is licensed under the GNU General Public License v3.0.
See the [LICENSE](LICENSE) file for details.

## Thanks To All Contributors

Thanks a lot for spending your time helping Blueprint grow. Keep rocking 🥂

[![Contributors](https://contrib.rocks/image?repo=krishkhinchi/BluePrint)](https://github.com/7-Blocks/BluePrint/graphs/contributors)

© 2026 7Blocks
