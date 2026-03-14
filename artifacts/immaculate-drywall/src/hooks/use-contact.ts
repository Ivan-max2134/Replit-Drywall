import { useMutation } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";

export interface ContactFormInput {
  name: string;
  phone: string;
  email: string;
  description: string;
  website?: string;
}

const API_KEY = import.meta.env.VITE_API_KEY as string | undefined;

/**
 * Submits the contact form to the secure API endpoint.
 *
 * Security measures applied here:
 *  - X-Api-Key header authenticates the request to the backend
 *  - Content-Type is explicitly set to prevent MIME sniffing issues
 *  - Response is strictly parsed — any non-2xx triggers the error handler
 */
async function submitContact(data: ContactFormInput): Promise<{ success: boolean; message: string; id: number }> {
  const res = await fetch("/api/contact", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(API_KEY ? { "X-Api-Key": API_KEY } : {}),
    },
    body: JSON.stringify(data),
  });

  if (res.status === 429) {
    throw new Error("RATE_LIMITED");
  }

  if (res.status === 401) {
    throw new Error("UNAUTHORIZED");
  }

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error((body as { message?: string }).message ?? "Submission failed");
  }

  return res.json();
}

export function useSubmitContact() {
  const { toast } = useToast();

  return useMutation({
    mutationFn: submitContact,
    onSuccess: () => {
      toast({
        title: "Request Sent Successfully",
        description: "We've received your estimate request. Our team will contact you within 24 hours.",
      });
    },
    onError: (err: Error) => {
      if (err.message === "RATE_LIMITED") {
        toast({
          variant: "destructive",
          title: "Too Many Requests",
          description: "You've submitted too many requests. Please wait 15 minutes before trying again.",
        });
        return;
      }
      toast({
        variant: "destructive",
        title: "Submission Failed",
        description: "There was a problem sending your request. Please try calling us directly at (720) 885-2838.",
      });
    },
  });
}
