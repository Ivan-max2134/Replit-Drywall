import { motion, useReducedMotion } from "framer-motion";
import { Shield, Clock, Sparkles, CircleDollarSign } from "lucide-react";

export function TrustBar() {
  const prefersReducedMotion = useReducedMotion();

  const items = [
    { icon: Shield, text: "Licensed & Insured" },
    { icon: Clock, text: "Same Day Completion" },
    { icon: Sparkles, text: "Clean Job Sites" },
    { icon: CircleDollarSign, text: "Honest Pricing" },
  ];

  return (
    <div className="bg-primary py-10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 text-center">
          {items.map((item, idx) => (
            <motion.div
              key={idx}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={prefersReducedMotion ? { duration: 0 } : { delay: idx * 0.1 }}
              className="flex flex-col items-center justify-center space-y-4"
            >
              <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center text-accent">
                <item.icon className="w-7 h-7" />
              </div>
              <span className="font-semibold text-sm md:text-base text-white">{item.text}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
