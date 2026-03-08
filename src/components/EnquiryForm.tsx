'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';

const formSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  companyName: z.string().min(2, 'Company name is required'),
  email: z.string().email('Invalid email address'),
  projectType: z.enum(['Landing Page', 'Backend Website']),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type FormData = z.infer<typeof formSchema>;

export default function EnquiryForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: FormData) => {
    setStatus('loading');
    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to send message');
      }

      setStatus('success');
      reset();
      setTimeout(() => setStatus('idle'), 5000);
    } catch (error: any) {
      setStatus('error');
      setErrorMessage(error.message);
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  return (
    <section id="enquiry" className="py-32 bg-black relative">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          
          <div className="max-w-xl">
            <h2 className="text-5xl md:text-7xl font-display font-bold mb-8">
              START A <span className="text-emerald-500">PROJECT</span>
            </h2>
            <p className="text-xl text-zinc-400 leading-relaxed mb-12">
              Ready to transform your digital presence? Fill out the form below and we'll get back to you within 24 hours.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center border border-emerald-500/20">
                  <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2">Secure & Private</h4>
                  <p className="text-zinc-400">Your information is encrypted and never shared with third parties.</p>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center border border-emerald-500/20">
                  <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2">Direct Response</h4>
                  <p className="text-zinc-400">Speak directly with our lead developers about your project goals.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="glass-card p-10 md:p-12">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-zinc-400">Name</label>
                    <input
                      {...register('name')}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-emerald-500/50 focus:outline-none transition-all"
                      placeholder="John Doe"
                    />
                    {errors.name && <p className="text-red-500 text-xs">{errors.name.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-zinc-400">Company Name</label>
                    <input
                      {...register('companyName')}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-emerald-500/50 focus:outline-none transition-all"
                      placeholder="Acme Inc."
                    />
                    {errors.companyName && <p className="text-red-500 text-xs">{errors.companyName.message}</p>}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-zinc-400">Email Address</label>
                  <input
                    {...register('email')}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-emerald-500/50 focus:outline-none transition-all"
                    placeholder="john@example.com"
                  />
                  {errors.email && <p className="text-red-500 text-xs">{errors.email.message}</p>}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-zinc-400">Project Type</label>
                  <select
                    {...register('projectType')}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-emerald-500/50 focus:outline-none transition-all appearance-none"
                  >
                    <option value="Landing Page">Landing Page</option>
                    <option value="Backend Website">Website With Backend</option>
                  </select>
                  {errors.projectType && <p className="text-red-500 text-xs">{errors.projectType.message}</p>}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-zinc-400">Message</label>
                  <textarea
                    {...register('message')}
                    rows={4}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-emerald-500/50 focus:outline-none transition-all resize-none"
                    placeholder="Tell us about your project..."
                  />
                  {errors.message && <p className="text-red-500 text-xs">{errors.message.message}</p>}
                </div>

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full py-4 bg-emerald-500 text-black font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-emerald-400 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {status === 'loading' ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <>
                      Send Message <Send className="w-5 h-5" />
                    </>
                  )}
                </button>

                <AnimatePresence>
                  {status === 'success' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center gap-3 text-emerald-500"
                    >
                      <CheckCircle2 className="w-5 h-5" />
                      Message sent successfully!
                    </motion.div>
                  )}
                  {status === 'error' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3 text-red-500"
                    >
                      <AlertCircle className="w-5 h-5" />
                      {errorMessage || 'Something went wrong. Please try again.'}
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
