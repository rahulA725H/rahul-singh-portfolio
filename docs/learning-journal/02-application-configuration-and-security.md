# 02 — Application Configuration and Security Foundations

## 1. Introduction

In this milestone, I strengthened the configuration and security foundations of my developer portfolio built with Next.js, React, TypeScript and Tailwind CSS.

My objective was to understand how an application can establish basic security protections, manage sensitive environment variables, maintain type safety and enforce code quality.

I also reviewed the existing application architecture to understand which configurations were already suitable and which changes were genuinely necessary.

I followed my engineering workflow:

**Implement → Understand → Verify → Document → Commit**

## 2. Working with Next.js Configuration

The main application configuration file is `next.config.ts`.

Next.js uses this file to configure framework-level behaviour.

I modified this file to introduce security-related HTTP response headers and disable the default framework identification header.

### 2.1 Security headers

I added four HTTP security headers.

**X-Content-Type-Options**

Value: `nosniff`

This instructs browsers not to interpret a response as a different content type from the one declared by the server.

It helps reduce certain MIME-type confusion attacks.

**X-Frame-Options**

Value: `DENY`

This prevents the website from being embedded in a frame.

It helps protect against clickjacking, where an attacker attempts to trick a user into interacting with a hidden or misleading embedded page.

**Referrer-Policy**

Value: `strict-origin-when-cross-origin`

This controls how much referrer information the browser sends when navigating between websites.

It allows the full referrer URL for same-origin requests but limits cross-origin requests to the origin.

**Permissions-Policy**

Value: `camera=(), microphone=(), geolocation=()`

This restricts access to the browser's camera, microphone and geolocation features.

Since the portfolio does not currently require these capabilities, disabling them follows the principle of limiting unnecessary functionality.

### 2.2 Disabling the framework identification header

I configured:

`poweredByHeader: false`

This removes the default `X-Powered-By` response header.

It reduces unnecessary technology disclosure, although it is not a substitute for other security controls.

### 2.3 Applying headers to application routes

I configured the headers function to apply the security headers to all application paths using:

`source: "/:path*"`

This allows the configured response headers to apply consistently across the website.

## 3. Understanding Environment Variables and Secrets

I inspected the project's `.gitignore` file and verified its environment-variable protection rules.

The important configuration is:

```gitignore
# Environment variables and secrets
.env*
!.env.example
```

The `.env*` pattern ignores environment files, while the exception allows `.env.example` to be committed.

I verified the behaviour using Git:

| File | Verified behaviour |
|---|---|
| `.env.local` | Ignored |
| `.env` | Ignored |
| `.env.production` | Ignored |
| `.env.example` | Explicitly allowed |

This is important because environment files may contain API keys, passwords, authentication tokens and other private credentials.

I also learned that private environment variables must remain on the server.

I should not expose private credentials through variables prefixed with `NEXT_PUBLIC_`, because those variables are intended to be available to browser-side code.

An `.env.example` file can document required variable names and safe placeholders, but it must never contain real secrets.

Git ignore rules help prevent accidental commits. They do not remove secrets that have already been committed.

## 4. Reviewing the Root Layout and Metadata

I inspected `src/app/layout.tsx`.

The root layout is responsible for wrapping the application's pages and providing shared document structure.

My existing implementation includes:

- English document language through `lang="en"`.
- Geist Sans and Geist Mono fonts.
- Global CSS import.
- Application-wide metadata.
- A shared root layout.

The metadata currently includes the title:

`Rahul Singh | Developer Portfolio`

The description identifies the website's focus on data engineering, software engineering, machine learning infrastructure and technical projects.

I decided to retain the existing implementation because it was already suitable for this stage.

I also learned that a production domain should be configured as `metadataBase` when the permanent website URL is established. I did not invent a domain before deployment.

## 5. TypeScript Configuration and Type Safety

I reviewed `tsconfig.json`.

One of the most important settings is:

`"strict": true`

Strict mode enables stronger type checking and helps identify potential programming mistakes before runtime.

For example:

```typescript
let age: number = 25;

age = "twenty-five"; // TypeScript error
```

Other important settings include:

- `noEmit`: TypeScript checks the code without generating JavaScript output.
- `moduleResolution: "bundler"`: Supports modern module resolution.
- `isolatedModules`: Supports reliable per-file compilation.
- `jsx: "react-jsx"`: Uses the modern React JSX transformation.
- `paths`: Supports the `@/*` import alias for files inside `src`.

I reviewed the configuration and decided that no changes were necessary.

## 6. ESLint and Code Quality

I inspected `eslint.config.mjs`.

The project uses:

- Next.js Core Web Vitals rules.
- Next.js TypeScript linting rules.
- Global ignores for generated build directories and framework-generated files.

ESLint helps identify problematic patterns and maintain consistent code quality.

I also learned that linting and TypeScript compilation serve different purposes.

ESLint checks coding patterns and potential issues, while TypeScript validates type correctness.

Both are important parts of the development workflow.

## 7. Verification and Testing

After configuring the security headers, I verified the application using a production build and local HTTP response inspection.

### 7.1 ESLint verification

I executed:

```bash
npm run lint
```

The command completed without reporting errors or warnings.

### 7.2 Production build verification

I executed:

```bash
npm run build
```

The production build completed successfully.

The output confirmed:

- Next.js compilation succeeded.
- TypeScript validation completed.
- Page data collection succeeded.
- Static page generation succeeded.
- The homepage and not-found route were generated.

### 7.3 HTTP response header verification

I started the production server:

```bash
npm run start
```

Then, in another terminal, I executed:

```bash
curl -I http://localhost:3000
```

The server returned:

`HTTP/1.1 200 OK`

I verified the presence of the following response headers:

```text
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=()
```

I also confirmed that `X-Powered-By` was absent.

This verified that the configured headers were being served by the local production application.

### 7.4 Dependency security audit

I executed:

```bash
npm audit
```

The result was:

```text
found 0 vulnerabilities
```

This means npm reported no known vulnerabilities in the installed dependency tree at the time of the audit.

It does not prove that the entire application is free from security vulnerabilities.

### 7.5 Git whitespace verification

I executed:

```bash
git diff --check
```

The command completed without reporting whitespace errors.

## 8. Engineering Decisions

During this milestone, I deliberately avoided changing configurations that were already working correctly.

I retained the existing root layout, metadata, TypeScript configuration and ESLint configuration.

This helped me understand an important engineering principle:

**A good engineer does not change something simply because it can be changed. Changes should have a clear technical reason and should be verified.**

I also learned that security is not a single configuration setting. It requires multiple layers of protection, including secure credential management, server-side validation, dependency maintenance, appropriate response headers and careful application design.

The headers implemented in this milestone are foundational protections, not a complete security solution.

## 9. What I Learned

Through this milestone, I developed a better understanding of:

1. How Next.js configuration controls application behaviour.
2. How HTTP security headers communicate security policies to browsers.
3. How clickjacking and MIME-type confusion protections work.
4. Why unnecessary browser capabilities should be restricted.
5. How Git ignore rules protect environment files from accidental commits.
6. Why private credentials must remain server-side.
7. How Next.js root layouts and metadata work.
8. Why TypeScript strict mode is valuable in a growing application.
9. How ESLint and TypeScript complement one another.
10. Why production builds, HTTP inspection and dependency audits are important verification techniques.

## 10. Personal Reflection

This milestone helped me move beyond simply creating a website and start thinking about the engineering responsibilities behind an application.

I learned that application security begins with architecture and configuration, not only with fixing vulnerabilities after they appear.

I also became more comfortable inspecting configuration files, understanding their responsibilities and deciding whether changes are necessary.

The most important lesson was to verify every meaningful change rather than assuming that a successful edit means a successful implementation.

I now have a stronger configuration foundation for continuing the development of my portfolio.