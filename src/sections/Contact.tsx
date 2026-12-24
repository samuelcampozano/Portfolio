"use client";

import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Loader2,
  CheckCircle2,
  MessageSquare,
  Download,
} from 'lucide-react';
import { useForm } from 'react-hook-form';
import { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';

type FormData = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export default function Contact() {
  const { t } = useLanguage();
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    const mailtoUrl = `mailto:samuelco860@gmail.com?subject=${encodeURIComponent(
      `[Portfolio Contact] ${data.subject}`
    )}&body=${encodeURIComponent(
      `Name: ${data.name}\nEmail: ${data.email}\n\nMessage:\n${data.message}`
    )}`;

    await new Promise((resolve) => setTimeout(resolve, 400));
    const anchor = document.createElement('a');
    anchor.href = mailtoUrl;
    anchor.rel = 'noopener noreferrer';
    anchor.click();

    setIsSubmitting(false);
    setIsSuccess(true);
    reset();
    setTimeout(() => setIsSuccess(false), 6000);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-navy-950/80">
      {/* Background Sui Gradients */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-sui-blue/10 rounded-full blur-[140px]" />
        <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-sui-purple/10 rounded-full blur-[140px]" />
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono text-sui-cyan tracking-widest uppercase bg-sui-cyan/10 px-3.5 py-1.5 rounded-full border border-sui-cyan/20 inline-block mb-3">
            {t.contact.sectionTag}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
            {t.contact.title} <span className="text-gradient">{t.contact.titleHighlight}</span>
          </h2>
          <p className="text-slate-400 text-sm md:text-base">{t.contact.subtitle}</p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 max-w-5xl mx-auto">
          {/* Direct Channels Column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="glass-card p-6 md:p-8 rounded-2xl border border-sky-500/15 bg-navy-900/80 space-y-5">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <MessageSquare size={18} className="text-sui-cyan" />
                <span>{t.contact.infoTitle}</span>
              </h3>

              <a
                href="mailto:samuelco860@gmail.com"
                className="flex items-center gap-4 p-3 rounded-xl bg-navy-950/80 border border-sky-500/15 hover:border-sui-cyan/50 text-slate-300 hover:text-white transition-all group"
              >
                <div className="p-2.5 rounded-lg bg-sui-blue/10 text-sui-cyan group-hover:scale-105 transition-transform">
                  <Mail size={18} />
                </div>
                <div className="overflow-hidden">
                  <p className="text-xs text-slate-400 font-mono">{t.contact.emailLabel}</p>
                  <p className="font-semibold text-sm truncate text-white">samuelco860@gmail.com</p>
                </div>
              </a>

              <a
                href="https://wa.me/593984051237"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-3 rounded-xl bg-navy-950/80 border border-sky-500/15 hover:border-sui-cyan/50 text-slate-300 hover:text-white transition-all group"
              >
                <div className="p-2.5 rounded-lg bg-sui-teal/10 text-sui-teal group-hover:scale-105 transition-transform">
                  <Phone size={18} />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-mono">{t.contact.phoneLabel}</p>
                  <p className="font-semibold text-sm text-white">+593 98 405 1237</p>
                </div>
              </a>

              <div className="flex items-center gap-4 p-3 rounded-xl bg-navy-950/80 border border-sky-500/15 text-slate-300">
                <div className="p-2.5 rounded-lg bg-sui-purple/10 text-sui-purple">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-mono">{t.contact.locationLabel}</p>
                  <p className="font-semibold text-sm text-white">
                    Manta, Manabí, Ecuador <span aria-hidden="true">🇪🇨</span>
                  </p>
                </div>
              </div>

              {/* Localized Status Card */}
              <div className="p-4 rounded-xl bg-sky-500/10 border border-sky-500/20 text-xs text-slate-300 leading-relaxed font-mono">
                <div className="flex items-center gap-2 text-sui-cyan font-bold mb-1">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sui-cyan opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-sui-cyan"></span>
                  </span>
                  <span>{t.contact.availabilityTitle}</span>
                </div>
                {t.contact.availabilityNote}
              </div>

              {/* Specialized CV Downloads */}
              <div className="pt-2 border-t border-sky-500/10">
                <p className="text-[11px] font-mono text-slate-400 mb-2.5">
                  {t.contact.cvTracksTitle}
                </p>
                <div className="flex flex-wrap gap-2">
                  {t.contact.cvTracks.map((track) => (
                    <a
                      key={track.href}
                      href={track.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-mono bg-navy-950 border border-sky-500/20 text-slate-200 hover:border-sui-cyan hover:text-sui-cyan transition-colors"
                    >
                      <Download size={12} />
                      <span>{track.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form Column */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7"
          >
            <div className="glass-card p-6 md:p-8 rounded-2xl border border-sky-500/15 bg-navy-900/80">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="text-xs font-mono text-slate-400">
                      {t.contact.form.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      {...register("name", { required: t.contact.form.nameRequired })}
                      className="w-full bg-navy-950 border border-sky-500/20 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-sui-cyan transition-colors"
                      placeholder={t.contact.form.namePlaceholder}
                    />
                    {errors.name && <span className="text-rose-400 text-xs">{errors.name.message}</span>}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-email" className="text-xs font-mono text-slate-400">
                      {t.contact.form.emailLabel}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      {...register("email", {
                        required: t.contact.form.emailRequired,
                        pattern: {
                          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                          message: t.contact.form.emailInvalid,
                        },
                      })}
                      className="w-full bg-navy-950 border border-sky-500/20 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-sui-cyan transition-colors"
                      placeholder={t.contact.form.emailPlaceholder}
                    />
                    {errors.email && <span className="text-rose-400 text-xs">{errors.email.message}</span>}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-subject" className="text-xs font-mono text-slate-400">
                    {t.contact.form.subjectLabel}
                  </label>
                  <input
                    id="contact-subject"
                    {...register("subject", { required: t.contact.form.subjectRequired })}
                    className="w-full bg-navy-950 border border-sky-500/20 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-sui-cyan transition-colors"
                    placeholder={t.contact.form.subjectPlaceholder}
                  />
                  {errors.subject && <span className="text-rose-400 text-xs">{errors.subject.message}</span>}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-message" className="text-xs font-mono text-slate-400">
                    {t.contact.form.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    {...register("message", { required: t.contact.form.messageRequired })}
                    rows={4}
                    className="w-full bg-navy-950 border border-sky-500/20 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-sui-cyan transition-colors resize-none"
                    placeholder={t.contact.form.messagePlaceholder}
                  />
                  {errors.message && <span className="text-rose-400 text-xs">{errors.message.message}</span>}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-sui-blue via-sui-cyan to-electric-blue text-navy-950 font-bold py-3.5 rounded-xl hover:opacity-95 transition-all flex items-center justify-center gap-2 disabled:opacity-50 shadow-lg shadow-sui-blue/20 hover:shadow-sui-cyan/30 text-sm md:text-base cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="animate-spin" size={18} />
                      <span>{t.contact.form.submitting}</span>
                    </>
                  ) : isSuccess ? (
                    <>
                      <CheckCircle2 size={18} />
                      <span>{t.contact.form.successMessage}</span>
                    </>
                  ) : (
                    <>
                      <span>{t.contact.form.submitBtn}</span>
                      <Send size={16} />
                    </>
                  )}
                </button>
                <p className="text-[11px] font-mono text-slate-500 text-center">
                  {t.contact.form.mailtoNote}
                </p>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
