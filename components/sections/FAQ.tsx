"use client";

import React, { useState } from "react";
import { IconCircleChevronDown  } from "@tabler/icons-react";
import { motion } from "motion/react";
import { faqDetails, faqs } from "@/lib/constants";
import { IFAQs } from "@/types";
import { IconHelp } from "@tabler/icons-react";

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const leftColumn = faqs.filter((_, i) => i % 2 === 0);
  const rightColumn = faqs.filter((_, i) => i % 2 === 1);

  const renderFaqItem = (faq: IFAQs, indexInOriginal: number) => {
    const isOpen = openIndex === indexInOriginal;

    return (
      <button
        onClick={() => setOpenIndex(isOpen ? null : indexInOriginal)}
        key={indexInOriginal}
        className="bg-card mb-4 w-full rounded-2xl border px-4 py-4 text-sm hover:cursor-pointer"
      >
        <div className="flex w-full items-center justify-between text-start">
          <p>{faq.question}</p>
          <div className={`${isOpen && "rotate-180"} transition-transform duration-300`}>
            <IconCircleChevronDown className="text-primary size-5" />
          </div>
        </div>

        <motion.div
          initial={false}
          animate={{
            height: isOpen ? "auto" : 0,
            opacity: isOpen ? 1 : 0,
          }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="text-muted-foreground overflow-hidden text-start"
        >
          <p className="mt-3 text-xs">{faq.answer}</p>
        </motion.div>
      </button>
    );
  };

  return (
    <section id={faqDetails.sectionId} className="flex flex-col py-24">
      <div className="flex bg-card items-center gap-2 self-start rounded-full border px-3 py-2">
        <IconHelp className="text-primary size-4" />
        <p className="text-muted-foreground text-xs font-medium">{faqDetails.sectionLabel}</p>
      </div>

      <div className="mt-10 flex w-full flex-col md:flex-row md:gap-4">
        <div className="flex w-full flex-col">{leftColumn.map((faq, i) => renderFaqItem(faq, i * 2))}</div>
        <div className="flex w-full flex-col">{rightColumn.map((faq, i) => renderFaqItem(faq, i * 2 + 1))}</div>
      </div>
    </section>
  );
}
