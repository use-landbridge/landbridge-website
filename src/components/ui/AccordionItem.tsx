"use client";

import { useState } from "react";
import { faCaretDown, faCaretUp } from "@fortawesome/free-solid-svg-icons";
import Icon from "@/components/ui/Icon";

interface AccordionItemProps {
  question: string;
  answer: string;
  defaultOpen?: boolean;
}

export default function AccordionItem({
  question,
  answer,
  defaultOpen = false,
}: AccordionItemProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="overflow-hidden rounded-[10px]">
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className={`flex min-h-[59px] w-full cursor-pointer items-center justify-between gap-4 px-[15px] py-3 text-left font-body text-lg font-medium text-white transition-colors lg:text-xl ${
          open ? "bg-row-open" : "bg-row"
        }`}
      >
        {question}
        <Icon
          icon={open ? faCaretUp : faCaretDown}
          className="h-4 shrink-0"
        />
      </button>
      {open && (
        <p className="bg-white px-[15px] py-4 font-body text-lg font-light leading-[27px] text-bg-primary">
          {answer}
        </p>
      )}
    </div>
  );
}
