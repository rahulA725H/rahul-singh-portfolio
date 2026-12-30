
import Image from "next/image";
import Link from "next/link";

const navigation = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Navigation */}
      <header className="border-b border-border">
        <nav
          aria-label="Main navigation"
          className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5"
        >
        <Link
          href="/"
          className="text-lg font-bold tracking-tight"
        >
          RAHUL<span className="text-accent">.</span>
        </Link>

          <div className="flex items-center gap-6">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm text-muted transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section
        aria-labelledby="hero-heading"
        className="mx-auto grid min-h-[75vh] max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-[1.3fr_0.7fr]"
      >
        <div className="order-2 space-y-7 md:order-1">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Engineering · Data · AI
          </p>

          <h1
            id="hero-heading"
            className="max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
          >
            Building reliable data systems and intelligent infrastructure.
          </h1>

          <h2 className="max-w-2xl text-lg font-semibold leading-relaxed text-foreground sm:text-xl">
            Data Engineer | ML & AI Infrastructure | Software Engineer
          </h2>

          <p className="max-w-xl text-base leading-8 text-muted">
            I focus on building data platforms, backend systems and
            machine-learning infrastructure through practical engineering,
            continuous learning and deep technical understanding.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href="#projects"
              className="rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-85"
            >
              Explore my projects
            </a>

            <a
              href="#contact"
              className="rounded-lg border border-border px-6 py-3 text-sm font-semibold transition-colors hover:border-accent hover:text-accent"
            >
              Get in touch
            </a>
          </div>
        </div>

        {/* Profile photograph */}
        <div className="order-1 mx-auto w-full max-w-[280px] md:order-2 md:max-w-[360px]">
          <div className="relative aspect-square overflow-hidden rounded-3xl border border-border bg-surface shadow-xl">
            <Image
              src="/images/profile.png"
              alt="Professional portrait of Rahul Singh"
              width={874}
              height={874}
              sizes="(max-width: 768px) 280px, 360px"
              quality={85}
              preload
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Section anchors for navigation */}
      <section id="about" className="scroll-mt-20 px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-2xl font-bold">About</h2>
          <p className="mt-4 max-w-2xl leading-8 text-muted">
            I am developing my expertise in data engineering, software
            engineering and machine-learning infrastructure.
          </p>
        </div>
      </section>

      <section
        id="projects"
        className="scroll-mt-20 border-t border-border px-6 py-16"
      >
        <div className="mx-auto max-w-6xl">
          <h2 className="text-2xl font-bold">Featured Projects</h2>
          <p className="mt-4 text-muted">
            Technical projects and engineering work will be presented here.
          </p>
        </div>
      </section>


{/* Blog */}
<section
  id="blog"
  className="scroll-mt-20 border-t border-border px-6 py-20"
  aria-labelledby="blog-heading"
>
  <div className="mx-auto max-w-6xl">
    <div className="max-w-2xl">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
        Knowledge · Experiments · Growth
      </p>

      <h2
        id="blog-heading"
        className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl"
      >
        Blog & Engineering Journal
      </h2>

      <p className="mt-5 leading-8 text-muted">
        I document technical concepts, engineering experiments,
        project decisions and lessons learned while building
        software and data systems.
      </p>
    </div>

    <div className="mt-10 grid gap-5 md:grid-cols-3">
      <article className="rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent">
        <p className="font-mono text-sm text-accent">01 / Technical</p>
        <h3 className="mt-4 text-xl font-semibold">
          Engineering Deep Dives
        </h3>
        <p className="mt-3 leading-7 text-muted">
          Data engineering, distributed systems, databases,
          backend architecture and machine learning infrastructure.
        </p>
      </article>

      <article className="rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent">
        <p className="font-mono text-sm text-accent">02 / Practical</p>
        <h3 className="mt-4 text-xl font-semibold">
          Project Experiments
        </h3>
        <p className="mt-3 leading-7 text-muted">
          Architecture decisions, implementation challenges,
          performance testing and lessons from real projects.
        </p>
      </article>

      <article className="rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent">
        <p className="font-mono text-sm text-accent">03 / Personal</p>
        <h3 className="mt-4 text-xl font-semibold">
          Engineering Journey
        </h3>
        <p className="mt-3 leading-7 text-muted">
          Computer science fundamentals, continuous learning,
          problem-solving and professional growth.
        </p>
      </article>
    </div>
  </div>
</section>

      <section
        id="contact"
        className="scroll-mt-20 border-t border-border px-6 py-16"
      >
        <div className="mx-auto max-w-6xl">
          <h2 className="text-2xl font-bold">Contact</h2>
          <p className="mt-4 text-muted">
            Interested in engineering opportunities and technical
            collaboration.
          </p>
        </div>
      </section>

      <footer className="border-t border-border px-6 py-8">
        <div className="mx-auto max-w-6xl text-sm text-muted">
          © 2026 Rahul Singh. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
