"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { restaurantInfo } from "@/lib/data";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { HiMail, HiPhone, HiLocationMarker, HiClock } from "react-icons/hi";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";

export default function ContactContent() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    // Collect form data
    console.log("Form submitted with data:", formData);
    // TODO: Connect to email notification service
    setIsSubmitted(true);
    setFormData({ name: "", phone: "", email: "", message: "" });
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.5 },
  };

  return (
    <div className="flex flex-col w-full min-h-screen bg-background">
      {/* 1. Page Header */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center space-y-4"
          >
            <h1 className="text-5xl md:text-6xl font-display font-bold text-textDark">
              Get in Touch
            </h1>
            <p className="text-xl text-textMuted max-w-2xl mx-auto">
              We&apos;d love to hear from you — for reservations, feedback, or just a hello.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. Contact Grid */}
      <section className="pb-16 md:pb-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Left Column: Contact Info */}
            <motion.div
              {...fadeIn}
              className="space-y-12"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-8">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <HiLocationMarker size={24} />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-bold text-lg text-textDark">Our Location</h3>
                    <p className="text-textMuted leading-relaxed">
                      {restaurantInfo.address}
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <HiPhone size={24} />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-bold text-lg text-textDark">Phone</h3>
                    <p className="text-textMuted">{restaurantInfo.phone}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <HiMail size={24} />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-bold text-lg text-textDark">Email</h3>
                    <p className="text-textMuted">{restaurantInfo.email}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <HiClock size={24} />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-bold text-lg text-textDark">Hours</h3>
                    <p className="text-textMuted text-sm">
                      Mon–Sat {restaurantInfo.hours.monSat} <br />
                      Sun {restaurantInfo.hours.sunday}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-6 pt-4 border-t border-black/5">
                <a
                  href={`${restaurantInfo.whatsappUrl}?text=Hi%20The%20Clay%20Spoon!%20I%20wanted%20to%20enquire%20about...`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 bg-[#25D366] text-white px-8 py-4 rounded-full font-bold transition-transform hover:scale-[1.03] w-fit"
                >
                  <FaWhatsapp size={24} />
                  Message Us on WhatsApp
                </a>
                <div className="flex items-center gap-2 text-textMuted font-medium">
                  <FaInstagram size={20} className="text-primary" />
                  <span>Follow us {restaurantInfo.instagram}</span>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Contact Form */}
            <motion.div
              {...fadeIn}
              className="bg-white rounded-2xl p-8 shadow-sm border border-black/5"
            >
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-textDark">Name</label>
                  <Input
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Your Name"
                    className="rounded-xl border-accentSurface focus:ring-primary"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-textDark">Phone</label>
                    <Input
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="Your Phone Number"
                      className="rounded-xl border-accentSurface focus:ring-primary"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-textDark">Email</label>
                    <Input
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="Your Email Address"
                      className="rounded-xl border-accentSurface focus:ring-primary"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-textDark">Message</label>
                  <Textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="How can we help you?"
                    className="min-h-[150px] rounded-xl border-accentSurface focus:ring-primary"
                  />
                </div>

                <div className="pt-2">
                  <Button
                    onClick={handleSubmit}
                    className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-6 rounded-full transition-all"
                  >
                    Send Message
                  </Button>
                </div>

                {isSubmitted && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-green-600 font-medium text-center pt-4"
                  >
                    Thanks! We&apos;ll get back to you within 24 hours.
                  </motion.p>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. Map Section */}
      <section className="py-16 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            {...fadeIn}
            className="space-y-6"
          >
            <div className="w-full h-[400px] rounded-2xl overflow-hidden border border-black/5">
              <iframe
                src={restaurantInfo.googleMapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
            <div className="text-center">
              <a
                href={restaurantInfo.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-primary font-bold hover:underline"
              >
                Get Directions on Google Maps
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
