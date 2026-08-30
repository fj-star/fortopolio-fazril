import Photo4D from '@/components/Photo4D';
import ThemeToggle from '@/components/ThemeToggle';

const navItems = [
  { label: 'Work', href: '#work' },
  { label: 'What I Can Do', href: '#skills' },
  { label: 'About', href: '#about' },
  { label: 'Awards', href: '#awards' },
  { label: 'Trainings', href: '#trainings' },
];

const projects = [
  {
    name: 'Portfolio Redesign',
    stack: 'Next.js · Tailwind · Framer Motion',
    desc: 'Mendesain ulang portofolio personal dengan fokus pada pengalaman membaca dan tampilan yang modern serta ringan.',
    href: '#',
  },
  {
    name: 'Dashboard Analytics',
    stack: 'React · TypeScript · Charting',
    desc: 'Membangun dashboard monitoring KPI untuk data operasional agar lebih mudah dibaca dan segera diambil keputusan.',
    href: '#',
  },
  {
    name: 'Product Landing Page',
    stack: 'Next.js · CMS · SEO',
    desc: 'Membuat landing page yang cepat, bersih, dan siap optimal untuk conversion serta kebutuhan marketing.',
    href: '#',
  },
];

const skills = [
  'JavaScript', 'TypeScript', 'React', 'Next.js', 'Node.js',
  'Python', 'SQL', 'Git', 'Docker', 'Tailwind CSS',
];

const awards = [
  { title: 'Best UI/UX Concept', organizer: 'Creative Dev Summit', year: '2024' },
  { title: 'Top 5 Product Design Challenge', organizer: 'Indonesia Digital Leaders', year: '2023' },
  { title: 'Hackathon Runner Up', organizer: 'Startup Weekend Jakarta', year: '2022' },
];

const trainings = [
  { title: 'Advanced React Patterns', organizer: 'Front-End Academy', year: '2024' },
  { title: 'Full Stack Web Development', organizer: 'Digital Talent Scholarship', year: '2023' },
  { title: 'Product Thinking & User Research', organizer: 'UX Indonesia', year: '2022' },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-paper text-ink transition-colors duration-300 dark:bg-[#12110f] dark:text-stone-100">
      <header className="sticky top-0 z-50 border-b border-line/80 bg-paper/80 backdrop-blur-md dark:border-stone-800 dark:bg-[#12110f]/85">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-10">
          <a href="#top" className="text-sm font-medium tracking-[0.18em] text-ink dark:text-amber-50">
            MUHAMAD
          </a>

          <nav className="hidden items-center gap-7 text-sm text-graphite md:flex dark:text-stone-300">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="transition-colors hover:text-ink dark:hover:text-amber-100"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <a
              href="#contact"
              className="inline-flex items-center rounded-full bg-ink px-4 py-2 text-sm font-medium text-paper transition-colors hover:bg-accent dark:bg-amber-100 dark:text-stone-900 dark:hover:bg-amber-50"
            >
              Hire Me
            </a>
          </div>
        </div>
      </header>

      <div id="top" className="mx-auto max-w-6xl px-6 pb-16 md:px-10 md:pb-24">
        <section className="grid items-center gap-10 py-12 md:grid-cols-[1.15fr_0.85fr] md:gap-16 md:py-20">
          <div className="relative">
            <div className="pointer-events-none absolute -left-2 top-1/2 hidden -translate-y-1/2 md:block">
              <span className="block text-[4rem] font-display font-medium uppercase tracking-[-0.08em] text-transparent [-webkit-text-stroke:1px_rgba(20,20,20,0.24)] dark:[-webkit-text-stroke:1px_rgba(255,255,255,0.2)] md:text-[7rem] lg:text-[9rem]">
                MUHAMAD
              </span>
            </div>

            <div className="relative z-10">
              <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.22em] text-accent dark:text-amber-300">
                Software Engineer
              </p>
              <h1 className="max-w-xl font-display text-4xl font-medium leading-[0.95] tracking-[-0.06em] text-ink dark:text-amber-50 md:text-6xl">
                I build clean, thoughtful digital experiences.
              </h1>
              <p className="mt-6 max-w-lg text-base text-graphite dark:text-stone-300 md:text-lg">
                I design and develop web products that feel smooth, useful, and easy to trust — from first concept to polished launch.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#work"
                  className="inline-flex items-center rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-accent dark:bg-amber-100 dark:text-stone-900 dark:hover:bg-amber-50"
                >
                  View Work
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center rounded-full border border-line px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-ink dark:border-stone-700 dark:text-amber-50 dark:hover:border-amber-200"
                >
                  Contact Me
                </a>
              </div>
            </div>
          </div>

          <div className="relative flex justify-center md:justify-end">
            <div className="absolute -bottom-7 right-4 h-16 w-16 rounded-full bg-accent/10 blur-2xl dark:bg-amber-300/20" />
            <Photo4D />
          </div>
        </section>

        <section id="work" className="border-t border-line py-16 md:py-24 dark:border-stone-800">
          <div className="mb-10 flex items-end justify-between gap-4">
            <h2 className="font-display text-2xl font-medium tracking-[-0.04em] text-ink dark:text-amber-50 md:text-3xl">
              Work
            </h2>
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-graphite dark:text-stone-400">
              Selected
            </span>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {projects.map((project) => (
              <a
                key={project.name}
                href={project.href}
                className="group block rounded-2xl border border-line bg-white/60 p-6 transition-all duration-200 hover:-translate-y-1 hover:border-ink hover:shadow-[0_16px_40px_rgba(20,20,20,0.06)] dark:border-stone-800 dark:bg-stone-900/70 dark:hover:border-amber-200/60"
              >
                <div className="mb-5 h-28 rounded-xl bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-700" />
                <h3 className="font-display text-xl font-medium text-ink dark:text-amber-50">
                  {project.name}
                </h3>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-graphite dark:text-stone-400">
                  {project.stack}
                </p>
                <p className="mt-4 text-sm leading-6 text-graphite dark:text-stone-300">
                  {project.desc}
                </p>
              </a>
            ))}
          </div>
        </section>

        <section id="skills" className="border-t border-line py-16 md:py-24 dark:border-stone-800">
          <h2 className="mb-8 font-display text-2xl font-medium tracking-[-0.04em] text-ink dark:text-amber-50 md:text-3xl">
            What I Can Do
          </h2>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-line px-3 py-1.5 font-mono text-xs uppercase tracking-[0.08em] text-graphite dark:border-stone-700 dark:text-stone-200"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>

        <section id="about" className="grid gap-8 border-t border-line py-16 md:grid-cols-[0.95fr_1.05fr] md:py-24 dark:border-stone-800">
          <div>
            <h2 className="font-display text-2xl font-medium tracking-[-0.04em] text-ink dark:text-amber-50 md:text-3xl">
              About
            </h2>
          </div>
          <div className="space-y-5 text-base leading-7 text-graphite dark:text-stone-300">
            <p>
              Saya adalah developer yang menyukai ide yang sederhana, komunikasi yang jelas, dan produk yang benar-benar terasa berguna bagi orang lain.
            </p>
            <p>
              Saya bekerja di antaranya UI/UX, front-end engineering, dan prototyping produk, dengan fokus pada pengalaman yang cepat, modern, dan stabil di berbagai perangkat.
            </p>
          </div>
        </section>

        <section id="awards" className="border-t border-line py-16 md:py-24 dark:border-stone-800">
          <h2 className="mb-8 font-display text-2xl font-medium tracking-[-0.04em] text-ink dark:text-amber-50 md:text-3xl">
            Awards
          </h2>
          <div className="space-y-4">
            {awards.map((item) => (
              <div
                key={`${item.title}-${item.year}`}
                className="flex items-center justify-between gap-4 rounded-2xl border border-line px-5 py-4 dark:border-stone-800 dark:bg-stone-900/40"
              >
                <div>
                  <h3 className="font-display text-lg font-medium text-ink dark:text-amber-50">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-graphite dark:text-stone-300">
                    {item.organizer}
                  </p>
                </div>
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-graphite dark:text-stone-400">
                  {item.year}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section id="trainings" className="border-t border-line py-16 md:py-24 dark:border-stone-800">
          <h2 className="mb-8 font-display text-2xl font-medium tracking-[-0.04em] text-ink dark:text-amber-50 md:text-3xl">
            Trainings
          </h2>
          <div className="space-y-4">
            {trainings.map((item) => (
              <div
                key={`${item.title}-${item.year}`}
                className="flex items-center justify-between gap-4 rounded-2xl border border-line px-5 py-4 dark:border-stone-800 dark:bg-stone-900/40"
              >
                <div>
                  <h3 className="font-display text-lg font-medium text-ink dark:text-amber-50">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-graphite dark:text-stone-300">
                    {item.organizer}
                  </p>
                </div>
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-graphite dark:text-stone-400">
                  {item.year}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="border-t border-line py-16 md:py-24 dark:border-stone-800">
          <h2 className="font-display text-2xl font-medium tracking-[-0.04em] text-ink dark:text-amber-50 md:text-3xl">
            Let’s build something meaningful.
          </h2>
          <div className="mt-6 flex flex-wrap gap-5 text-sm text-graphite dark:text-stone-300">
            <a href="mailto:hello@muhamad.dev" className="transition-colors hover:text-ink dark:hover:text-white">
              hello@muhamad.dev
            </a>
            <a href="https://github.com" className="transition-colors hover:text-ink dark:hover:text-white">
              GitHub
            </a>
            <a href="https://linkedin.com" className="transition-colors hover:text-ink dark:hover:text-white">
              LinkedIn
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
