"use client";

import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Loader2 } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { useState } from 'react';

type FormData = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export default function Contact() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    console.log(data);
    setIsSubmitting(false);
    setIsSuccess(true);
    reset();
    setTimeout(() => setIsSuccess(false), 5000);
  };

  return (
    <section id="contact" className="py-20 relative overflow-hidden">
      {/* Background Particles */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-sui-blue/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-sui-purple/10 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Let's Build Something <span className="text-gradient">Amazing</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Have a project in mind or want to discuss Web3 opportunities? I'm always open to new challenges.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="glass-card p-8 rounded-2xl space-y-6">
              <h3 className="text-xl font-bold text-white mb-6">Contact Information</h3>
              
              <a href="mailto:samuelco860@gmail.com" className="flex items-center gap-4 text-gray-300 hover:text-sui-cyan transition-colors group">
                <div className="p-3 bg-navy-900 rounded-lg group-hover:bg-sui-blue/20 transition-colors">
                  <Mail className="text-sui-blue" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Email Me</p>
                  <p className="font-medium">samuelco860@gmail.com</p>
                </div>
              </a>

              <a href="tel:+593984051237" className="flex items-center gap-4 text-gray-300 hover:text-sui-cyan transition-colors group">
                <div className="p-3 bg-navy-900 rounded-lg group-hover:bg-sui-blue/20 transition-colors">
                  <Phone className="text-sui-cyan" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Call Me</p>
                  <p className="font-medium">+593 984051237</p>
                </div>
              </a>

              <div className="flex items-center gap-4 text-gray-300 group">
                <div className="p-3 bg-navy-900 rounded-lg">
                  <MapPin className="text-sui-purple" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Location</p>
                  <p className="font-medium">Manta, Manabí, Ecuador</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm text-gray-400">Name</label>
                  <input
                    {...register("name", { required: "Name is required" })}
                    className="w-full bg-navy-800/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-sui-blue transition-colors"
                    placeholder="John Doe"
                  />
                  {errors.name && <span className="text-red-400 text-xs">{errors.name.message}</span>}
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-gray-400">Email</label>
                  <input
                    {...register("email", { 
                      required: "Email is required",
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: "Invalid email address"
                      }
                    })}
                    className="w-full bg-navy-800/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-sui-blue transition-colors"
                    placeholder="john@example.com"
                  />
                  {errors.email && <span className="text-red-400 text-xs">{errors.email.message}</span>}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm text-gray-400">Subject</label>
                <input
                  {...register("subject", { required: "Subject is required" })}
                  className="w-full bg-navy-800/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-sui-blue transition-colors"
                  placeholder="Project Collaboration"
                />
                {errors.subject && <span className="text-red-400 text-xs">{errors.subject.message}</span>}
              </div>

              <div className="space-y-2">
                <label className="text-sm text-gray-400">Message</label>
                <textarea
                  {...register("message", { required: "Message is required" })}
                  rows={4}
                  className="w-full bg-navy-800/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-sui-blue transition-colors resize-none"
                  placeholder="Tell me about your project..."
                />
                {errors.message && <span className="text-red-400 text-xs">{errors.message.message}</span>}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-sui-blue to-sui-cyan text-navy-900 font-bold py-4 rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="animate-spin" /> Sending...
                  </>
                ) : isSuccess ? (
                  "Message Sent!"
                ) : (
                  <>
                    Send Message <Send size={18} />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}