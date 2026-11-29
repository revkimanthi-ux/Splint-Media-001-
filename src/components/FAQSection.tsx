import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

export interface FAQItem {
  question: string;
  answer: string;
  category?: string;
}

interface FAQSectionProps {
  title?: string;
  subtitle?: string;
  faqs: FAQItem[];
  idPrefix?: string;
}

export function generateFAQSchema(faqs: FAQItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };
}

export default function FAQSection({
  title = "Frequently Asked Questions",
  subtitle = "Get quick answers regarding music production, IT & computer solutions, equipment sales, sound system hire, live recording, and event production at SPLINT MEDIA.",
  faqs,
  idPrefix = "faq"
}: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section aria-labelledby={`${idPrefix}-heading`} className="w-full py-12 md:py-16 px-4 md:px-12 bg-[#080B10] border-t border-b border-white/10">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#168BFF]/15 border border-[#168BFF]/40 text-[#39A1FF] text-xs font-bold uppercase tracking-wider mb-3">
            <HelpCircle size={14} />
            <span>SPLINT MEDIA Knowledge Base</span>
          </div>
          <h2 id={`${idPrefix}-heading`} className="text-2xl md:text-3xl font-extrabold text-white tracking-wide">
            {title}
          </h2>
          {subtitle && (
            <p className="text-sm text-[#E8EDF4]/75 max-w-2xl mx-auto mt-2 font-light leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const questionId = `${idPrefix}-q-${index}`;
            const answerId = `${idPrefix}-a-${index}`;

            return (
              <div
                key={index}
                className={`border transition-all duration-300 rounded-lg overflow-hidden ${
                  isOpen ? "bg-[#111722] border-[#168BFF]/60 shadow-lg shadow-[#168BFF]/10" : "bg-[#111722]/70 border-white/10 hover:border-[#39A1FF]/40"
                }`}
              >
                <button
                  id={questionId}
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  onClick={() => toggleFAQ(index)}
                  className="w-full text-left p-4 md:p-5 flex items-center justify-between gap-4 text-white font-semibold text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-[#168BFF]/60 rounded-lg transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-3">
                    <span className="text-[#39A1FF] font-mono text-xs md:text-sm font-bold">Q{index + 1}.</span>
                    <span>{faq.question}</span>
                  </span>
                  <ChevronDown
                    size={18}
                    className={`text-[#39A1FF] flex-shrink-0 transition-transform duration-300 ${
                      isOpen ? "transform rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div
                    id={answerId}
                    role="region"
                    aria-labelledby={questionId}
                    className="px-4 md:px-5 pb-5 text-xs md:text-sm text-[#E8EDF4]/85 leading-relaxed border-t border-white/10 pt-3 font-light"
                  >
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
