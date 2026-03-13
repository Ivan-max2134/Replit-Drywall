import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useSubmitContact, type ContactFormInput } from "@/hooks/use-contact";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin, UploadCloud, Loader2, CircleDollarSign, Camera, Clock } from "lucide-react";
import { motion } from "framer-motion";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  email: z.string().email("Please enter a valid email address"),
  description: z.string().min(10, "Please provide more details about your project"),
});

export default function Contact() {
  const form = useForm<ContactFormInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      description: ""
    }
  });

  const mutation = useSubmitContact();

  const onSubmit = (data: ContactFormInput) => {
    mutation.mutate(data, {
      onSuccess: () => {
        form.reset();
      }
    });
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Page Header */}
      <div className="bg-primary py-16 md:py-24 border-b border-border/50 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay bg-[url('https://pixabay.com/get/g62ee173caa7fcde5644aa14a246cee81ac547abbd77a2c285e9b0c94cd4bc466a801f8484ebb4ee96247357873eb688bce90953164dddac9ae411dd79625c9d3_1280.jpg')] bg-cover"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 tracking-tight">Contact Us</h1>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto">
            Ready to get started? Fill out the form below or give us a call for a free estimate on your drywall repair project.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 md:mt-16">
        <div className="grid lg:grid-cols-3 gap-12">
          
          {/* Contact Information */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1 space-y-8"
          >
            <div className="bg-card border border-border p-8 rounded-2xl shadow-sm">
              <h3 className="font-display text-2xl font-bold text-primary mb-8">Get In Touch</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground">Phone</h4>
                    <p className="text-muted-foreground mt-1 mb-2">(720) 885-2838</p>
                    <a href="tel:+17208852838" className="text-accent font-medium text-sm hover:underline">Call us now</a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground">Email</h4>
                    <p className="text-muted-foreground mt-1 mb-2">immaculate.drywall.llc@gmail.com</p>
                    <a href="mailto:immaculate.drywall.llc@gmail.com" className="text-accent font-medium text-sm hover:underline">Send an email</a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground">Service Areas</h4>
                    <p className="text-muted-foreground mt-1">Based in Lehi, Utah<br/>Serving Utah County<br/>& Salt Lake County</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-card border border-border p-8 rounded-2xl shadow-sm">
              <h3 className="font-display font-bold text-xl text-primary mb-4">Pricing</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CircleDollarSign className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-foreground">$150 Minimum Service Call</p>
                    <p className="text-sm text-muted-foreground">Most jobs priced per project</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-foreground">Time & Materials</p>
                    <p className="text-sm text-muted-foreground">Available on request for certain projects</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Camera className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-foreground">Free Estimates</p>
                    <p className="text-sm text-muted-foreground">In-person, by phone, or via photos</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-primary p-8 rounded-2xl text-primary-foreground shadow-lg">
              <h3 className="font-display font-bold text-xl mb-3">Business Hours</h3>
              <ul className="space-y-2 text-white/80">
                <li className="flex justify-between"><span>Monday - Friday</span> <span>8:00 AM - 6:00 PM</span></li>
                <li className="flex justify-between"><span>Saturday</span> <span>9:00 AM - 4:00 PM</span></li>
                <li className="flex justify-between text-white/50"><span>Sunday</span> <span>Closed</span></li>
              </ul>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2"
          >
            <div className="bg-card border border-border p-8 md:p-10 rounded-2xl shadow-sm">
              <h2 className="font-display text-3xl font-bold text-primary mb-2">Request a Free Estimate</h2>
              <p className="text-muted-foreground mb-8">Fill out the form below and we'll get back to you within 24 hours. You can also call us directly at (720) 885-2838.</p>

              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-foreground font-semibold">Full Name *</FormLabel>
                          <FormControl>
                            <Input placeholder="John Doe" className="h-12 bg-muted/50 border-border" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-foreground font-semibold">Phone Number *</FormLabel>
                          <FormControl>
                            <Input placeholder="(720) 885-2838" className="h-12 bg-muted/50 border-border" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-foreground font-semibold">Email Address *</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="john@example.com" className="h-12 bg-muted/50 border-border" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-foreground font-semibold">Project Details *</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Please describe the damage or project you need help with..." 
                            className="min-h-32 resize-none bg-muted/50 border-border" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="space-y-3">
                    <label className="text-sm font-semibold text-foreground">Attach Photos (Optional)</label>
                    <div className="border-2 border-dashed border-border rounded-xl p-8 flex flex-col items-center justify-center text-center bg-muted/30 hover:bg-muted/50 transition-colors cursor-pointer group">
                      <div className="w-12 h-12 bg-primary/5 rounded-full flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform">
                        <UploadCloud className="w-6 h-6" />
                      </div>
                      <p className="font-semibold text-foreground mb-1">Click to upload or drag and drop</p>
                      <p className="text-sm text-muted-foreground">JPG, PNG or WEBP (max. 10MB)</p>
                    </div>
                  </div>

                  <Button 
                    type="submit" 
                    disabled={mutation.isPending}
                    className="w-full h-14 text-lg font-bold bg-accent hover:bg-accent/90 text-accent-foreground rounded-xl shadow-lg shadow-accent/20"
                  >
                    {mutation.isPending ? (
                      <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Sending Request...</>
                    ) : (
                      "Send Request"
                    )}
                  </Button>
                  <p className="text-center text-xs text-muted-foreground mt-4">
                    Your information is secure and will never be shared with third parties.
                  </p>
                </form>
              </Form>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
