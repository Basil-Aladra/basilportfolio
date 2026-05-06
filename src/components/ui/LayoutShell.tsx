"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Preloader } from "@/components/ui/Preloader";

export function LayoutShell({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      {isLoading && <Preloader onComplete={() => setIsLoading(false)} />}

      <motion.div
        initial={{ opacity: 0, scale: 1.02 }}
        animate={
          isLoading
            ? { opacity: 0, scale: 1.02 }
            : { opacity: 1, scale: 1 }
        }
        transition={{
          duration: 0.8,
          ease: [0.16, 1, 0.3, 1],
          delay: isLoading ? 0 : 0.1,
        }}
      >
        {children}
      </motion.div>
    </>
  );
}
