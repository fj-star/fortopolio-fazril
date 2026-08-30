import Photo4D from '@/components/Photo4D';

const projects = [
  {
    name: 'Nama Proyek Satu',
    stack: 'Next.js · PostgreSQL · Tailwind',
    desc: 'Deskripsi singkat masalah yang diselesaikan dan peran kamu di proyek ini.',
    href: '#',
  },
  {
    name: 'Nama Proyek Dua',
    stack: 'React Native · Firebase',
    desc: 'Deskripsi singkat masalah yang diselesaikan dan peran kamu di proyek ini.',
    href: '#',
  },
  {
    name: 'Nama Proyek Tiga',
    stack: 'Python · FastAPI · Docker',
    desc: 'Deskripsi singkat masalah yang diselesaikan dan peran kamu di proyek ini.',
    href: '#',
  },
];

const stack = [
  'JavaScript', 'TypeScript', 'React', 'Next.js', 'Node.js',
  'Python', 'SQL', 'Git', 'Docker', 'Tailwind CSS',
];

export default function Home() {
  return (
    <main className="max-w-5xl mx-auto px-6 md:px-10">
      {/* Nav */}
      <header className="flex items-center justify-between py-8 text-sm font-mono">
        <span className="text-ink">nama-kamu</span>
        <nav className="flex gap-6 text-graphite">
          <a href="#proyek" className="hover:text-ink transition-colors">proyek</a>
          <a href="#keahlian" className="hover:text-ink transition-colors">keahlian</a>
          <a href="#kontak" className="hover:text-ink transition-colors">kontak</a>
        </nav>
      </header>

      {/* Hero */}
      <section className="grid md:grid-cols-[1fr_320px] gap-10 md:gap-16 items-center py-12 md:py-20">
        <div>
          <p className="font-mono text-xs text-accent tracking-wide mb-4">
            SOFTWARE ENGINEER
          </p>
          <h1 className="font-display text-4xl md:text-6xl font-medium leading-[1.05] tracking-tight text-ink">
            Halo, saya Nama Kamu.
            <br />
            Saya membangun produk digital.
          </h1>
          <p className="mt-6 text-graphite text-base md:text-lg max-w-md">
            Fokus pada web dan aplikasi yang cepat, rapi, dan mudah dipakai —
            dari ide sampai rilis.
          </p>
          <div className="mt-8 flex gap-4">
            <a
              href="#proyek"
              className="inline-flex items-center px-5 py-2.5 rounded-full bg-ink text-paper text-sm font-medium hover:bg-accent transition-colors"
            >
              Lihat proyek
            </a>
            <a
              href="#kontak"
              className="inline-flex items-center px-5 py-2.5 rounded-full border border-line text-sm font-medium hover:border-ink transition-colors"
            >
              Hubungi saya
            </a>
          </div>
        </div>

        <Photo4D />
      </section>

      {/* Projects */}
      <section id="proyek" className="py-16 md:py-24 border-t border-line">
        <h2 className="font-display text-2xl md:text-3xl font-medium mb-10">
          Proyek
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((p) => (
            <a
              key={p.name}
              href={p.href}
              className="group block rounded-xl border border-line p-6 hover:border-ink transition-colors"
            >
              <h3 className="font-display text-lg font-medium mb-1 group-hover:text-accent transition-colors">
                {p.name}
              </h3>
              <p className="font-mono text-xs text-graphite mb-3">{p.stack}</p>
              <p className="text-sm text-graphite">{p.desc}</p>
            </a>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section id="keahlian" className="py-16 md:py-24 border-t border-line">
        <h2 className="font-display text-2xl md:text-3xl font-medium mb-8">
          Keahlian
        </h2>
        <div className="flex flex-wrap gap-2">
          {stack.map((s) => (
            <span
              key={s}
              className="px-3 py-1.5 rounded-full border border-line text-sm font-mono text-graphite"
            >
              {s}
            </span>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="kontak" className="py-16 md:py-24 border-t border-line">
        <h2 className="font-display text-2xl md:text-3xl font-medium mb-4">
          Mari berkolaborasi
        </h2>
        <p className="text-graphite max-w-md mb-8">
          Terbuka untuk peluang kerja, proyek freelance, atau sekadar
          ngobrol soal teknologi.
        </p>
        <a
          href="mailto:emailkamu@gmail.com"
          className="inline-flex items-center px-5 py-2.5 rounded-full bg-ink text-paper text-sm font-medium hover:bg-accent transition-colors"
        >
          emailkamu@gmail.com
        </a>
        <div className="mt-6 flex gap-5 font-mono text-sm text-graphite">
          <a href="#" className="hover:text-ink transition-colors">GitHub</a>
          <a href="#" className="hover:text-ink transition-colors">LinkedIn</a>
          <a href="#" className="hover:text-ink transition-colors">Twitter</a>
        </div>
      </section>

      <footer className="py-10 text-xs font-mono text-graphite border-t border-line">
        © {new Date().getFullYear()} Nama Kamu.
      </footer>
    </main>
  );
}
