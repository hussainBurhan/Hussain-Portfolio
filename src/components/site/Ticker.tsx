const ITEMS = ["RAG pipelines", "Multi-agent systems", "Computer vision", "FastAPI backends", "MLOps", "Shipping to prod"];

export function Ticker() {
  return (
    <div aria-hidden className="overflow-clip border-b-2 border-ink bg-lime py-2.5">
      <div className="ticker flex w-max">
        {[0, 1, 2, 3].map((copy) => (
          <ul key={copy} className="flex shrink-0 items-center">
            {ITEMS.map((item) => (
              <li key={item} className="flex items-center text-[13px] font-bold uppercase tracking-[0.08em]">
                <span className="px-6">{item}</span>
                <span className="ticker-spark inline-block">✳</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
