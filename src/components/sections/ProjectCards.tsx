"use client";

import { useState, type ReactNode } from "react";

type Card = {
  id: string;
  name: string;
  summary: ReactNode;
  details: ReactNode;
};

export default function ProjectCards({ cards }: { cards: Card[] }) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {cards.map((card) => {
        const expanded = expandedId === card.id;
        return (
          <div key={card.id} className="card relative">
            {card.summary}
            <button
              className="absolute top-6 right-6 size-11 text-2xl text-blue-400 hover:text-blue-200 transition-colors cursor-pointer "
              onClick={() => setExpandedId(expanded ? null : card.id)}
              aria-expanded={expanded}
              aria-controls={card.id + "-details"}
              aria-label={`${expanded ? "Collapse" : "Expand"} ${card.name}`}
            >
              {expanded ? "−" : "+"}
            </button>
            <div id={card.id + "-details"} hidden={!expanded}>
              {expanded && card.details}
            </div>
          </div>
        );
      })}
    </div>
  );
}
