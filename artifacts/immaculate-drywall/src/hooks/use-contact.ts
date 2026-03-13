import { useMutation } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";

export interface ContactFormInput {
  name: string;
  phone: string;
  email: string;
  description: string;
}

export function useSubmitContact() {
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: ContactFormInput) => {
      // Simulate network latency for the frontend-only site
      await new Promise(resolve => setTimeout(resolve, 1500));
      return { success: true, message: "Contact saved" };
    },
    onSuccess: () => {
      toast({
        title: "Request Sent Successfully",
        description: "We've received your request and our team will contact you shortly.",
      });
    },
    onError: () => {
      toast({
        variant: "destructive",
        title: "Submission Failed",
        description: "There was a problem sending your request. Please try calling us instead.",
      });
    }
  });
}
