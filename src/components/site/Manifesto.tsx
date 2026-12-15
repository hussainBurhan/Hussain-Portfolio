export function Manifesto({ intro }: { intro: string }) {
  return (
    <section aria-labelledby="manifesto-title" className="gutter bg-ink py-24 text-cream md:py-28">
      <p className="note">{"// "}manifesto</p>
      <h2 id="manifesto-title" className="display mt-8 text-[clamp(34px,9.6vw,130px)] leading-[1.14] tracking-[-0.015em]">
        <span className="reveal block">
          I build <mark className="mark bg-lime">RAG.</mark>
        </span>{" "}
        <span className="reveal block [--delay:0.08s]">
          I build <mark className="mark bg-mint">agents.</mark>
        </span>{" "}
        <span className="reveal block [--delay:0.16s]">
          I ship <mark className="mark bg-gold">to prod.</mark>
        </span>
      </h2>
      <p className="reveal mt-12 max-w-[37em] leading-[1.7]">{intro}</p>
    </section>
  );
}
