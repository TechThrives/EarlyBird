import z from "zod";

export const waitlistFormSchema = z.object({
  email: z.email("Email is required"),
  firstName: z.string().min(4, "First name must be at least 4 characters long"),
  lastName: z.string().min(4, "Last name must be at least 4 characters long"),
  businessType: z.enum(
    ["clinic", "salon", "gym", "medical", "restaurant", "realestate", "tuition", "other"],
    "Business type is required",
  ),
});
