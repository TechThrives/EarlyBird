import React from "react";
import { site } from "@/lib/constants";
import { footerDetails } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="relative mx-auto w-full max-w-4xl flex items-center justify-center mt-16 overflow-x-clip">
      <span
        aria-hidden="true"
        className="
          absolute left-1/2 bottom-15 md:bottom-6 z-0 whitespace-nowrap
          text-[4rem] sm:text-[5rem] md:text-[8rem] text-muted-foreground
          font-serif opacity-20
          -translate-x-1/2 transform
          transition-all duration-500 ease-in-out
          hover:text-primary hover:opacity-100 hover:-translate-y-8 hover:cursor-pointer
        "
      >
        {site.siteName}
      </span>
      <div className="bg-background text-muted-foreground z-10 flex h-24 w-full items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="flex w-full items-center justify-between text-sm">
          <p>{footerDetails.copyrightNotice}</p>
          <div className="flex items-center justify-center gap-2">
            {footerDetails.socialLinks.map((link, idx) => {
              const Icon = link.icon;
              return (
                <a
                  key={idx}
                  href={link.href}
                  target="_blank"
                  aria-label={link.label}
                  rel="noopener noreferrer"
                  className="hover:text-foreground text-primary duration-300 transition-colors"
                >
                  <Icon className="size-5 hover:cursor-pointer" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}