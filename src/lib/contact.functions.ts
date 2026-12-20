import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const DemoSubmissionSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  phone: z.string().min(1, "Phone is required"),
  email: z.string().email("Valid email is required"),
  businessName: z.string().optional(),
  website: z.string().optional(),
  timeframe: z.string().min(1, "Project timeframe is required"),
  goals: z.array(z.string()).min(1, "Please select at least one primary goal"),
  goalsOtherText: z.string().optional(),
  businessType: z.string().min(1, "Business type is required"),
  budget: z.string().min(1, "Monthly budget is required"),
  additionalInfo: z.string().optional(),
  submittedAt: z.string().optional(),
});

export type DemoSubmissionData = z.infer<typeof DemoSubmissionSchema>;

export const submitDemoRequest = createServerFn({ method: "POST" })
  .validator((data) => DemoSubmissionSchema.parse(data))
  .handler(async ({ data }) => {
    const webhookUrl =
      process.env["CRM_WEBHOOK_URL"] ||
      process.env["DEMO_WEBHOOK_URL"] ||
      process.env["WEBHOOK_URL"];

    if (webhookUrl) {
      try {
        const response = await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...data,
            source: "AutomateMe Website - Book Demo Form",
            submittedAt: data.submittedAt || new Date().toISOString(),
          }),
        });

        if (!response.ok) {
          console.warn("CRM webhook responded with status", response.status);
        }
      } catch (err) {
        console.error("Failed to post to CRM webhook:", err);
      }
    } else {
      console.info("Demo request received (no webhook configured yet):", {
        name: `${data.firstName} ${data.lastName}`,
        email: data.email,
        phone: data.phone,
        goals: data.goals,
      });
    }

    return { success: true };
  });
