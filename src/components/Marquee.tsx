import type { IconType } from 'react-icons'
import {
  SiAmazonwebservices,
  SiDocker,
  SiFigma,
  SiFirebase,
  SiGit,
  SiGraphql,
  SiJest,
  SiLaravel,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPhp,
  SiPostgresql,
  SiReact,
  SiRedux,
  SiSocketdotio,
  SiTailwindcss,
  SiTypescript,
  SiVuedotjs,
} from 'react-icons/si'

// Official brand marks in their brand colours (dark marks lifted to white for contrast).
const brands: { name: string; Icon: IconType; color: string }[] = [
  { name: 'React', Icon: SiReact, color: '#61DAFB' },
  { name: 'Next.js', Icon: SiNextdotjs, color: '#0B0D17' },
  { name: 'TypeScript', Icon: SiTypescript, color: '#3178C6' },
  { name: 'Node.js', Icon: SiNodedotjs, color: '#5FA04E' },
  { name: 'Laravel', Icon: SiLaravel, color: '#FF2D20' },
  { name: 'PHP', Icon: SiPhp, color: '#8892BF' },
  { name: 'Vue.js', Icon: SiVuedotjs, color: '#4FC08D' },
  { name: 'Tailwind CSS', Icon: SiTailwindcss, color: '#38BDF8' },
  { name: 'PostgreSQL', Icon: SiPostgresql, color: '#5B9BD5' },
  { name: 'MySQL', Icon: SiMysql, color: '#4FA3C7' },
  { name: 'MongoDB', Icon: SiMongodb, color: '#47A248' },
  { name: 'GraphQL', Icon: SiGraphql, color: '#E10098' },
  { name: 'Redux', Icon: SiRedux, color: '#9B7FE6' },
  { name: 'Docker', Icon: SiDocker, color: '#2496ED' },
  { name: 'AWS', Icon: SiAmazonwebservices, color: '#FF9900' },
  { name: 'Firebase', Icon: SiFirebase, color: '#FFCA28' },
  { name: 'Socket.io', Icon: SiSocketdotio, color: '#0B0D17' },
  { name: 'Jest', Icon: SiJest, color: '#C21325' },
  { name: 'Git', Icon: SiGit, color: '#F05032' },
  { name: 'Figma', Icon: SiFigma, color: '#F24E1E' },
]

// Pure CSS marquee — server-rendered, zero client JS.
export default function Marquee() {
  const row = [...brands, ...brands]
  return (
    <div aria-label="Technologies I work with" className="relative border-y border-line bg-ink/70 py-5 backdrop-blur-sm">
      <div className="mask-fade-x flex overflow-hidden">
        <ul className="flex shrink-0 animate-marquee items-center gap-3 pr-3 hover:[animation-play-state:paused]">
          {row.map(({ name, Icon, color }, i) => (
            <li
              key={i}
              aria-hidden={i >= brands.length}
              className="group flex items-center gap-3 whitespace-nowrap rounded-2xl border border-line bg-fg/[0.02] py-2.5 pl-2.5 pr-5 transition-colors hover:border-fg/20 hover:bg-fg/[0.05]"
            >
              <span
                className="grid h-10 w-10 place-items-center rounded-xl border border-fg/[0.06] bg-ink"
                style={{ boxShadow: `inset 0 1px 0 rgba(255,255,255,0.06), 0 8px 24px -10px ${color}55` }}
              >
                <Icon aria-hidden className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" style={{ color }} />
              </span>
              <span className="text-base font-medium tracking-tight text-fg md:text-lg">{name}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
