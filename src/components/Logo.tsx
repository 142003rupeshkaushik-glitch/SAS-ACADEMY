/**
 * Temporary typographic logo.
 * TODO(SAS Academy): replace with the official logo file when supplied.
 */
export function Logo({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const main = tone === 'dark' ? 'text-blue' : 'text-ivory'
  const sub = tone === 'dark' ? 'text-brown/75' : 'text-ivory/70'
  return (
    <span className="inline-flex items-center gap-3">
      <span
        className={`relative grid h-11 w-11 place-items-center rounded-[14px] ${tone === 'dark' ? 'bg-blue text-ivory' : 'bg-ivory text-blue'}`}
        aria-hidden="true"
      >
        <span className="font-serif text-[17px] leading-none tracking-tight">SAS</span>
        <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-coral ring-2 ring-ivory" />
      </span>
      <span className="flex flex-col leading-none">
        <span className={`font-serif text-[24px] tracking-tight ${main}`}>SAS</span>
        <span className={`mt-1 text-[10.5px] font-semibold tracking-[0.32em] ${sub}`}>ACADEMY</span>
      </span>
    </span>
  )
}
