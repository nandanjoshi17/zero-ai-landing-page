/**
 * FAQSection Component
 * Accordion-style FAQ with smooth animations
 */

import { useState } from "react";
import { ChevronDown } from "./SvgIcon";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    id: "1",
    question: "What is Zero AI?",
    answer:
      "Zero AI is an enterprise-grade data automation platform that enables organizations to build, deploy, and scale intelligent workflows without extensive coding. It combines secure infrastructure with intuitive automation tools.",
  },
  {
    id: "2",
    question: "How does the pricing work?",
    answer:
      "We offer three tiers: Starter, Professional, and Enterprise. Each tier includes different automation limits, analytics capabilities, and support levels. Annual billing provides a 20% discount. All plans include a 14-day free trial.",
  },
  {
    id: "3",
    question: "Is my data secure?",
    answer:
      "Yes. We implement end-to-end encryption, maintain SOC 2 Type II certification, and follow a zero-knowledge architecture. We're also compliant with GDPR, HIPAA, and other major regulations.",
  },
  {
    id: "4",
    question: "Can I integrate with my existing tools?",
    answer:
      "Absolutely. Our API and webhook support allow seamless integration with thousands of applications. Professional and Enterprise plans include custom integration support.",
  },
  {
    id: "5",
    question: "What kind of support do you offer?",
    answer:
      "Starter plans include email support. Professional plans get priority support. Enterprise customers receive 24/7 dedicated support with a dedicated account manager.",
  },
  {
    id: "6",
    question: "How do I get started?",
    answer:
      "Simply sign up for a free trial—no credit card required. You'll have immediate access to our visual workflow builder and can start creating automations within minutes.",
  },
];

export function FAQSection() {
  const [activeId, setActiveId] = useState<string | null>(null);

  const toggleFAQ = (id: string) => {
    setActiveId(activeId === id ? null : id);
  };

  return (
    <section id="faq" className="section-padding bg-gradient-to-b from-background to-secondary/5">
      <div className="container max-w-3xl">
        {/* Section header */}
        <div className="text-center mb-12">
          <h2 className="mb-4">Frequently Asked Questions</h2>
          <p className="text-lg text-muted-foreground">
            Find answers to common questions about Zero AI
          </p>
        </div>

        {/* FAQ items */}
        <div className="space-y-3">
          {FAQ_ITEMS.map((item, idx) => (
            <div
              key={item.id}
              className="border-2 border-border rounded-lg overflow-hidden transition-all duration-300"
              style={{
                animation: `fadeInUp 500ms ease-out ${idx * 50}ms forwards`,
                opacity: 0,
              }}
            >
              {/* FAQ header */}
              <button
                onClick={() => toggleFAQ(item.id)}
                className={`w-full px-6 py-4 flex items-center justify-between transition-all duration-300 ${
                  activeId === item.id
                    ? "bg-primary/10 border-b-2 border-primary"
                    : "bg-card hover:bg-card/80"
                }`}
              >
                <h3 className="text-left font-bold text-foreground">
                  {item.question}
                </h3>
                <ChevronDown
                  className={`w-5 h-5 flex-shrink-0 transition-transform duration-300 ${
                    activeId === item.id ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* FAQ content */}
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  activeId === item.id ? "max-h-96" : "max-h-0"
                }`}
              >
                <div className="px-6 py-4 bg-card/50 border-t border-border">
                  <p className="text-foreground leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-4">
            Still have questions?
          </p>
          <button className="px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-200 active:scale-95">
            Contact Support
          </button>
        </div>
      </div>
    </section>
  );
}
