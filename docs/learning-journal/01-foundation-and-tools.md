# Rahul Singh | Portfolio Engineering Learning Journal

**Project:** Rahul Singh — Developer Portfolio  
**Repository:** `rahul-singh-portfolio`  
**GitHub:** `rahulA725H/rahul-singh-portfolio`  
**Current stage:** Engineering Foundation — Milestones 1.1, 1.2 and 1.3 completed

---

# Chapter 1 — My vision and the purpose of this project

## 1.1 My vision

I am building my developer portfolio as a long-term engineering project. My goal is to create a professional platform that represents my technical abilities, engineering knowledge, practical experience and the projects I develop.

I want this portfolio to support my career ambitions in software engineering, data engineering, machine learning engineering and AI infrastructure.

I want to demonstrate the quality of my work to engineering recruiters at companies such as Google, Microsoft, NVIDIA, Wolt and other technology companies.

However, my objective is not simply to create a website that looks attractive.

I want to understand how software applications are structured, how development environments are configured, how dependencies are managed and how professional engineering workflows operate.

Through this project, I want to develop practical engineering skills while building something that I can confidently present as evidence of my capabilities.

## 1.2 My engineering objectives

My approach is based on the following principles:

1. **Software architecture:** Understanding how to organise an application into clear, maintainable modules.
2. **Clean code:** Writing readable, reusable and well-structured code.
3. **Security:** Understanding the importance of protecting application data and managing dependencies responsibly.
4. **Performance:** Understanding how application structure and technology choices affect performance.
5. **Accessibility:** Recognising the importance of building interfaces that are usable by different people.
6. **Testing:** Developing the habit of verifying my work rather than assuming it works.
7. **Engineering workflow:** Learning professional Git and GitHub practices.
8. **Technical understanding:** Understanding why I choose each technology instead of blindly following instructions.

## 1.3 My learning approach

I do not want to build this portfolio by simply copying code from tutorials or AI tools.

I want to understand the purpose of every important technology, command, configuration and engineering decision.

Whenever I complete a development milestone, I will document:

- What I did.
- Why I did it.
- Which tools and technologies I used.
- How I implemented it.
- What problems I encountered.
- How I verified the result.
- What I learned from the experience.

This journal is my personal engineering learning record. It documents my actual progress and understanding as I develop the portfolio.

---

# Chapter 2 — Understanding my development environment

Before creating my application, I established my development environment.

I think of a development environment as a workshop. A carpenter needs tools to build furniture; I need tools to develop, manage and run software.

## 2.1 Ubuntu and WSL2

**What is Ubuntu?**

Ubuntu is a Linux operating system. It provides an environment where I can install software, manage files, run programs and develop applications.

**What is WSL2?**

WSL stands for Windows Subsystem for Linux.

It allows me to run a Linux environment inside Windows without installing a traditional separate Linux operating system.

My development setup:

- Windows: My main operating system.
- WSL2: My Linux environment.
- Ubuntu: My Linux distribution.
- VS Code: My code editor.
- Terminal: My command-line interface.

**Why do I use this environment?**

Linux is widely used in cloud infrastructure, servers, development environments and production systems.

Working with Ubuntu helps me become comfortable with the type of environment I may encounter in professional engineering roles.

**Important command:**

```bash
pwd
```

This means *print working directory*. It tells me where I am currently working.

My project directory:

```text
/home/rahulsingh0308/My_protfolio_projects/rahul-singh-portfolio
```

Other useful commands:

```bash
ls
```

Lists files and folders.

```bash
cd folder-name
```

Changes my current directory.

```bash
mkdir folder-name
```

Creates a directory.

```bash
code .
```

Opens my current directory in Visual Studio Code.

The dot means the current directory.

## 2.2 Visual Studio Code

VS Code is my code editor.

A code editor helps developers write, organise, inspect and modify source code.

I use VS Code to:

- Write TypeScript and React code.
- Manage project files.
- Navigate the application structure.
- Read errors and warnings.
- Work with Git.
- Use the integrated terminal.

An important distinction:

VS Code is not a programming language and it is not the application itself. It is the tool I use to work on my application.

## 2.3 Node.js

**What is Node.js?**

JavaScript originally became popular for running code inside web browsers.

Node.js allows JavaScript to run outside the browser, including on my computer and servers.

My Next.js development tools run in the Node.js environment.

I verified my installed Node.js version using:

```bash
node --version
```

My installed version:

```text
v26.15.1
```

Node.js provides the runtime environment needed by my JavaScript-based development tools.

I can think of Node.js as the engine that allows these tools to run.

## 2.4 npm

npm stands for Node Package Manager.

Imagine building a house. I do not need to manufacture every screw, pipe and electrical component myself. I can use components developed by specialists.

Software development works similarly.

Developers publish reusable packages, and npm helps me install and manage them.

I use npm to:

- Install dependencies.
- Update packages.
- Manage package versions.
- Run project scripts.
- Check dependency vulnerabilities.

My installed npm version:

```bash
npm --version
```

```text
11.21.3
```

Important commands:

```bash
npm install
```

Installs project dependencies.

```bash
npm run dev
```

Starts the development server.

```bash
npm run build
```

Creates a production build.

```bash
npm run lint
```

Checks my code using ESLint.

```bash
npm audit
```

Checks dependencies against known security vulnerability information.

---

# Chapter 3 — Understanding my technology stack

After establishing my development environment, I created the Next.js application and configured its main technologies.

I want to understand what each technology does and why I use it in my project.

## 3.1 Next.js

**What is Next.js?**

Next.js is a React-based web framework.

A framework provides developers with an organised structure and built-in capabilities for developing applications.

React helps me build user interfaces. Next.js builds on React and provides features such as:

- Routing.
- Layouts.
- Server rendering.
- Static generation.
- Metadata.
- Server-side functionality.
- Production optimisation.

**Why did I choose Next.js?**

My portfolio requires a structured application framework that supports multiple pages and provides a foundation for production-ready development.

Next.js App Router allows me to organise routes through the filesystem.

For example:

```text
src/
└── app/
    ├── page.tsx
    ├── about/
    │   └── page.tsx
    └── projects/
        └── page.tsx
```

Here:

- `page.tsx` represents the homepage.
- `about/page.tsx` represents the About page.
- `projects/page.tsx` represents the Projects page.

Next.js automatically understands these file locations as routes.

I do not need to build a routing system manually.

## 3.2 React

React is a JavaScript library for building user interfaces.

A user interface consists of the visual elements through which people interact with an application.

Examples include buttons, navigation bars, cards and forms.

React allows me to organise these elements into reusable components.

For example:

```tsx
function Button() {
  return <button>View Project</button>;
}
```

**What is a component?**

A component is an independent, reusable piece of a user interface.

**Why is this useful?**

If I need to change the design of my project buttons, I can update a shared component instead of modifying every page individually.

This makes an application easier to maintain and extend.

## 3.3 TypeScript

JavaScript is flexible, but that flexibility can sometimes create programming errors.

TypeScript adds a type system to JavaScript.

Consider:

```typescript
let age: number = 25;
```

Here, I explicitly tell TypeScript that `age` should contain a number.

If I try:

```typescript
age = "twenty-five";
```

TypeScript reports a type error.

**Why did I choose TypeScript?**

My portfolio will contain structured information about projects, skills, certifications and experience.

TypeScript helps me define what information each object should contain.

It helps detect certain mistakes before the application runs.

## 3.4 Tailwind CSS

CSS controls how a website looks.

It handles:

- Colours.
- Spacing.
- Typography.
- Layout.
- Borders.
- Responsive behaviour.

Tailwind CSS is a utility-first CSS framework.

Instead of writing a separate CSS class for every small design decision, I can use utility classes.

Example:

```tsx
<div className="flex items-center gap-4 rounded-lg p-6">
  Content
</div>
```

Conceptually:

- `flex`: Creates a flex layout.
- `items-center`: Aligns items vertically.
- `gap-4`: Adds spacing between items.
- `rounded-lg`: Adds rounded corners.
- `p-6`: Adds padding.

**Why did I choose Tailwind CSS?**

It allows me to build consistent interfaces efficiently while keeping styling close to the components.

I installed and configured Tailwind CSS as part of my initial application setup.

## 3.5 ESLint

ESLint is a JavaScript and TypeScript code-quality tool.

It helps developers identify common coding problems and enforce configured rules.

It can detect issues such as:

- Unused variables.
- Certain incorrect React patterns.
- Problematic code structures.
- Accessibility-related issues through configured rules.

My command:

```bash
npm run lint
```

My lint check passed.

**Important:** ESLint does not prove that an application is bug-free. It checks code against configured rules.

---

# Chapter 4 — Understanding my Git and GitHub workflow

Version control is one of the most important parts of my development process.

I wanted to establish a professional workflow from the beginning instead of waiting until the project became large.

## 4.1 Git and GitHub

**What is Git?**

Git is a version control system.

Imagine writing a document and making changes every day. At some point, I might accidentally delete something important.

Git keeps a history of changes so I can inspect previous versions and collaborate safely.

**What is GitHub?**

GitHub is an online platform for hosting Git repositories and collaborating on software projects.

The difference:

- Git manages version history.
- GitHub hosts repositories and provides collaboration tools.

My repository:

```text
rahulA725H/rahul-singh-portfolio
```

## 4.2 Understanding my repository

A repository is a project managed by Git.

My repository contains application source code, configuration files, documentation and dependency information.

I created the GitHub repository before creating the Next.js application.

This gave me version control from the beginning.

## 4.3 Git identity

Git records the author of commits.

I configured my Git identity:

```bash
git config user.name "Rahul Singh"
```

I also configured my GitHub private noreply email address:

```text
355382221+rahulA725H@users.noreply.github.com
```

**Why did I do this?**

This helps associate my commits with my GitHub account while avoiding publishing my personal email address in commit history.

## 4.4 Branches

A branch is an independent line of development.

I think of a branch as a separate working line in the project's history.

I use:

```text
main
```

as my primary stable branch.

Instead of making every change directly on `main`, I create feature or maintenance branches.

My completed branches:

```text
chore/repository-setup
feat/create-app
chore/architecture-foundation
```

The naming convention gives me a quick understanding of the purpose of each branch.

- `chore`: Maintenance or project setup.
- `feat`: New functionality.
- `fix`: Bug fixes.

**Why do I use branches?**

They allow me to develop and review changes without immediately affecting the main codebase.

## 4.5 Commits

A commit is a recorded snapshot of changes.

I created commits using commands such as:

```bash
git add README.md
```

This stages a file.

Then:

```bash
git commit -m "chore: establish application architecture foundation"
```

This records the staged changes in Git history.

**Important concepts:**

- Working directory: Where I edit files.
- Staging area: Where I prepare changes for a commit.
- Commit: A recorded snapshot.

My usual workflow:

```text
Edit files
    ↓
Review changes
    ↓
Stage changes
    ↓
Commit changes
```

## 4.6 Pull Requests

A Pull Request (PR) is a proposal to merge changes from one branch into another.

My workflow:

```text
Feature branch
      ↓
Commit changes
      ↓
Push to GitHub
      ↓
Create Pull Request
      ↓
Review changes
      ↓
Check automated tests
      ↓
Merge into main
```

I used this workflow for PRs #1, #2 and #3.

**Why is this important?**

Professional engineering teams review code before integrating it into the main application.

Pull Requests help identify mistakes, discuss implementation decisions and maintain quality.

## 4.7 Important Git commands I have learned

Check the current branch and changes:

```bash
git status
```

View recent commits:

```bash
git log -5 --oneline
```

Create a branch:

```bash
git switch -c feature/example
```

Stage changes:

```bash
git add .
```

Commit changes:

```bash
git commit -m "feat: add example feature"
```

Push a branch:

```bash
git push -u origin feature/example
```

Switch to main:

```bash
git switch main
```

Download remote information:

```bash
git fetch origin
```

Integrate remote changes:

```bash
git pull --ff-only origin main
```

Delete a local branch:

```bash
git branch -d feature/example
```

**An important lesson from my experience:**

`git fetch` downloads information about remote changes without integrating them into my current branch.

`git pull` fetches and integrates those changes.

I experienced this when PR #3 had already been merged on GitHub, but my local `main` branch was still behind.

Running `git fetch origin` revealed the new merge commit. Running `git pull --ff-only origin main` then updated my local branch.

## 4.8 What does --ff-only mean?

Fast-forward means Git can move the current branch forward to a newer commit without creating a merge commit.

The option:

```bash
git pull --ff-only origin main
```

tells Git to update only when a fast-forward is possible.

I use this as a safeguard against unexpected merge commits.

---

# Chapter 5 — How I created my Next.js application

I created my application using the following command:

```bash
npx create-next-app@16.5.3 . --ts --eslint --tailwind --app --src-dir --cache-components --no-react-compiler --import-alias "@/*" --use-npm --no-agents-md --no-agent-feedback --disable-git
```

I want to understand the purpose of each important part of this command.

**`npx`**

Runs a package command without requiring me to install the command globally first.

**`create-next-app`**

The official Next.js project creation tool.

**`@16.5.3`**

Specifies the version of the project creation tool.

**`.`**

Creates the application in my current directory rather than creating another nested project folder.

**`--ts`**

Configures TypeScript.

**`--eslint`**

Sets up ESLint.

**`--tailwind`**

Sets up Tailwind CSS.

**`--app`**

Uses the App Router.

**`--src-dir`**

Places application source files inside `src/`.

**`--cache-components`**

Enables the Next.js Cache Components feature.

**`--no-react-compiler`**

Keeps the React Compiler disabled in this project setup.

**`--import-alias "@/*"`**

Allows cleaner imports.

For example:

```typescript
import Button from "@/components/Button";
```

Instead of writing long relative paths.

**`--use-npm`**

Uses npm as the package manager.

**`--no-agents-md` and `--no-agent-feedback`**

Prevent the generator from creating its optional agent instruction and feedback files.

**`--disable-git`**

Prevents the generator from initialising another Git repository inside my existing repository.

This was important because I had already created my GitHub repository and connected it to my local project.

---

# Chapter 6 — Understanding my important project files

My application contains several important configuration files.

I need to understand these files because they control how my application is developed, configured and built.

## 6.1 package.json

This file describes my Node.js project.

It contains:

- Project name.
- Version.
- Dependencies.
- Development dependencies.
- Available scripts.

My project name is:

```json
{
  "name": "rahul-singh-portfolio",
  "version": "0.1.0",
  "private": true
}
```

It also defines commands such as:

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint"
  }
}
```

**Why is this important?**

Instead of remembering complicated commands, I can use simple npm scripts.

## 6.2 package-lock.json

This file records the resolved dependency tree.

Imagine I install a package called A.

Package A might depend on B, and B might depend on C.

The lockfile records the resolved versions so that installations can be reproduced more consistently.

**Why do I commit it?**

Other developers and deployment systems should install the intended dependency versions rather than resolving an entirely new dependency tree each time.

## 6.3 tsconfig.json

This file configures TypeScript.

My configuration includes strict type checking.

Strict mode helps identify potentially unsafe code, such as incorrectly typed variables or values that might be missing.

I want strong type safety as my application grows.

## 6.4 next.config.ts

This is the Next.js configuration file.

It controls framework-level settings.

My current configuration includes:

- Cache Components enabled.
- Partial Prefetching enabled.
- Turbopack CSS loader configuration.

## 6.5 eslint.config.mjs

This file configures ESLint.

It uses Next.js Core Web Vitals and TypeScript configurations.

My goal is to catch common coding problems and encourage consistent code quality.

## 6.6 .gitignore

This file tells Git which files and directories should not be committed.

Examples from my configuration:

```gitignore
/node_modules
/.next/
.env*
!.env.example
*.pem
.vercel/
```

**Why do I ignore these files?**

- `node_modules`: Installed packages; they can be recreated.
- `.next`: Generated build output.
- `.env*`: May contain secrets and local configuration.
- `*.pem`: May contain private keys.
- `.vercel`: Local deployment configuration.

Notice:

```gitignore
!.env.example
```

This allows an example environment file to be committed even though other environment files are ignored.

**Important security lesson:** I must never commit private API keys, passwords, database credentials or private certificates.

I also verified the ignore rules using:

```bash
git check-ignore -v node_modules .next .env.local test-private.pem .vercel
```

The command confirmed that these paths were ignored by the appropriate rules.

I checked `.env.example` separately and confirmed it was not ignored.

---

# Chapter 7 — Understanding my dependency compatibility issue

This was one of my most valuable engineering lessons so far.

Initially, my project had:

```text
ESLint 10
Next.js ESLint configuration 16.5.3
```

I investigated the dependency tree and discovered that some installed ESLint plugins declared peer compatibility only up to ESLint 9.

## 7.1 What is a dependency?

A dependency is an external package that my application or development tools rely on.

For example, my project uses Next.js, and Next.js depends on other packages.

Those packages may also depend on additional packages.

This creates a dependency tree.

## 7.2 What is a peer dependency?

A peer dependency is a package that another package expects to work alongside it.

For example, an ESLint plugin might declare:

"I support ESLint versions 8 and 9."

Installing ESLint 10 may therefore create a compatibility problem.

## 7.3 How did I investigate the problem?

I used:

```bash
npm ls eslint eslint-config-next
```

This displays the installed dependency tree.

I also checked package metadata:

```bash
npm view eslint-plugin-react@7.37.5 peerDependencies --json
```

This helped me identify the compatibility range.

I then installed ESLint 9:

```bash
npm install --save-dev eslint@^9
```

I also aligned my Node.js TypeScript definitions:

```bash
npm install --save-dev @types/node@^26.6.12
```

**Why?**

My environment uses Node.js 26, so I selected matching Node.js type definitions.

I verified the results using:

```bash
npm ls eslint eslint-config-next
npm ls @types/node
```

The resulting dependency tree showed:

- ESLint 9.39.5.
- Node.js type definitions 26.6.12.
- No invalid dependency errors in the checked dependency tree.

**My engineering lesson:**

I should never choose a package version simply because it is the newest. I need to check its compatibility with the rest of the system.

---

# Chapter 8 — My application architecture foundation

I created the following directory structure:

```text
src/
├── app/
├── components/
├── data/
├── lib/
└── types/
```

I wanted to establish a clear organisation for my application before adding more functionality.

This is an example of separation of concerns: different parts of the application have different responsibilities.

## 8.1 app/

Responsible for application routing, layouts, pages and global styles.

My existing application files include:

```text
app/
├── favicon.ico
├── globals.css
├── layout.tsx
└── page.tsx
```

## 8.2 components/

This directory is intended to contain reusable user-interface components.

Examples of components I can organise here include navigation elements, buttons, footers and project cards.

## 8.3 data/

This directory is intended to contain structured portfolio information.

Examples include project details, skills, experience and certifications.

## 8.4 lib/

This directory is intended to contain shared functions and application logic.

Examples include date formatting, input validation and reusable helper functions.

## 8.5 types/

This directory is intended to contain shared TypeScript definitions.

For example, I may define a Project type:

```typescript
type Project = {
  title: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
};
```

This can help maintain consistent project information throughout the application.

**Important distinction:** During Milestone 1.3, I created these four additional directories. I documented their intended responsibilities, but I did not implement their future contents as part of that milestone.

## 8.6 Why did I choose this structure?

I want to avoid putting all application code into a single directory or file.

Separating routes, reusable components, data, shared logic and types makes the codebase easier to understand and maintain.

It also provides an organised foundation for the work I completed during these first milestones.

---

# Chapter 9 — Quality and verification

I want to develop the habit of checking my work rather than assuming that code works simply because I have written it.

During my initial setup and architecture work, I ran several checks.

## 9.1 ESLint check

Command:

```bash
npm run lint
```

**Purpose:**

Checks my code against the ESLint configuration.

**My result:** Passed.

## 9.2 Production build

Command:

```bash
npm run build
```

**Purpose:**

Compiles and prepares the application for production.

My build completed successfully.

It also ran TypeScript checks and generated static routes.

I saw:

```text
Route (app)
┌ ○ /
└ ○ /_not-found
```

The circle indicates a statically prerendered route.

## 9.3 Dependency security audit

Command:

```bash
npm audit
```

My result:

```text
found 0 vulnerabilities
```

This means npm reported no known vulnerabilities in the dependency tree at that time.

It does not prove that my future application code will be secure.

## 9.4 Package signature verification

I also ran:

```bash
npm audit signatures
```

My result:

```text
351 packages have verified registry signatures
102 packages have verified attestations
```

This checks available package signature and provenance information.

It gives me additional confidence in package integrity.

## 9.5 Git whitespace check

Command:

```bash
git diff --check
```

**Purpose:**

Checks for certain whitespace errors in changed files.

**My result:** Passed.

## 9.6 My verification approach

I learned that different checks serve different purposes:

| Tool or command | What it checks |
|---|---|
| `npm run lint` | Code against ESLint rules |
| `npm run build` | Production compilation and build |
| `npm audit` | Known dependency vulnerabilities |
| `npm audit signatures` | Available package signatures and attestations |
| `git diff --check` | Certain whitespace errors |

No single check proves that an entire application is correct or secure.

My responsibility is to understand what each check verifies and what it cannot guarantee.

---

# Chapter 10 — My completed engineering milestones

I followed a structured workflow for each completed milestone.

This allowed me to maintain a clear history of my work and practise a development process similar to the one used in professional engineering teams.

## Milestone 1.1 — Repository setup

I completed the following tasks:

1. Created and configured my GitHub repository.
2. Enabled GitHub two-factor authentication.
3. Configured my private Git email.
4. Created a setup branch.
5. Updated `.gitignore`.
6. Verified that sensitive and generated files were ignored.
7. Reviewed and merged PR #1.

**What I learned:**

I learned how to establish a GitHub repository, configure Git identity, protect my email address and create a basic version-control workflow.

## Milestone 1.2 — Next.js application creation

I completed the following tasks:

1. Created my Next.js application.
2. Configured React, TypeScript and Tailwind CSS.
3. Preserved my existing Git repository.
4. Inspected the generated project files.
5. Ran lint and production build checks.
6. Verified dependency security.
7. Ran package signature verification.
8. Created and merged PR #2.

**What I learned:**

I learned how a Next.js project is generated, how its main configuration files work and how npm manages the dependencies required by the application.

## Milestone 1.3 — Architecture foundation

I completed the following tasks:

1. Investigated dependency compatibility.
2. Updated ESLint to version 9.
3. Updated Node.js type definitions.
4. Created four additional source directories.
5. Documented my architecture in README.
6. Ran lint, build and audit checks.
7. Created commit `ca29b30`.
8. Opened PR #3.
9. Reviewed the changed files.
10. Merged PR #3.
11. Updated my local `main` branch.

My final verified commit:

```text
16ea47a
Merge pull request #3 from rahulA725H/chore/architecture-foundation
```

My local working tree was clean and synchronised with `origin/main`.

**What I learned:**

I learned that application architecture is not just about creating folders. It is about giving different parts of a codebase clear responsibilities and making future development easier to manage.

I also learned how to investigate package compatibility problems instead of blindly accepting dependency installation warnings.

---

# Chapter 11 — My learning reflection so far

After completing the first three milestones, I have developed a better understanding of the tools and processes involved in starting a software project.

The most important lessons I have learned are:

**1. Development environment matters.**

I now understand the roles of Ubuntu, WSL2, VS Code, Node.js and npm in my development workflow.

**2. Technologies have different responsibilities.**

I understand the distinction between Next.js, React, TypeScript, Tailwind CSS and ESLint.

**3. Version control is part of engineering.**

I learned how Git tracks changes and how GitHub supports collaboration through branches and Pull Requests.

**4. Dependencies need investigation.**

I experienced a real compatibility issue between ESLint and its plugins. I learned to investigate dependency trees and peer dependency requirements.

**5. Application structure matters.**

I established a modular source directory structure to give the application a clear foundation.

**6. Verification is essential.**

I learned that linting, building, auditing and reviewing changes are different activities, each with a specific purpose.

**7. Documentation improves understanding.**

Writing down what I did and why I did it helps me understand the decisions rather than simply remembering commands.

---

# Final reflection — My engineering journey so far

I started this project with the objective of building a professional developer portfolio.

However, my first three milestones taught me that engineering begins before the visual interface is created.

I needed to establish my development environment, understand the technologies, configure version control, create the application and organise its foundation.

I have learned that software engineering is not about memorising commands or using the newest technologies.

It is about understanding problems, evaluating possible solutions and choosing appropriate tools.

For example:

- I use Git because I need version control.
- I use GitHub because I need repository hosting and collaboration.
- I use Next.js because I need a structured web framework.
- I use React because I need reusable user-interface components.
- I use TypeScript because I want stronger type safety.
- I use ESLint because I want consistent code quality.
- I use npm because I need dependency management.
- I use a modular directory structure because I want maintainable code.

When I understand the reason behind a technical decision, I can explain it confidently and apply the same reasoning to a completely different project.

**My objective is to build a portfolio that demonstrates both what I can develop and how I think as an engineer.**

This journal records the knowledge and experience I have gained so far. I will continue updating it as I complete each milestone, ensuring that every chapter reflects work I have actually performed and verified.