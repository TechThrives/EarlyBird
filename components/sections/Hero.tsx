"use client";

import React, { useMemo } from "react";
import Image from "next/image";
import { motion, Variants } from "motion/react";
import { heroDetails } from "@/lib/constants";
import WaitlistForm from "@/components/sections/WaitlistForm";

export default function Hero() {
  const BadgeIcon = heroDetails.badge.icon;

  const containerVariants: Variants = useMemo(
    () => ({
      hidden: {},
      visible: {
        transition: {
          staggerChildren: 0.15,
          delayChildren: 0.2,
        },
      },
    }),
    []
  );

  const itemVariants: Variants = useMemo(
    () => ({
      hidden: { y: 24, opacity: 0, scale: 0.98 },
      visible: {
        y: 0,
        opacity: 1,
        scale: 1,
        transition: {
          duration: 0.6,
          ease: [0.22, 1, 0.36, 1],
        },
      },
    }),
    []
  );

  return (
    <section
      id={heroDetails.sectionId}
      className="flex min-h-screen flex-col items-center justify-center text-center"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="flex w-full flex-col items-center px-4"
      >
        {/* Badge */}
        <motion.div
          variants={itemVariants}
          className="flex items-center gap-2 rounded-full border bg-card px-3 py-1.5 shadow-sm backdrop-blur"
        >
          <BadgeIcon className="text-primary size-4" />
          <p className="text-muted-foreground text-xs font-medium">
            {heroDetails.badge.text}
          </p>
        </motion.div>

        {/* Heading */}
        <motion.h1
          variants={itemVariants}
          className="mt-2 text-balance text-4xl font-semibold leading-tight sm:text-5xl md:text-6xl"
        >
          {heroDetails.title}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={itemVariants}
          className="mt-4 max-w-xl text-sm text-muted-foreground sm:text-base"
        >
          {heroDetails.subtitle}
        </motion.p>

        {/* Form */}
        <motion.div
          variants={itemVariants}
          className="mt-8 w-full max-w-md"
        >
          <WaitlistForm />
        </motion.div>

        {/* Social proof */}
        <motion.div
          variants={itemVariants}
          className="mt-6 flex items-center justify-center gap-3"
        >
          <div className="flex -space-x-2">
            {heroDetails.socialProof.images.map((src, i) => (
              <div
                key={src}
                className="relative size-7 overflow-hidden rounded-full border"
              >
                <Image
                  src={src}
                  alt={`User avatar ${i + 1}`}
                  fill
                  sizes="28px"
                  className="object-cover bg-primary"
                  unoptimized
                />
              </div>
            ))}
          </div>

          <p className="text-xs text-muted-foreground">
            {heroDetails.socialProof.text}
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}