"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner";
import confetti from "canvas-confetti";
import { useForm } from "@tanstack/react-form";
import { useMutation } from "@tanstack/react-query";
import {
  IconStethoscope,
  IconScissors,
  IconBarbell,
  IconPill,
  IconToolsKitchen2,
  IconBuilding,
  IconSchool,
  IconBriefcase,
  IconCheck,
} from "@tabler/icons-react";
import { waitlistFormSchema } from "@/schemas/form";
import { WaitlistForm as WaitlistFormType } from "@/types/waitlist";
import { ApiResponse } from "@/types/common";
import { cn } from "@/lib/utils";

const BUSINESS_TYPES = [
  { value: "clinic", label: "Clinic", icon: IconStethoscope },
  { value: "salon", label: "Salon", icon: IconScissors },
  { value: "gym", label: "Gym", icon: IconBarbell },
  { value: "medical", label: "Medical Store", icon: IconPill },
  { value: "restaurant", label: "Restaurant", icon: IconToolsKitchen2 },
  { value: "realestate", label: "Real Estate", icon: IconBuilding },
  { value: "tuition", label: "Tuition", icon: IconSchool },
  { value: "other", label: "Other", icon: IconBriefcase },
] as const;

type BusinessType = (typeof BUSINESS_TYPES)[number]["value"];
const STEPS = ["email", "firstName", "lastName", "business"] as const;
type Step = (typeof STEPS)[number];

export default function WaitlistForm() {
  const [step, setStep] = useState<Step>("email");
  const [success, setSuccess] = useState(false);

  const currentIndex = STEPS.indexOf(step);

  const form = useForm({
    defaultValues: { email: "", firstName: "", lastName: "", businessType: "" as BusinessType },
    onSubmit: async ({ value }) => {
      if (step === "email") {
        setStep("firstName");
        return;
      }
      if (step === "firstName") {
        setStep("lastName");
        return;
      }
      if (step === "lastName") {
        setStep("business");
        return;
      }
      if (step === "business") {
        mutation.mutateAsync(value);
      }
    },
  });

  const mutation = useMutation({
    mutationFn: async (value: WaitlistFormType): Promise<ApiResponse<WaitlistFormType | null>> => {
      const res = await fetch("/api/join-waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(value),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "An error occurred");
      return data;
    },
    onSuccess: (data) => {
      setSuccess(true);

      const duration = 5000;
      const animationEnd = Date.now() + duration;
      const defaults = {
        startVelocity: 30,
        spread: 360,
        ticks: 60,
        zIndex: 0,
        colors: ["#1D6348", "#C4622D", "#F0C040", "#E8E0D0", "#2E8B5F"],
      };
      const rand = (min: number, max: number) => Math.random() * (max - min) + min;

      const interval = window.setInterval(() => {
        const timeLeft = animationEnd - Date.now();
        if (timeLeft <= 0) return clearInterval(interval);
        const particleCount = 50 * (timeLeft / duration);
        confetti({ ...defaults, particleCount, origin: { x: rand(0.1, 0.3), y: Math.random() - 0.2 } });
        confetti({ ...defaults, particleCount, origin: { x: rand(0.7, 0.9), y: Math.random() - 0.2 } });
      }, 250);

      toast.success(data.message, {
        description: "We'll notify you as soon as we launch.",
      });
    },
    onError: (error: Error) => toast.error(error.message),
  });

  /* ── Success state ── */
  if (success) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 22 }}
        className="w-full max-w-md mx-auto p-6 bg-accent/40 border border-primary/20 rounded-2xl text-center space-y-3 backdrop-blur-sm"
      >
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [1, 0.85, 1],
          }}
          transition={{
            duration: 1.8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 border border-primary/20"
        >
          <IconCheck className="size-6 text-primary" />
        </motion.div>
        <p className="text-foreground font-semibold text-base">You're officially on the waitlist! 🎉</p>
        <p className="text-muted-foreground text-sm px-4">
          Sit tight — launch day gossip will arrive straight to your inbox. ✨
        </p>
      </motion.div>
    );
  }

  const inputRowClass =
    "bg-input/80 backdrop-blur-sm focus:bg-card border border-border/50 focus:border-primary/50 text-foreground h-14 w-full rounded-full px-6 text-sm outline-none transition-all duration-300";

  const submitBtnClass =
    "absolute right-1.5 top-1.5 bottom-1.5 bg-primary text-background font-medium px-5 text-sm rounded-full hover:opacity-90 transition-all duration-200 shadow-sm cursor-pointer";

  return (
    <div className="w-full max-w-md mx-auto space-y-4">
      {/* Step indicator */}
      <div className="flex items-center justify-center gap-2">
        {STEPS.map((s, idx) => (
          <motion.div
            key={s}
            animate={{
              width: s === step ? "1.5rem" : "0.5rem",
              backgroundColor:
                idx < currentIndex
                  ? "var(--color-primary)"
                  : s === step
                    ? "var(--color-primary)"
                    : "var(--color-border)",
              opacity: idx < currentIndex ? 0.5 : 1,
            }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="h-1.5 rounded-full"
          />
        ))}
      </div>

      {/* Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          e.stopPropagation();
          form.handleSubmit();
        }}
      >
        <AnimatePresence mode="wait">
          {/* Step 1 — Email */}
          {step === "email" && (
            <motion.div
              key="email"
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
            >
              <form.Field
                name="email"
                validators={{ onChange: waitlistFormSchema.shape.email }}
                children={(field) => (
                  <div className="flex flex-col gap-1.5">
                    <div className="relative">
                      <input
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                        type="text"
                        placeholder="john.doe@me.com"
                        className={`${inputRowClass} pr-36`}
                        disabled={mutation.isPending}
                        autoFocus
                      />
                      <button type="submit" className={submitBtnClass}>
                        Next
                      </button>
                    </div>

                    {/* In-flow error — never floats */}
                    {field.state.meta.errors.length > 0 && (
                      <span className="text-sm text-destructive pl-5">{field.state.meta.errors[0]?.message}</span>
                    )}
                  </div>
                )}
              />
            </motion.div>
          )}

          {/* Step 2 — First name */}
          {step === "firstName" && (
            <motion.div
              key="firstName"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
            >
              <form.Field
                name="firstName"
                validators={{ onChange: waitlistFormSchema.shape.firstName }}
                children={(field) => (
                  <div className="flex flex-col gap-1.5">
                    <div className="relative">
                      <input
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                        type="text"
                        placeholder="John"
                        className={`${inputRowClass} pr-32`}
                        disabled={mutation.isPending}
                        autoFocus
                      />
                      <button type="submit" className={submitBtnClass}>
                        Next
                      </button>
                    </div>

                    {/* In-flow error */}
                    {field.state.meta.errors.length > 0 && (
                      <span className="text-sm text-destructive pl-5">{field.state.meta.errors[0]?.message}</span>
                    )}
                  </div>
                )}
              />
            </motion.div>
          )}

          {/* Step 3 — Last name */}
          {step === "lastName" && (
            <motion.div
              key="lastName"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
            >
              <form.Field
                name="lastName"
                validators={{ onChange: waitlistFormSchema.shape.lastName }}
                children={(field) => (
                  <div className="flex flex-col gap-1.5">
                    <div className="relative">
                      <input
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                        type="text"
                        placeholder="Doe"
                        className={`${inputRowClass} pr-32`}
                        disabled={mutation.isPending}
                        autoFocus
                      />
                      <button type="submit" className={submitBtnClass}>
                        Next
                      </button>
                    </div>

                    {/* In-flow error */}
                    {field.state.meta.errors.length > 0 && (
                      <span className="text-sm text-destructive pl-5">{field.state.meta.errors[0]?.message}</span>
                    )}
                  </div>
                )}
              />
            </motion.div>
          )}

          {/* Step 4 — Business type */}
          {step === "business" && (
            <motion.div
              key="business"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="space-y-4"
            >
              <p className="text-center text-sm text-muted-foreground">What kind of business are you in?</p>

              <form.Field name="businessType">
                {(field) => {
                  return (
                    <>
                      <div className="grid grid-cols-4 gap-2">
                        {BUSINESS_TYPES.map(({ value, label, icon: Icon }) => {
                          const isSelected = field.state.value === value;
                          return (
                            <motion.button
                              key={value}
                              type="button"
                              whileTap={{ scale: 0.94 }}
                              onClick={() => field.handleChange(value)}
                              className={cn(
                                "relative flex flex-col items-center justify-center gap-1.5",
                                "rounded-2xl border p-3 text-center transition-all duration-200 cursor-pointer",
                                isSelected
                                  ? "border-primary/60 bg-primary/10 text-primary shadow-sm"
                                  : "border-border/50 bg-input/40 text-muted-foreground hover:border-primary/30 hover:bg-accent/50 hover:text-foreground",
                              )}
                            >
                              {isSelected && (
                                <motion.div
                                  layoutId="business-selected"
                                  className="absolute inset-0 rounded-2xl bg-primary/8 border border-primary/40"
                                  transition={{ type: "spring", stiffness: 300, damping: 28 }}
                                />
                              )}
                              <Icon className="size-5 relative z-10" />
                              <span className="text-xs font-medium leading-tight relative z-10">{label}</span>
                            </motion.button>
                          );
                        })}
                      </div>

                      <button
                        type="submit"
                        disabled={!field.state.value || mutation.isPending}
                        className="w-full h-12 bg-primary text-primary-foreground font-medium text-sm rounded-full hover:opacity-90 transition-all duration-200 shadow-sm disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                      >
                        {mutation.isPending ? (
                          <span className="flex items-center justify-center gap-2">
                            <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                              <circle
                                className="opacity-25"
                                cx="12"
                                cy="12"
                                r="10"
                                stroke="currentColor"
                                strokeWidth="4"
                              />
                              <path
                                className="opacity-75"
                                fill="currentColor"
                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                              />
                            </svg>
                            Joining...
                          </span>
                        ) : (
                          "Join Waitlist 🚀"
                        )}
                      </button>
                    </>
                  );
                }}
              </form.Field>
            </motion.div>
          )}
        </AnimatePresence>
      </form>

      {/* Back button */}
      {step !== "email" && !mutation.isPending && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          type="button"
          onClick={() => setStep(STEPS[currentIndex - 1])}
          className="mx-auto flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors duration-200 cursor-pointer"
        >
          Back
        </motion.button>
      )}
    </div>
  );
}
