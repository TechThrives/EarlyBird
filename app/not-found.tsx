"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { IconError404, IconArrowLeft } from "@tabler/icons-react";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center">
      
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.7,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="flex max-w-xl flex-col items-center"
      >
        {/* Heading */}
        <h1 className="text-5xl font-semibold tracking-tight sm:text-6xl">
          Page not found
        </h1>

        {/* Description */}
        <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
          The page you’re looking for doesn’t exist, was moved, or never existed
          in the first place.
        </p>

        {/* CTA */}
        <div className="mt-8 flex items-center gap-3">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 bg-primary text-background font-medium p-3 text-sm rounded-full hover:opacity-90 transition-all duration-200 shadow-sm cursor-pointer"
          >
            <IconArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-1" />
            Back to Home
          </Link>
        </div>
      </motion.div>

      {/* Huge background text */}
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.05 }}
        transition={{ delay: 0.2 }}
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap text-[7rem] font-bold tracking-tight sm:text-[10rem] md:text-[14rem]"
      >
        404
      </motion.span>
    </main>
  );
}