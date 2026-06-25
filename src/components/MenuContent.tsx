"use client";

import React from "react";
import { motion } from "framer-motion";
import { menuCategories, restaurantInfo } from "@/lib/data";
import ImagePlaceholder from "@/components/ImagePlaceholder";

export default function MenuContent() {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.5 },
  };

  return (
    <div className="flex flex-col w-full min-h-screen">
      {/* 1. Page Header */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center space-y-4"
          >
            <h1 className="text-5xl md:text-6xl font-display font-bold text-textDark">
              Our Menu
            </h1>
            <p className="text-xl text-textMuted max-w-2xl mx-auto">
              Everything is made fresh daily. No preservatives, no shortcuts.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. Menu Sections */}
      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          {menuCategories.map((category) => (
            <div key={category.name} className="space-y-12">
              <motion.div
                {...fadeIn}
                className="flex items-center gap-6"
              >
                <h2 className="text-2xl md:text-3xl font-display font-bold text-textDark whitespace-nowrap">
                  {category.name}
                </h2>
                <div className="h-0.5 w-full bg-primary/20 relative">
                  <div className="absolute left-0 top-0 h-full w-24 bg-primary" />
                </div>
              </motion.div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-8">
                {category.items.map((item, itemIndex) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: itemIndex * 0.05 }}
                    className="flex justify-between items-center gap-6 p-4 rounded-2xl hover:bg-accentSurface transition-colors group border-b border-black/5 lg:border-none"
                  >
                    <div className="flex-1 space-y-1">
                      <div className="flex justify-between items-baseline gap-4">
                        <h3 className="font-bold text-lg text-textDark group-hover:text-primary transition-colors">
                          {item.name}
                        </h3>
                        <span className="text-primary font-bold">{item.price}</span>
                      </div>
                      <p className="text-textMuted text-sm leading-relaxed max-w-md">
                        {item.description}
                      </p>
                    </div>
                    <ImagePlaceholder
                      width="w-20"
                      height="h-20"
                      rounded="rounded-xl"
                      gradient={
                        itemIndex % 2 === 0
                          ? "bg-gradient-to-tr from-[#E8D5BF] to-[#C2713A]"
                          : "bg-gradient-to-bl from-[#F5E6D3] to-[#A0522D]"
                      }
                      className="shrink-0"
                    />
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Footer CTA */}
      <section className="py-24 bg-background">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <motion.div {...fadeIn} className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-textDark">
              Can&apos;t decide?
            </h2>
            <p className="text-lg text-textMuted">
              Come in and we&apos;ll sort you out.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <a
              href={restaurantInfo.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-primary text-white px-10 py-4 rounded-full font-bold text-lg transition-transform hover:scale-[1.03]"
            >
              Chat with Us on WhatsApp
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
