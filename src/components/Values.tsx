import { values } from '@/lib/data'
import { Reveal, SectionHeader } from './ui/motion'

const principles = ['Quality first', 'Collaborative spirit', 'Continuous learning', 'On-time delivery']

export default function Values() {
  return (
    <section className="relative py-28 md:py-40">
      <div className="container grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeader eyebrow="Approach" title="How I" accent="work." />
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-sm leading-relaxed text-fg-muted">
                The principles behind every project and client conversation — so you always know what to expect.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <ul className="mt-10 flex flex-wrap gap-2">
                {principles.map((p) => (
                  <li key={p} className="rounded-full bg-accent-soft px-3 py-1.5 text-xs text-accent">
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>

        <ol className="self-start border-b border-line lg:col-span-7">
          {values.map((v, i) => (
            <Reveal as="li" key={v.title} delay={i * 0.06}>
              <div className="group relative overflow-hidden border-t border-line py-10 md:py-12">
                <span
                  aria-hidden
                  className="absolute inset-0 origin-bottom scale-y-0 bg-fg/[0.03] transition-transform duration-500 ease-out group-hover:scale-y-100"
                />
                <div className="relative grid grid-cols-[3rem_1fr] gap-4 md:grid-cols-[5rem_1fr]">
                  <span className="font-mono text-sm text-fg-faint transition-colors group-hover:text-accent">
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className="text-2xl font-medium tracking-tight transition-transform duration-500 group-hover:translate-x-2 md:text-3xl">
                      {v.title}
                    </h3>
                    <p className="mt-3 max-w-lg leading-relaxed text-fg-muted">{v.text}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
