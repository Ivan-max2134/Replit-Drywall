import { useState, useRef, useCallback } from "react";
import { Link } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useSubmitContact } from "@/hooks/use-contact";
import { useAddressAutocomplete } from "@/hooks/use-address-autocomplete";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Phone, Mail, MapPin, Globe, MessageSquare, Loader2, CircleDollarSign, Camera, Clock, ArrowRight } from "lucide-react";
import { m, useReducedMotion } from "framer-motion";
import { SeoHead } from "@/components/SeoHead";
import { Label } from "@/components/ui/label";

const contactQueryClient = new QueryClient();

const serviceAreas = [
  "Lehi",
  "American Fork",
  "Saratoga Springs",
  "Eagle Mountain",
  "Pleasant Grove",
  "Orem",
  "Provo",
  "Draper",
  "Sandy",
  "South Jordan",
  "Riverton",
  "West Jordan",
  "Salt Lake City",
  "Other",
];

const repairTypes = [
  "Hole / Patch Repair",
  "Water Damage Repair",
  "Texture Matching",
  "Ceiling Repair",
  "Interior Painting",
  "Trim Repair",
  "Multiple Services",
  "Other",
];

const timelines = [
  "ASAP / Same Day",
  "This Week",
  "Within 2 Weeks",
  "Flexible / No Rush",
];

const referralSources = [
  "Google Search",
  "Google Maps",
  "Referral",
  "Yard Sign / Truck",
  "Facebook / Instagram",
  "Other",
];

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  email: z.string().email("Please enter a valid email address"),
  address: z.string().optional(),
  city: z.string().min(1, "Please select a city"),
  cityOther: z.string().optional(),
  repairType: z.string().min(1, "Please select a type of repair"),
  repairTypeOther: z.string().optional(),
  contactMethod: z.string().optional(),
  timeline: z.string().optional(),
  referralSource: z.string().optional(),
  description: z.string().optional(),
}).superRefine((data, ctx) => {
  if (data.city === "Other" && (!data.cityOther || data.cityOther.trim().length === 0)) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "Please enter your city",
      path: ["cityOther"],
    });
  }
  if (data.repairType === "Other" && (!data.repairTypeOther || data.repairTypeOther.trim().length === 0)) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "Please describe the repair needed",
      path: ["repairTypeOther"],
    });
  }
});

type ContactFormValues = z.infer<typeof contactSchema>;


function ContactInner() {
  const prefersReducedMotion = useReducedMotion();
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      address: "",
      city: "",
      cityOther: "",
      repairType: "",
      repairTypeOther: "",
      contactMethod: "Phone Call",
      timeline: "",
      referralSource: "",
      description: ""
    }
  });

  const cityValue = useWatch({ control: form.control, name: "city" });
  const repairTypeValue = useWatch({ control: form.control, name: "repairType" });

  const mutation = useSubmitContact();

  const addressInputRef = useRef<HTMLInputElement>(null);

  const handlePlaceSelected = useCallback(
    (components: { streetAddress: string; city: string; state: string; postalCode: string }) => {
      form.setValue("address", components.streetAddress, { shouldValidate: true });

      if (components.city) {
        const match = serviceAreas.find(
          (sa) => sa.toLowerCase() === components.city.toLowerCase()
        );
        if (match) {
          form.setValue("city", match, { shouldValidate: true });
          form.setValue("cityOther", "", { shouldValidate: true });
        } else {
          form.setValue("city", "Other", { shouldValidate: true });
          form.setValue("cityOther", components.city, { shouldValidate: true });
        }
      }
    },
    [form]
  );

  useAddressAutocomplete(addressInputRef, handlePlaceSelected);

  const [honeypot, setHoneypot] = useState("");

  const onSubmit = (data: ContactFormValues) => {
    const city = data.city === "Other" && data.cityOther ? data.cityOther : data.city;
    const repairType = data.repairType === "Other" && data.repairTypeOther ? data.repairTypeOther : data.repairType;

    mutation.mutate(
      {
        name: data.name,
        phone: data.phone,
        email: data.email,
        city: city || undefined,
        repairType: repairType || undefined,
        address: data.address || undefined,
        timeline: data.timeline || undefined,
        contactMethod: data.contactMethod || undefined,
        referralSource: data.referralSource || undefined,
        description: data.description || undefined,
        website: honeypot,
      },
      {
        onSuccess: () => {
          form.reset();
          setHoneypot("");
        },
      }
    );
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <SeoHead
        title="Free Drywall Repair Estimate | Utah County & Salt Lake County"
        description="Request a free drywall repair estimate in Utah County and Salt Lake County. Same-day service available. Call (720) 885-2838 or fill out our quick quote form."
        canonical="https://immaculatedrywallrepair.com/contact"
      />

      <div className="bg-primary py-16 md:py-24 border-b border-border/50 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay bg-[url('https://pixabay.com/get/g62ee173caa7fcde5644aa14a246cee81ac547abbd77a2c285e9b0c94cd4bc466a801f8484ebb4ee96247357873eb688bce90953164dddac9ae411dd79625c9d3_1280.jpg')] bg-cover"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 tracking-tight">Get a Free Drywall Repair Estimate in Utah County</h1>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto">
            Request a fast quote for your drywall repair project. Same-day service available throughout Utah County and Salt Lake County.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 md:mt-16">
        <div className="grid lg:grid-cols-3 gap-12">
          
          <m.div 
            initial={prefersReducedMotion ? false : { opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={prefersReducedMotion ? { duration: 0 } : undefined}
            className="lg:col-span-1 space-y-8"
          >
            <div className="bg-card border border-border p-8 rounded-2xl shadow-sm">
              <h3 className="font-display text-2xl font-bold text-primary mb-6">Get In Touch</h3>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                    <Phone className="w-4 h-4 text-accent" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-bold text-foreground text-sm">Phone</h4>
                    <p className="text-muted-foreground mt-1 mb-1.5 text-sm"><a href="tel:+17208852838">(720) 885-2838</a></p>
                    <a href="tel:+17208852838" className="text-accent font-medium text-xs hover:underline">Call us now</a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4 text-accent" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-bold text-foreground text-sm">Location</h4>
                    <p className="text-muted-foreground mt-1 text-xs leading-relaxed">Based in Lehi, UT<br/>Utah &amp; Salt Lake County</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                    <Mail className="w-4 h-4 text-accent" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-bold text-foreground text-sm">Email</h4>
                    <p className="text-muted-foreground mt-1 mb-1.5 text-xs break-all">immaculate.drywall.llc@gmail.com</p>
                    <a href="mailto:immaculate.drywall.llc@gmail.com" className="text-accent font-medium text-xs hover:underline">Send an email</a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                    <Globe className="w-4 h-4 text-accent" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-bold text-foreground text-sm">Website</h4>
                    <p className="text-muted-foreground mt-1 mb-1.5 text-xs break-all">immaculatedrywallrepair.com</p>
                    <a href="https://immaculatedrywallrepair.com" className="text-accent font-medium text-xs hover:underline">Visit site</a>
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
                    <p className="font-semibold text-foreground">$100 Minimum Service Call</p>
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
              <ul className="space-y-2 text-white/80 text-sm">
                <li className="flex justify-between gap-2"><span className="whitespace-nowrap">Monday – Saturday</span><span className="whitespace-nowrap">8:00 AM – 8:00 PM</span></li>
                <li className="flex justify-between gap-2 text-white/50"><span className="whitespace-nowrap">Sunday</span><span className="whitespace-nowrap">Closed</span></li>
              </ul>
              <div className="mt-6 pt-4 border-t border-white/10">
                <p className="text-sm text-white/60 mb-3">Prefer to call or text?</p>
                <a href="tel:+17208852838" aria-label="Call Immaculate Drywall Repair at (720) 885-2838" className="inline-flex items-center gap-2 bg-accent text-white font-bold px-5 py-3 rounded-xl hover:bg-accent/90 transition-colors w-full justify-center">
                  <Phone className="w-4 h-4" /> Call (720) 885-2838
                </a>
              </div>
            </div>
          </m.div>

          <m.div 
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={prefersReducedMotion ? { duration: 0 } : { delay: 0.1 }}
            className="lg:col-span-2"
          >
            <div className="bg-card border border-border p-8 md:p-10 rounded-2xl shadow-sm">
              <h2 className="font-display text-3xl font-bold text-primary mb-2">Request a Fast Quote — Same-Day Service Available</h2>
              <p className="text-muted-foreground mb-8">Fill out the form below and we'll get back to you quickly. Same-day service available for many repairs.</p>

              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", top: "-9999px", opacity: 0, height: 0, overflow: "hidden" }}>
                    <label htmlFor="website">Website</label>
                    <input
                      type="text"
                      id="website"
                      name="website"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>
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
                            <Input placeholder="(801) 555-1234" inputMode="tel" className="h-12 bg-muted/50 border-border" {...field} />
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
                          <Input type="email" placeholder="john@example.com" inputMode="email" className="h-12 bg-muted/50 border-border" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="address"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-foreground font-semibold">Property Address</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="123 Main St"
                              className="h-12 bg-muted/50 border-border"
                              autoComplete="new-password"
                              {...field}
                              ref={(el) => {
                                field.ref(el);
                                (addressInputRef as React.MutableRefObject<HTMLInputElement | null>).current = el;
                              }}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <div className="space-y-3">
                      <FormField
                        control={form.control}
                        name="city"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-foreground font-semibold">City *</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value}>
                              <FormControl>
                                <SelectTrigger className="h-12 bg-muted/50 border-border">
                                  <SelectValue placeholder="Select your city" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {serviceAreas.map((city) => (
                                  <SelectItem key={city} value={city}>{city}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      {cityValue === "Other" && (
                        <FormField
                          control={form.control}
                          name="cityOther"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="sr-only">Your City</FormLabel>
                              <FormControl>
                                <Input placeholder="Enter your city" aria-label="Enter your city" className="h-12 bg-muted/50 border-border" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      )}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <FormField
                        control={form.control}
                        name="repairType"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-foreground font-semibold">Type of Repair *</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value}>
                              <FormControl>
                                <SelectTrigger className="h-12 bg-muted/50 border-border">
                                  <SelectValue placeholder="What do you need?" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {repairTypes.map((type) => (
                                  <SelectItem key={type} value={type}>{type}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      {repairTypeValue === "Other" && (
                        <FormField
                          control={form.control}
                          name="repairTypeOther"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="sr-only">Describe the Repair</FormLabel>
                              <FormControl>
                                <Input placeholder="Describe the repair needed" aria-label="Describe the repair needed" className="h-12 bg-muted/50 border-border" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      )}
                    </div>
                    <FormField
                      control={form.control}
                      name="timeline"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-foreground font-semibold">Desired Timeline</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger className="h-12 bg-muted/50 border-border">
                                <SelectValue placeholder="When do you need it?" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {timelines.map((t) => (
                                <SelectItem key={t} value={t}>{t}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="contactMethod"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-foreground font-semibold">Preferred Contact Method</FormLabel>
                        <FormControl>
                          <RadioGroup
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            className="grid grid-cols-3 gap-3 mt-2"
                          >
                            {["Phone Call", "Text", "Email"].map((method) => (
                              <div key={method} className="flex items-center gap-2 rounded-lg border border-border px-3 py-2.5 has-[:checked]:border-accent has-[:checked]:bg-accent/5 transition-colors">
                                <RadioGroupItem value={method} id={`contact-${method}`} />
                                <Label htmlFor={`contact-${method}`} className="cursor-pointer text-sm font-medium flex-1">{method}</Label>
                              </div>
                            ))}
                          </RadioGroup>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="referralSource"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-foreground font-semibold">How Did You Hear About Us?</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger className="h-12 bg-muted/50 border-border">
                              <SelectValue placeholder="Select an option" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {referralSources.map((source) => (
                              <SelectItem key={source} value={source}>{source}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-foreground font-semibold">Project Details (Optional)</FormLabel>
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
                    <label className="text-sm font-semibold text-foreground">Have Photos of the Damage?</label>
                    <a
                      href="sms:+17208852838?body=Hi%2C%20I%27d%20like%20a%20drywall%20repair%20estimate.%20Here%20are%20photos%20of%20the%20damage%3A"
                      className="flex items-center gap-4 rounded-xl border-2 border-accent/30 bg-accent/5 p-5 hover:bg-accent/10 hover:border-accent/50 transition-colors group"
                    >
                      <div className="w-12 h-12 bg-accent/15 rounded-full flex items-center justify-center shrink-0 group-hover:bg-accent group-hover:text-white transition-colors">
                        <MessageSquare className="w-6 h-6 text-accent group-hover:text-white transition-colors" />
                      </div>
                      <div>
                        <p className="font-bold text-primary mb-0.5">Text Us Your Photos</p>
                        <p className="text-sm text-muted-foreground">Snap a photo and text it to <a href="tel:+17208852838" className="text-accent hover:underline">(720) 885-2838</a> for a faster estimate.</p>
                      </div>
                      <ArrowRight className="w-5 h-5 text-accent shrink-0 ml-auto" />
                    </a>
                  </div>

                  <p className="text-xs text-muted-foreground leading-relaxed">
                    By submitting this form, you consent to be contacted by Immaculate Drywall Repair by phone, text message, and/or email regarding your request. Consent is not a condition of purchase. Message and data rates may apply. Reply STOP to opt out. View our{" "}
                    <Link href="/privacy-policy" className="text-accent underline hover:text-accent/80">Privacy Policy</Link>{" "}and{" "}
                    <Link href="/terms-of-service" className="text-accent underline hover:text-accent/80">Terms of Service</Link>.
                  </p>

                  <Button 
                    type="submit" 
                    disabled={mutation.isPending}
                    className="w-full h-14 text-lg font-bold bg-accent hover:bg-accent/90 text-accent-foreground rounded-xl shadow-lg shadow-accent/20"
                  >
                    {mutation.isPending ? (
                      <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Sending Request...</>
                    ) : (
                      <>Get Free Estimate <ArrowRight className="ml-2 w-5 h-5" /></>
                    )}
                  </Button>
                  <p className="text-center text-xs text-muted-foreground mt-2">
                    We typically respond within 2 hours during business hours.
                  </p>
                  <p className="text-center text-xs text-muted-foreground">
                    Your information is secure and will never be shared with third parties.
                  </p>
                </form>
              </Form>
            </div>
          </m.div>
        </div>
      </div>
    </div>
  );
}

export default function Contact() {
  return (
    <QueryClientProvider client={contactQueryClient}>
      <ContactInner />
    </QueryClientProvider>
  );
}
