# rahul-singh-portfolio
My personal developer portfolio showcasing projects, technical skills, experience, certifications and engineering blogs.

## Project Structure

The application follows a modular structure that separates routing, reusable UI components, content, shared utilities, and TypeScript definitions.

```text
src/
├── app/          # Application routes, layouts, and global styles
├── components/   # Reusable UI components
├── data/         # Portfolio content and structured data
├── lib/          # Shared utilities and application logic
└── types/        # Shared TypeScript type definitions
```

### Architecture Principles

- **Separation of concerns:** Each directory has a clearly defined responsibility.
- **Reusable components:** Common UI elements are built once and reused.
- **Type safety:** Shared TypeScript definitions help maintain consistent data structures.
- **Server-first rendering:** React Server Components are preferred unless client-side interaction is required.
- **Maintainability:** The codebase is organised to support future features without unnecessary complexity.
