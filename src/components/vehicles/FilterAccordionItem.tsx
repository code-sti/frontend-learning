import {
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
  } from "@/components/ui/accordion";

  interface FilterAccordionItemProps {
    value: string;
    title: string;
    children: React.ReactNode;
  }

  export default function FilterAccordionItem({ value, title, children }: FilterAccordionItemProps) {
    return (
      <AccordionItem value={value} className="border-b-0 bg-[#F7F7F7] px-3 rounded-lg">
        <AccordionTrigger className="text-sm font-semibold cursor-pointer">{title}</AccordionTrigger>
        <AccordionContent>{children}</AccordionContent>
      </AccordionItem>
    );
  }
