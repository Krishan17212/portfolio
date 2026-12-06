"use client";

import { motion } from "motion/react";
import { inView, reveal, stagger } from "@/lib/motion";
import { HUBSPOT } from "@/data/portfolio";
import Section from "./Section";

const HubSpot = () => {
  return (
    <Section
      id="hubspot"
      eyebrow="HubSpot CMS & CRM"
      title={
        <>
          The whole platform, <span className="text-grad">end to end</span>
        </>
      }
      subtitle="From landing pages to customer portals, CRM extensions and integrations."
    >
      <motion.div
        variants={stagger}
        {...inView}
        className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {HUBSPOT.map((h, i) => (
          <motion.div
            key={h.title}
            variants={reveal}
            className="glass grid content-start gap-2 p-[22px] transition-transform duration-300 hover:-translate-y-1"
          >
            <span className="grid h-[38px] w-[38px] place-items-center rounded-xl bg-btn text-sm font-bold text-white">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="text-[16.5px] font-bold">{h.title}</h3>
            <p className="text-[13.5px] text-muted">{h.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
};

export default HubSpot;
