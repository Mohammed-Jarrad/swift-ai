"use client";
import { KeyFeature } from "@/types";
import React from "react";
import { motion } from "motion/react";

interface Props {
  feature: KeyFeature;
  index: number;
}

export const FeatureCard = ({ feature, index }: Props) => {
  return (
    <motion.div
      className="px-3 relative bg-foreground/7 rounded-4xl border w-full max-w-[17.75rem] min-h-[14.25rem] flex flex-col justify-center gap-4 text-center backdrop-blur-lg"
      style={{
        boxShadow: "0px 0px 11px rgba(126, 194, 248, 0.17)",
        borderColor: "rgba(236, 236, 236, 0.12)",
      }}
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      {/* icon */}
      <div className="size-16 center rounded-full border bg-background absolute -top-8 left-1/2 -translate-x-1/2">
        <feature.icon className="size-8 text-primary" />
      </div>
      {/* title */}
      <h3 className="text-lg font-semibold text-pretty">
        {feature.title}
        {feature.subTitle && <span className="text-sm font-medium text-subtitle"> {feature.subTitle}</span>}
      </h3>
      {/* description */}
      <p className="text-sm text-subtitle font-medium">{feature.description}</p>
    </motion.div>
  );
};
