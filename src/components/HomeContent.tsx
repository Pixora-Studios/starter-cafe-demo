"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { restaurantInfo, menuCategories } from "@/lib/data";
import ImagePlaceholder from "@/components/ImagePlaceholder";
import { HiArrowRight } from "react-icons/hi";

export default function HomeContent() {
  const featuredDishes = [
    menuCategories[0].items[0], // Ghee Podi Idli
    menuCategories[1].items[1], // Mango Prawn Masala
    menuCategories[1].items[3], // Filter Coffee Cake
  ];

  const fadeUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: "easeOut" },
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  return (
    <div className="flex flex-col w-full">
      {/* 1. Hero Section */}
      <section className="min-h-[90vh] flex items-center pt-8 md:pt-0">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-16 md:py-24">
            <motion.div
              variants={staggerContainer}
              initial="initial"
              animate="animate"
              className="space-y-8"
            >
              <motion.h1
                variants={fadeUp}
                className="text-5xl md:text-7xl font-display font-bold text-textDark leading-tight"
              >
                Flavors Rooted in <span className="text-primary">Tradition</span>
              </motion.h1>
              <motion.p
                variants={fadeUp}
                className="text-xl text-textMuted max-w-lg leading-relaxed"
              >
                A modern cafe bringing South Indian soul to the heart of Bhubaneswar.
              </motion.p>
              <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
                <Link
                  href="/menu"
                  className="bg-primary text-white px-8 py-4 rounded-full font-medium transition-transform hover:scale-[1.03]"
                >
                  View Our Menu
                </Link>
                <Link
                  href="/contact"
                  className="border-2 border-primary text-primary px-8 py-4 rounded-full font-medium transition-transform hover:scale-[1.03]"
                >
                  Find Us
                </Link>
              </motion.div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative"
            >
              <ImagePlaceholder
                height="h-[480px]"
                gradient="bg-gradient-to-br from-[#E8D5BF] to-[#C2713A]"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Featured Dishes Strip */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-textDark">
              What We&apos;re Known For
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredDishes.map((dish, index) => (
              <motion.div
                key={dish.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-accentSurface rounded-2xl p-4 shadow-sm group hover:shadow-md transition-shadow"
              >
                <ImagePlaceholder
                  height="h-48"
                  gradient={
                    index === 0
                      ? "bg-gradient-to-tr from-[#F5E6D3] to-[#A0522D]"
                      : index === 1
                      ? "bg-gradient-to-bl from-[#EDD9C0] to-[#8B5E3C]"
                      : "bg-gradient-to-r from-[#C2713A] to-[#E8A87C]"
                  }
                  className="mb-4"
                />
                <div className="space-y-2">
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold text-lg text-textDark">
                      {dish.name}
                    </h3>
                    <span className="text-primary font-semibold">
                      {dish.price}
                    </span>
                  </div>
                  <p className="text-textMuted text-sm leading-relaxed">
                    {dish.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. About Teaser */}
      <section className="py-16 md:py-24 bg-background overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <h2 className="text-3xl md:text-4xl font-display font-bold text-textDark">
                A Story Cooked in Love
              </h2>
              <p className="text-textMuted leading-relaxed text-lg">
                The Clay Spoon started in a small kitchen in Unit 4, with one mission — to make everyday South Indian food feel extraordinary. Today, we serve 200+ guests a day, and every dish is still made from scratch.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-primary font-bold group"
              >
                Our Story
                <HiArrowRight className="transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <ImagePlaceholder
                height="h-[400px]"
                gradient="bg-gradient-to-bl from-[#E8D5BF] to-[#C2713A]"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. Opening Hours Banner */}
      <section className="py-16 bg-primary text-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
            <div className="space-y-2">
              <h2 className="text-3xl font-display font-bold italic">We&apos;re Open</h2>
              <div className="flex flex-col md:flex-row gap-4 md:gap-8 text-white/90">
                <p>
                  <span className="font-bold">Mon–Sat:</span>{" "}
                  {restaurantInfo.hours.monSat}
                </p>
                <p>
                  <span className="font-bold">Sunday:</span>{" "}
                  {restaurantInfo.hours.sunday}
                </p>
              </div>
            </div>
            <a
              href={restaurantInfo.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-primary px-8 py-4 rounded-full font-bold transition-transform hover:scale-[1.03]"
            >
              Reserve your table on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* 5. Location Teaser */}
      <section className="py-16 md:py-24 bg-white text-center">
        <div className="max-w-[800px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-textDark">
              Come Find Us
            </h2>
            <p className="text-textMuted text-lg leading-relaxed">
              {restaurantInfo.address}
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Link
              href="/contact"
              className="inline-block border-2 border-primary text-primary px-10 py-4 rounded-full font-bold transition-transform hover:scale-[1.03]"
            >
              Get Directions
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
