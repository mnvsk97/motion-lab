/** Text that rolls to a duplicate on hover (letter-staggered). Parent needs `group`. */
export default function RollText({ text, className = '' }: { text: string; className?: string }) {
  return (
    <span className={`relative inline-flex overflow-hidden ${className}`} aria-label={text}>
      <span aria-hidden className="flex">
        {[...text].map((c, i) => (
          <span key={i} className="relative inline-block">
            <span
              className="inline-block transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-full group-focus-visible:-translate-y-full"
              style={{ transitionDelay: `${i * 18}ms` }}
            >
              {c === ' ' ? '\u00a0' : c}
            </span>
            <span
              className="absolute left-0 top-full inline-block transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-full group-focus-visible:-translate-y-full"
              style={{ transitionDelay: `${i * 18}ms` }}
            >
              {c === ' ' ? '\u00a0' : c}
            </span>
          </span>
        ))}
      </span>
    </span>
  )
}
