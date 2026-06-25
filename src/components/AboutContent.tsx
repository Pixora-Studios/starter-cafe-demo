"use client";

import React from "react";
import { motion } from "framer-motion";
import { team, stats } from "@/lib/data";
import ImagePlaceholder from "@/components/ImagePlaceholder";

export default function AboutContent() {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.5 },
  };

  return (
    <div className="flex flex-col w-full">
      {/* 1. Page Hero */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 space-y-4"
          >
            <h1 className="text-5xl md:text-6xl font-display font-bold text-textDark">
              Our Story
            </h1>
            <p className="text-xl text-textMuted max-w-2xl mx-auto">
              From a small kitchen to Bhubaneswar&apos;s favourite South Indian cafe.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <ImagePlaceholder
              height="h-[400px]"
              gradient="bg-gradient-to-br from-[#E8D5BF] to-[#C2713A]"
            />
          </motion.div>
        </div>
      </section>

      {/* 2. Origin Story */}
      <section className="py-16 md:py-24 bg-white overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeIn} className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-textDark leading-tight">
                Honouring Tradition, <br />
                <span className="text-primary">Serving the Future.</span>
              </h2>
              <div className="space-y-4 text-textMuted leading-relaxed">
                <p>
                  Arjun Mohanty spent over 14 years mastering the art of South Indian cuisine in the kitchens of Chennai and Chettinad. Despite the success, his heart remained in his hometown of Bhubaneswar.
                </p>
                <p>
                  In 2019, he returned to create an experience that honours the deep traditions of temple-town flavors while speaking to the modern diner. Thus, The Clay Spoon was born in Unit 4.
                </p>
                <p>
                  The clay pot on our logo represents the ancient roots of Indian cooking—grounded, organic, and patient. We don&apos;t shortcut spices. Every ingredient is sourced directly from Kerala, Tamil Nadu, and Odisha to ensure authenticity in every bite.
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <ImagePlaceholder
                height="h-[450px]"
                gradient="bg-gradient-to-bl from-[#F5E6D3] to-[#A0522D]"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. Stats Row */}
      <section className="py-16 bg-accentSurface">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center space-y-2"
              >
                <div className="text-4xl md:text-5xl font-display font-bold text-primary">
                  {stat.value}
                </div>
                <div className="text-textMuted font-medium text-sm md:text-base">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Meet the Team */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeIn} className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-textDark">
              The Hands Behind the Food
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="bg-accentSurface rounded-2xl p-8 flex flex-col items-center text-center space-y-6"
              >
                <ImagePlaceholder
                  width="w-32"
                  height="h-32"
                  rounded="rounded-full"
                  gradient={
                    index === 0
                      ? "bg-gradient-to-tr from-[#E8D5BF] to-[#C2713A]"
                      : "bg-gradient-to-br from-[#F5E6D3] to-[#8B5E3C]"
                  }
                />
                <div className="space-y-2">
                  <h3 className="text-2xl font-display font-bold text-textDark">
                    {member.name}
                  </h3>
                  <p className="text-primary font-semibold uppercase tracking-wider text-xs">
                    {member.role}
                  </p>
                </div>
                <p className="text-textMuted leading-relaxed">
                  {member.bio}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Philosophy Strip */}
      <section className="py-20 bg-[#1C1917] text-white text-center">
        <div className="max-w-[800px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <blockquote className="text-3xl md:text-4xl font-display italic leading-snug">
              &quot;We don&apos;t shortcut spices. We don&apos;t rush the fermentation. The clay doesn&apos;t rush either.&quot;
            </blockquote>
            <p className="text-primary font-bold tracking-widest uppercase">
              — Arjun Mohanty, Founder
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
