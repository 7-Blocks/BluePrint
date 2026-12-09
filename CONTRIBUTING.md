# Contributing to Blueprint

Thank you for your interest in contributing to **Blueprint**! Every
useful improvement, bug report, documentation update, and review helps
make the project better.

Blueprint is an AI-powered project-scoping platform that helps turn
unstructured ideas into structured project plans. Before contributing,
take a moment to understand the project and the existing codebase.

-   **Website:** https://blueprint.7block.in/
-   **Organization:** [7Blocks](https://7block.in/)
-   **GitHub:** https://github.com/7-Blocks

## Ways to contribute

You can contribute by:

-   Fixing bugs and improving existing features.
-   Improving the user interface, accessibility, and responsiveness.
-   Enhancing project creation, requirement review, and visual editing
    experiences.
-   Improving collaboration, comments, previews, and approval workflows.
-   Writing or improving documentation.
-   Reviewing open issues and pull requests.

Please check the repository's issue tracker before starting substantial
work. If an issue does not exist, open one to discuss the proposed
change first.

## Before you start

1.  Read the project's `README.md`.
2.  Check open issues and pull requests to avoid duplicate work.
3.  For significant changes, discuss your approach in an issue before
    coding.
4.  If you are unsure about the expected behaviour, ask in the relevant
    issue rather than making assumptions.

## Local development

Use the setup instructions and scripts defined in the repository. The
exact commands may change as the project evolves.

1.  Fork the repository on GitHub.

2.  Clone your fork:

    ``` bash
    git clone https://github.com/<your-username>/<repository-name>.git
    cd <repository-name>
    ```

3.  Add the original repository as `upstream`:

    ``` bash
    git remote add upstream https://github.com/7-Blocks/<repository-name>.git
    ```

4.  Install dependencies using the package manager and lockfile used by
    the project. Check `package.json` for the available scripts.

5.  If environment variables are required, use the provided
    `.env.example` as a guide. Never commit secrets, API keys, or
    private credentials.

6.  Start the application using the development script documented in the
    repository.

If setup instructions are missing or outdated, please report that in an
issue or include a correction in your pull request.

## Create a branch

Create a separate branch for each contribution. Use a clear, descriptive
name:

``` bash
git checkout -b fix/short-description
```

Suggested prefixes:

-   `feat/` for new features
-   `fix/` for bug fixes
-   `docs/` for documentation
-   `refactor/` for code improvements
-   `test/` for tests

## Make your changes

-   Keep changes focused and avoid unrelated modifications.
-   Follow the existing code style, naming conventions, and project
    structure.
-   Reuse existing components and utilities where practical.
-   Keep the interface responsive and accessible.
-   Add or update tests when relevant.
-   Update documentation if your change affects setup, behaviour, or
    usage.
-   Do not commit generated files, local configuration, secrets, or
    unrelated formatting changes.

Before opening a pull request, run the relevant linting, tests, type
checks, and build commands available in the repository.

## Commit your work

Write clear commit messages that explain what changed:

``` bash
git add .
git commit -m "fix: describe the change"
```

## Open a pull request

1.  Push your branch to your fork:

    ``` bash
    git push origin fix/short-description
    ```

2.  Open a pull request against the original repository's default
    branch.

3.  Use a clear title and explain:

    -   What problem does this solve?
    -   What did you change?
    -   How can the change be tested?
    -   Are there any related issues?

4.  Include screenshots or a short recording for user-interface changes.

5.  Link the related issue, if one exists.

A good pull request should be focused, easy to review, and ready for
feedback. Be responsive to review comments and update your branch when
needed.

## Reporting bugs and suggesting features

When reporting a bug, include:

-   A clear description of the issue.
-   Steps to reproduce it.
-   Expected and actual behaviour.
-   Relevant screenshots, logs, or error messages.
-   Browser, operating system, and environment details when relevant.

For feature suggestions, explain the user problem, the proposed
solution, and why it would be useful. Keep suggestions focused and
provide examples where possible.

## Community guidelines

-   Be respectful, constructive, and welcoming.
-   Give feedback on the work, not the person.
-   Be open to different approaches and suggestions.
-   Do not share private information, credentials, or confidential
    project data.
-   Keep discussions relevant and help maintain a collaborative
    environment.

## Questions?

If you are unsure where to begin, look for an open issue or start a
discussion in the repository. Please check the repository for its
current contribution channels and maintainer guidance.

Thank you for helping build Blueprint with 7Blocks!
