"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { IconSun, IconMoon } from "@tabler/icons-react";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "motion/react";
import { site } from "@/lib/constants";

export default function Navbar() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = () => {
    setTheme(resolvedTheme === "light" ? "dark" : "light");
  };

  const isDark = resolvedTheme === "dark";
  const logoSrc = mounted
    ? isDark
      ? site.logos.dark
      : site.logos.light
    : site.logos.light;

  return (
    <motion.div
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 260, damping: 28, delay: 0.1 }}
      className="fixed top-5 inset-x-4 z-50 mx-auto flex max-w-xs items-center justify-between rounded-full border bg-card p-2 shadow-sm"
      style={{
        width: scrolled ? "12rem" : "16rem",
        transition: "width 0.35s cubic-bezier(0.4,0,0.2,1)",
      }}
    >
      {/* Left: logo + name */}
      <div className="flex min-w-0 items-center gap-2 ml-3">
        <div className="relative shrink-0">
          {mounted && (
            <Image
              src={logoSrc}
              alt={`${site.siteName} logo`}
              width={28}
              height={28}
              priority
              className="object-contain"
            />
          )}
        </div>

        <motion.span
          animate={{
            opacity: scrolled ? 0 : 1,
            x: scrolled ? -6 : 0,
            width: scrolled ? 0 : "auto",
          }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="overflow-hidden whitespace-nowrap text-lg font-semibold tracking-tight text-foreground ml-2"
        >
          {site.siteName}
        </motion.span>
      </div>

      {/* Right: theme toggle */}
      <motion.button
        onClick={toggleTheme}
        aria-label="Toggle dark/light theme"
        whileTap={{ scale: 0.9 }}
        whileHover={{ scale: 1.05 }}
        className="relative flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border bg-accent transition-colors duration-300 hover:bg-muted"
      >
        <AnimatePresence mode="wait" initial={false}>
          {mounted && (
            <motion.div
              key={resolvedTheme}
              initial={{ rotate: isDark ? -90 : 90, opacity: 0, scale: 0.8 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              exit={{ rotate: isDark ? 90 : -90, opacity: 0, scale: 0.8 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              {isDark ? (
                <IconMoon className="size-4 text-muted-foreground" />
              ) : (
                <IconSun className="size-4 text-muted-foreground" />
              )}
            </motion.div>
          )}
        </AnimatePresence>
        <span className="sr-only">Toggle theme</span>
      </motion.button>
    </motion.div>
  );
}