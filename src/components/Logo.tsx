/** Brand mark: champagne-gold tile with a terminal prompt glyph. */
export function LogoMark({ size = 32 }: { size?: number }) {
  return (
    <span
      className="flex shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-gold-200 via-gold-400 to-gold-600 shadow-lg shadow-gold-500/25"
      style={{ width: size, height: size }}
    >
      <span className="font-mono text-[0.75em] font-bold leading-none text-ink-950">&gt;_</span>
    </span>
  )
}
