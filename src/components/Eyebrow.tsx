interface EyebrowProps {
  index: string
  label: string
}

/** Editorial section label: gold hairline + tracked uppercase + mono index. */
export default function Eyebrow({ index, label }: EyebrowProps) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-px w-8 bg-gold-500/70" />
      <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-400">
        {label}
      </span>
      <span className="font-mono text-[10px] text-gray-600">{index}</span>
    </div>
  )
}
