type Props = { index: string; children: React.ReactNode; aside?: React.ReactNode };

/** Cabecera de sección en mono. El número en rojo es el único acento de cada sección. */
export default function SectionLabel({ index, children, aside }: Props) {
  return (
    <div className="flex items-baseline justify-between border-t border-ink pt-3 font-mono text-[13px] uppercase tracking-wide">
      <span>
        <span className="text-accent">({index})</span> {children}
      </span>
      {aside && <span className="text-muted">{aside}</span>}
    </div>
  );
}
