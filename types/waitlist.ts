import { waitlistFormSchema } from "@/schemas/form";
import z from "zod";

export type WaitlistForm = z.infer<typeof waitlistFormSchema>;