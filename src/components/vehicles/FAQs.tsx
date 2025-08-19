"use client";

import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQsProps {
  title?: string;
  items: FAQItem[];
}

export function FAQs({ title = "Frequently Asked Questions", items }: FAQsProps) {
  return (
    <div>
      <h3 className="mb-4 tracking-wider text-3xl">{title}</h3>
      <Accordion type="single" collapsible className="w-full border-b border-t">
        {items.map((faq, idx) => (
          <AccordionItem key={idx} value={`faq-${idx}`} className="tracking-wider py-1">
            <AccordionTrigger className="font-normal uppercase cursor-pointer">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent className="font-light">
              {faq.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
