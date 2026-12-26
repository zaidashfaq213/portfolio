// Fixed, faded "box grid" behind every page — pure CSS, no JS.
const CELL = 72

// [column, row, tone] — a few filled cells for depth
const cells: [number, number, 'a' | 'b' | 'c'][] = [
  [2, 1, 'a'], [3, 2, 'c'], [7, 1, 'c'], [11, 3, 'a'], [12, 2, 'c'], [15, 1, 'b'], [17, 4, 'c'],
  [1, 5, 'c'], [5, 6, 'b'], [9, 5, 'c'], [14, 6, 'a'], [19, 2, 'c'], [20, 6, 'c'], [4, 9, 'a'],
  [16, 8, 'c'], [8, 9, 'c'], [18, 10, 'b'], [1, 11, 'c'], [12, 10, 'c'],
]
const tone = {
  a: 'bg-accent/[0.03] border-accent/[0.08]',
  b: 'bg-accent-2/[0.03] border-accent-2/[0.08]',
  c: 'bg-fg/[0.012] border-fg/[0.03]',
}

export default function SiteBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div
        className="absolute inset-0 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_0%,#000_10%,transparent_70%)]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgb(var(--fg) / 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgb(var(--fg) / 0.03) 1px, transparent 1px)',
          backgroundSize: `${CELL}px ${CELL}px`,
        }}
      >
        {cells.map(([c, r, t], i) => (
          <span
            key={i}
            className={`absolute border ${tone[t]}`}
            style={{ left: c * CELL, top: r * CELL, width: CELL + 1, height: CELL + 1 }}
          />
        ))}
      </div>
      <div
        className="absolute inset-0 [mask-image:radial-gradient(ellipse_90%_80%_at_50%_10%,#000_10%,transparent_75%)]"
        style={{
          backgroundImage: 'radial-gradient(rgb(var(--fg) / 0.09) 1px, transparent 1.2px)',
          backgroundSize: `${CELL / 3}px ${CELL / 3}px`,
          backgroundPosition: `${CELL / 6}px ${CELL / 6}px`,
          opacity: 0.6,
        }}
      />
      <div className="absolute -left-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-accent/[0.05] blur-3xl" />
      <div className="absolute -right-40 top-20 h-[30rem] w-[30rem] rounded-full bg-accent-2/[0.045] blur-3xl" />
      <div className="absolute left-1/3 top-[30rem] h-[26rem] w-[26rem] rounded-full bg-sky-400/[0.04] blur-3xl" />
    </div>
  )
}
