"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";

export function FAQAccordion({ faqs }: { faqs: { question: string; answer: string }[] }) {
  const [open, setOpen] = useState(0);

  return (
    <div className="grid gap-4">
      {faqs.map((faq, index) => (
        <div key={faq.question} className="premium-border rounded-2xl">
          <button
            className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-white"
            type="button"
            aria-expanded={open === index}
            onClick={() => setOpen(open === index ? -1 : index)}
          >
            {faq.question}
            <ChevronDown className={`h-5 w-5 shrink-0 text-cyan transition ${open === index ? "rotate-180" : ""}`} />
          </button>
          {open === index ? <p className="px-5 pb-5 leading-7 text-slate-400">{faq.answer}</p> : null}
        </div>
      ))}
    </div>
  );
}
