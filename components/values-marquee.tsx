import { LeafIcon } from "./icons";

function ValuesGroup() {
  return (
    <div className="values-group">
      <span>EMAGRECIMENTO COM ESTRATÉGIA</span><LeafIcon />
      <span>DIETA ADAPTADA À ROTINA</span><LeafIcon />
      <span>JOÃO PESSOA E ON-LINE</span><LeafIcon />
    </div>
  );
}

export function ValuesMarquee() {
  return (
    <div className="values-strip" aria-hidden="true" data-motion-zone>
      <div className="values-track" aria-hidden="true">
        <ValuesGroup />
        <ValuesGroup />
      </div>
    </div>
  );
}
