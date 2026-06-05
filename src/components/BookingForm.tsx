"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { User, Mail, MessageSquare, ShieldCheck, Ruler, Sparkles, UserCheck, CalendarDays, CheckCircle2 } from "lucide-react";

export default function BookingForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    description: "",
    style: "blackwork",
    placement: "arm",
    size: "",
    artist: "any",
    date: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API request
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setSubmitted(true);
  };

  return (
    <section id="booking" className="py-24 sm:py-32 bg-brand-card relative overflow-hidden border-t border-brand-border">
      {/* Decorative side gradients */}
      <div className="absolute right-0 top-0 w-[400px] h-[400px] rounded-full bg-brand-pink/5 blur-[120px] pointer-events-none" />
      <div className="absolute left-0 bottom-0 w-[400px] h-[400px] rounded-full bg-brand-pink/5 blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="font-sans text-xs tracking-[0.25em] uppercase text-brand-pink font-semibold">
            Begin Your Journey
          </span>
          <h2 className="font-display text-4xl sm:text-5xl text-brand-white uppercase leading-tight">
            BOOK A CONSULTATION
          </h2>
          <p className="font-sans text-sm text-brand-muted max-w-lg mx-auto leading-relaxed font-light">
            Fill out our premium inquiry form. Our artists will review your concept and layout a custom design blueprint.
          </p>
        </div>

        {/* Progress Bar */}
        {!submitted && (
          <div className="mb-12 max-w-md mx-auto">
            <div className="flex justify-between items-center text-xs uppercase tracking-widest text-brand-muted mb-3 font-display">
              <span className={step >= 1 ? "text-brand-pink" : ""}>1. Identity</span>
              <span className={step >= 2 ? "text-brand-pink" : ""}>2. Concept</span>
              <span className={step >= 3 ? "text-brand-pink" : ""}>3. Scheduling</span>
            </div>
            <div className="h-0.5 w-full bg-brand-border relative">
              <div 
                className="absolute left-0 top-0 h-full bg-brand-pink transition-all duration-500"
                style={{ width: `${((step - 1) / 2) * 100}%` }}
              />
            </div>
          </div>
        )}

        {/* Form Container */}
        <div className="border border-brand-border bg-brand-dark p-6 sm:p-10 relative">
          
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12 space-y-6"
            >
              <div className="inline-flex p-4 rounded-full bg-brand-pink/10 border border-brand-pink/20 text-brand-pink mb-2">
                <CheckCircle2 className="w-16 h-16" />
              </div>
              <h3 className="font-display text-3xl text-brand-white uppercase tracking-wider">Inquiry Submitted Successfully</h3>
              <p className="font-sans text-sm text-brand-muted max-w-md mx-auto leading-relaxed font-light">
                Thank you, <strong className="text-brand-white">{formData.name}</strong>. We have received your consultation details. An artist from Renaissance Tattoo Studio will review your concept and get back to you within 48 hours.
              </p>
              <div className="pt-4">
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setStep(1);
                    setFormData({
                      name: "",
                      email: "",
                      phone: "",
                      description: "",
                      style: "blackwork",
                      placement: "arm",
                      size: "",
                      artist: "any",
                      date: "",
                    });
                  }}
                  className="px-6 py-3 border border-brand-pink text-brand-pink hover:bg-brand-pink hover:text-brand-dark font-display text-xs tracking-widest uppercase transition-colors"
                >
                  Submit Another Inquiry
                </button>
              </div>
            </motion.div>
          ) : (
            <form onSubmit={step === 3 ? handleSubmit : handleNext} className="space-y-8">
              <AnimatePresence mode="wait">
                
                {/* STEP 1: IDENTITY */}
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                  >
                    <div className="flex items-center gap-2 text-brand-pink mb-4">
                      <User className="w-5 h-5" />
                      <h3 className="font-display text-xl uppercase tracking-wider">Personal Identity</h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs uppercase tracking-widest text-brand-muted font-display" htmlFor="name">Full Name</label>
                        <input
                          required
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="e.g. John Doe"
                          className="w-full bg-brand-card border border-brand-border px-4 py-3 text-sm text-brand-white focus:outline-none focus:border-brand-pink transition-colors rounded-none placeholder:text-brand-muted/40"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-xs uppercase tracking-widest text-brand-muted font-display" htmlFor="email">Email Address</label>
                        <input
                          required
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="e.g. john@example.com"
                          className="w-full bg-brand-card border border-brand-border px-4 py-3 text-sm text-brand-white focus:outline-none focus:border-brand-pink transition-colors rounded-none placeholder:text-brand-muted/40"
                        />
                      </div>

                      <div className="space-y-2 sm:col-span-2">
                        <label className="text-xs uppercase tracking-widest text-brand-muted font-display" htmlFor="phone">Phone Number</label>
                        <input
                          required
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="e.g. +44 7123 456789"
                          className="w-full bg-brand-card border border-brand-border px-4 py-3 text-sm text-brand-white focus:outline-none focus:border-brand-pink transition-colors rounded-none placeholder:text-brand-muted/40"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* STEP 2: CONCEPT */}
                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                  >
                    <div className="flex items-center gap-2 text-brand-pink mb-4">
                      <Sparkles className="w-5 h-5" />
                      <h3 className="font-display text-xl uppercase tracking-wider">Tattoo Concept & Details</h3>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-widest text-brand-muted font-display" htmlFor="description">Design Concept / Description</label>
                      <textarea
                        required
                        id="description"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        rows={4}
                        placeholder="Describe your tattoo idea, symbolism, subject matter, and reference concepts..."
                        className="w-full bg-brand-card border border-brand-border px-4 py-3 text-sm text-brand-white focus:outline-none focus:border-brand-pink transition-colors rounded-none placeholder:text-brand-muted/40 resize-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs uppercase tracking-widest text-brand-muted font-display" htmlFor="style">Style Preference</label>
                        <select
                          id="style"
                          name="style"
                          value={formData.style}
                          onChange={handleChange}
                          className="w-full bg-brand-card border border-brand-border px-4 py-3 text-sm text-brand-white focus:outline-none focus:border-brand-pink transition-colors rounded-none"
                        >
                          <option value="blackwork">Blackwork / Grey</option>
                          <option value="realism">Realism / Portraiture</option>
                          <option value="fineline">Fine Line</option>
                          <option value="traditional">Traditional</option>
                        </select>
                      </div>

                      <div className="space-y-2">
                        <label className="text-xs uppercase tracking-widest text-brand-muted font-display" htmlFor="placement">Body Placement</label>
                        <select
                          id="placement"
                          name="placement"
                          value={formData.placement}
                          onChange={handleChange}
                          className="w-full bg-brand-card border border-brand-border px-4 py-3 text-sm text-brand-white focus:outline-none focus:border-brand-pink transition-colors rounded-none"
                        >
                          <option value="arm">Arm / Sleeve</option>
                          <option value="leg">Leg / Calf</option>
                          <option value="back">Full Back / Spine</option>
                          <option value="chest">Chest / Ribs</option>
                          <option value="shoulder">Shoulder</option>
                          <option value="other">Other Placement</option>
                        </select>
                      </div>

                      <div className="space-y-2">
                        <label className="text-xs uppercase tracking-widest text-brand-muted font-display" htmlFor="size">Size (approx. in cm)</label>
                        <input
                          required
                          type="text"
                          id="size"
                          name="size"
                          value={formData.size}
                          onChange={handleChange}
                          placeholder="e.g. 15cm x 10cm"
                          className="w-full bg-brand-card border border-brand-border px-4 py-3 text-sm text-brand-white focus:outline-none focus:border-brand-pink transition-colors rounded-none placeholder:text-brand-muted/40"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* STEP 3: SCHEDULING */}
                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                  >
                    <div className="flex items-center gap-2 text-brand-pink mb-4">
                      <CalendarDays className="w-5 h-5" />
                      <h3 className="font-display text-xl uppercase tracking-wider">Artist & Scheduling</h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs uppercase tracking-widest text-brand-muted font-display" htmlFor="artist">Select Artist</label>
                        <select
                          id="artist"
                          name="artist"
                          value={formData.artist}
                          onChange={handleChange}
                          className="w-full bg-brand-card border border-brand-border px-4 py-3 text-sm text-brand-white focus:outline-none focus:border-brand-pink transition-colors rounded-none"
                        >
                          <option value="any">First Available Artist</option>
                          <option value="alex">Alex Mercer (Blackwork)</option>
                          <option value="elena">Elena Vance (Realism)</option>
                          <option value="sophie">Sophie Dubois (Fine Line)</option>
                          <option value="marcus">Marcus Cole (Traditional)</option>
                        </select>
                      </div>

                      <div className="space-y-2">
                        <label className="text-xs uppercase tracking-widest text-brand-muted font-display" htmlFor="date">Preferred Date</label>
                        <input
                          required
                          type="date"
                          id="date"
                          name="date"
                          value={formData.date}
                          onChange={handleChange}
                          className="w-full bg-brand-card border border-brand-border px-4 py-3 text-sm text-brand-white focus:outline-none focus:border-brand-pink transition-colors rounded-none"
                        />
                      </div>
                    </div>

                    <div className="p-4 bg-brand-card border border-brand-border/60 flex items-start gap-3 mt-6">
                      <ShieldCheck className="w-5 h-5 text-brand-pink flex-shrink-0 mt-0.5" />
                      <p className="font-sans text-[11px] text-brand-muted leading-relaxed uppercase tracking-wider">
                        Please note: Renaissance operates by appointment. Consultations are free. An appointment deposit (£50–£100) may be requested to secure actual tattooing sessions.
                      </p>
                    </div>
                  </motion.div>
                )}

              </AnimatePresence>

              {/* Form Navigation Buttons */}
              <div className="flex items-center justify-between pt-6 border-t border-brand-border/50">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={handleBack}
                    className="px-6 py-3 border border-brand-border hover:border-brand-pink text-brand-muted hover:text-brand-white font-display text-xs tracking-widest uppercase transition-colors"
                  >
                    Back
                  </button>
                ) : (
                  <div /> // Spacer
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-8 py-3 bg-brand-pink text-brand-dark hover:bg-brand-white font-display text-xs tracking-widest uppercase transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <span className="w-4 h-4 border-2 border-brand-dark border-t-transparent rounded-full animate-spin" />
                      Submitting...
                    </>
                  ) : step === 3 ? (
                    "Submit Inquiry"
                  ) : (
                    "Next Step"
                  )}
                </button>
              </div>

            </form>
          )}

        </div>
      </div>
    </section>
  );
}
