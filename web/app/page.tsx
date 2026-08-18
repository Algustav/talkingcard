import { cards } from "./lib/cards-data.js";
import { CardLibrary } from "./CardLibrary";

export default function Home() {
  const ordered=[...cards].sort((a,b)=>b.date.localeCompare(a.date)||b.id-a.id||a.slug.localeCompare(b.slug));
  return <main className="page"><header><span className="eyebrow">THINKING IN PUBLIC</span><h1>午间 Talk</h1><p>把值得反复想的观点，留在一处。</p><small>{cards.length} 张公开卡片</small></header><CardLibrary cards={ordered}/></main>;
}
