'use client';

import { Box, Container, Typography, Grid } from '@mui/material';
import { Send, BarChart2, Shield, Clock, Zap, Menu, X, ChevronDown, CheckCircle2, Building2, Mail, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import CmsHeroSection from '../components/CmsHeroSection';
import { motion } from 'framer-motion';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { useState } from 'react';

const ContactSchema = Yup.object().shape({
  name: Yup.string().required('Name is required'),
  email: Yup.string().email('Invalid email').required('Email is required'),
  subject: Yup.string().required('Subject is required'),
  message: Yup.string().required('Message is required')
});

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';

const FEATURES = [
  { icon: Send,     title: 'Bulk SMS',          desc: 'Reach thousands of recipients instantly with a single API call or through our portal.' },
  { icon: BarChart2,title: 'Campaign Analytics', desc: 'Track delivery rates, open rates and engagement with precise, real-time reporting.' },
  { icon: Shield,   title: 'Sender ID Control',  desc: 'Manage approved sender identities and ensure your messages are always trusted.' },
  { icon: Zap,      title: 'Instant Delivery',   desc: 'Direct carrier connections delivering over 99% of messages within seconds.' },
  { icon: Clock,    title: 'Scheduled Campaigns', desc: 'Plan campaigns ahead. Schedule sends to the exact minute.' },
  { icon: BarChart2,title: 'Unit-Based Billing', desc: 'Simple, transparent pricing. Top up units and pay only for what you send.' },
];

export default function LandingPage() {
  const [formStatus, setFormStatus] = useState<{ type: 'success' | 'error' | null, message: string }>({ type: null, message: '' });
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-dandia-blue/20 bg-gray-50/50">
      
      {/* Header element - Ported from Main Website */}
      <header className="fixed top-0 w-full bg-white/90 backdrop-blur-md z-50 border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="relative flex flex-col items-center">
              <div className="flex items-end gap-1 text-dandia-blue mb-1">
                <Send className="w-8 h-8 shrink-0" strokeWidth={1.5} />
              </div>
              <div className="font-bold text-2xl tracking-widest text-dandia-red flex items-center gap-[2px]">
                <span>D</span><span>A</span><span>N</span><span>D</span><span>I</span><span>A</span>
              </div>
              <div className="text-[10px] text-dandia-blue font-medium tracking-wide italic flex items-center gap-1">
                <span className="w-4 h-[1px] bg-dandia-red"></span>
                SMS
                <span className="w-4 h-[1px] bg-dandia-red"></span>
              </div>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-gray-700 mr-4">
            <a href="#" className="hover:text-dandia-blue transition-colors">Home</a>
            <a href="#about" className="hover:text-dandia-blue transition-colors">About Us</a>
            <a href="#features" className="hover:text-dandia-blue transition-colors">Features</a>
            <a href="#contact" className="hover:text-dandia-blue transition-colors">Contact</a>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login" className="hidden sm:flex text-gray-700 hover:text-dandia-blue px-4 py-2.5 font-semibold transition-colors">
              Sign In
            </Link>
            <Link href="/register" className="hidden sm:flex bg-dandia-blue hover:bg-dandia-blue/90 text-white px-6 py-2.5 rounded-md font-semibold transition-all shadow-md items-center gap-2">
              Sign Up
            </Link>
            <button 
              className="md:hidden text-gray-700 hover:text-dandia-blue transition-colors p-2 -mr-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-gray-100 shadow-xl py-4 px-6 flex flex-col gap-4">
            <a href="#" onClick={() => setIsMobileMenuOpen(false)} className="font-semibold text-gray-700 hover:text-dandia-blue transition-colors">Home</a>
            <a href="#about" onClick={() => setIsMobileMenuOpen(false)} className="font-semibold text-gray-700 hover:text-dandia-blue transition-colors">About Us</a>
            <a href="#features" onClick={() => setIsMobileMenuOpen(false)} className="font-semibold text-gray-700 hover:text-dandia-blue transition-colors">Features</a>
            <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="font-semibold text-gray-700 hover:text-dandia-blue transition-colors">Contact</a>
            <div className="flex flex-col gap-3 border-t border-gray-50 pt-3 mt-1">
              <Link href="/login" onClick={() => setIsMobileMenuOpen(false)} className="font-semibold text-gray-700 hover:text-dandia-blue transition-colors text-center py-2">Sign In</Link>
              <Link href="/register" onClick={() => setIsMobileMenuOpen(false)} className="bg-dandia-blue text-white px-6 py-3 rounded-md font-semibold text-center shadow-md">
                Sign Up
              </Link>
            </div>
          </div>
        )}
      </header>

      <main className="flex-grow pt-[84px]">
        {/* Hero — CMS Controlled */}
        <CmsHeroSection
          platform="SMS"
          primaryColor="#0A66C2"
          ctaPrimaryLabel="Sign up for free"
          ctaPrimaryHref="/register"
          ctaSecondaryLabel="Access Portal"
          ctaSecondaryHref="/login"
          ctaColor="primary"
          fallback={{
            title: 'SMS infrastructure for your organisation.',
            subtitle: 'Dandia SMS gives your team a powerful, simple portal to send bulk messages, run campaigns and manage sender identities — backed by carrier-grade reliability.',
            badge: 'Reliable. Fast. Scalable.',
          }}
        />

        {/* Features grid */}
        <section id="features" className="bg-white">
          <Container maxWidth="lg" sx={{ py: { xs: 8, md: 14 } }}>
            <Box sx={{ mb: 8 }}>
              <Typography variant="overline" sx={{ color: '#0A66C2', fontWeight: 700, letterSpacing: '0.1em', fontSize: '0.7rem' }}>
                Platform
              </Typography>
              <Typography variant="h2" sx={{ mt: 0.5, fontSize: { xs: '1.5rem', md: '2rem' }, letterSpacing: '-0.02em', fontWeight: 700 }}>
                Everything your team needs.
              </Typography>
            </Box>

            <Grid container spacing={0}>
              {FEATURES.map((f, i) => (
                <Grid size={{ xs: 12, sm: 6, md: 4 }} key={i}>
                  <Box sx={{
                    p: 3.5,
                    borderTop: '1px solid #E2E8F0',
                    borderRight: { md: (i % 3 !== 2) ? '1px solid #E2E8F0' : 'none' },
                    height: '100%',
                    transition: 'all 0.2s',
                    '&:hover': { bgcolor: '#F8FAFC' }
                  }}>
                    <Box sx={{ mb: 2.5, color: '#0A66C2' }}><f.icon size={20} strokeWidth={1.75} /></Box>
                    <Typography variant="h6" sx={{ mb: 1, fontWeight: 700 }}>{f.title}</Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.65 }}>{f.desc}</Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Container>
        </section>

        {/* About Us */}
        <section id="about" className="py-24 bg-gray-50 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-1 space-y-4">
                  <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" alt="Global Network" className="rounded-xl shadow-lg w-full h-48 object-cover" />
                  <img src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" alt="Server Room" className="rounded-xl shadow-lg w-full h-64 object-cover" />
                </div>
                <div className="col-span-1 pt-12">
                  <img src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" alt="Tech Team" className="rounded-xl shadow-lg w-full h-80 object-cover" />
                </div>
              </div>
              
              <div>
                <h3 className="text-4xl font-bold text-gray-900 mb-6">About Dandia SMS</h3>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  Dandia SMS is a carrier-grade messaging platform designed for businesses that require reliable, high-volume communication capabilities. We provide the infrastructure needed to reach thousands of customers instantly.
                </p>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  Our mission is to empower organizations with the tools they need to scale their outreach effortlessly, connect with their audience seamlessly, and maintain a competitive edge through direct, personalized communication.
                </p>
                <div className="flex gap-4">
                  <a href="#features" className="text-dandia-blue font-semibold hover:text-dandia-blue/80 flex items-center gap-2">
                    Explore Platform Features <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Us Form */}
        <section id="contact" className="py-24 bg-white border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
              <div className="grid lg:grid-cols-2">
                <div className="p-10 lg:p-16 bg-dandia-blue text-white relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -z-0"></div>
                  <div className="relative z-10">
                    <h3 className="text-3xl font-bold mb-4">Need help with SMS?</h3>
                    <p className="text-blue-100 mb-12 text-lg">
                      Transform your customer communication. Get in touch with our team today to discuss bulk packages, API integrations, or sender IDs.
                    </p>
                    
                    <div className="space-y-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center shrink-0">
                          <Mail className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="text-sm text-blue-200">Email Us</p>
                          <p className="font-semibold text-lg">dandiaholdingsltd@gmail.com</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center shrink-0">
                          <Building2 className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="text-sm text-blue-200">Visit Us</p>
                          <p className="font-semibold text-lg">Nairobi, Kenya</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-10 lg:p-16">
                  <h3 className="text-2xl font-bold text-gray-900 mb-8">Send us a message</h3>
                  
                  {formStatus.type === 'success' && (
                    <div className="mb-6 p-4 bg-green-50 text-green-800 rounded-md border border-green-200 flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                      <p>{formStatus.message}</p>
                    </div>
                  )}
                  {formStatus.type === 'error' && (
                    <div className="mb-6 p-4 bg-red-50 text-red-800 rounded-md border border-red-200">
                      <p>{formStatus.message}</p>
                    </div>
                  )}

                  <Formik
                    initialValues={{ name: '', email: '', subject: '', message: '' }}
                    validationSchema={ContactSchema}
                    onSubmit={async (values, { setSubmitting, resetForm }) => {
                      setFormStatus({ type: null, message: '' });
                      try {
                        const response = await fetch(`${STRAPI_URL}/api/enquiries`, {
                          method: 'POST',
                          headers: { 'Content-Type': 'application/json' },
                          body: JSON.stringify({
                            data: {
                              Name: values.name,
                              Email: values.email,
                              Subject: values.subject,
                              Message: values.message,
                              Platform: 'SMS'
                            }
                          }),
                        });
                        const data = await response.json();
                        
                        if (response.ok) {
                          setFormStatus({ type: 'success', message: 'Thank you! Your message has been sent successfully.' });
                          resetForm();
                        } else {
                          setFormStatus({ type: 'error', message: data.error || 'Something went wrong. Please try again later.' });
                        }
                      } catch (error) {
                        setFormStatus({ type: 'error', message: 'Failed to send message. Please check your connection and try again.' });
                      }
                      setSubmitting(false);
                    }}
                  >
                    {({ isSubmitting }) => (
                      <Form className="space-y-6">
                        <div className="grid sm:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Your Name</label>
                            <Field type="text" name="name" className="w-full px-4 py-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-dandia-blue focus:border-transparent outline-none transition-all" placeholder="John Doe" />
                            <ErrorMessage name="name" component="div" className="text-red-500 text-sm mt-1" />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                            <Field type="email" name="email" className="w-full px-4 py-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-dandia-blue focus:border-transparent outline-none transition-all" placeholder="john@example.com" />
                            <ErrorMessage name="email" component="div" className="text-red-500 text-sm mt-1" />
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                          <Field type="text" name="subject" className="w-full px-4 py-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-dandia-blue focus:border-transparent outline-none transition-all" placeholder="How can we help?" />
                          <ErrorMessage name="subject" component="div" className="text-red-500 text-sm mt-1" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                          <Field as="textarea" rows={4} name="message" className="w-full px-4 py-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-dandia-blue focus:border-transparent outline-none transition-all resize-none" placeholder="Write your message here..." />
                          <ErrorMessage name="message" component="div" className="text-red-500 text-sm mt-1" />
                        </div>
                        <button 
                          type="submit" 
                          disabled={isSubmitting}
                          className="w-full bg-dandia-blue hover:bg-dandia-blue/90 text-white font-semibold py-4 rounded-md transition-all shadow-md disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                        >
                          {isSubmitting ? 'Sending...' : 'Send Message'}
                        </button>
                      </Form>
                    )}
                  </Formik>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer - Ported from Main Website */}
      <footer className="bg-slate-900 text-white pt-20 pb-10 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="bg-white p-2 rounded-lg inline-flex items-center gap-1">
                  <Send className="w-6 h-6 text-dandia-blue" strokeWidth={2} />
                  <div className="font-bold text-lg tracking-widest text-dandia-red flex items-center gap-[1px]">
                    <span>D</span><span>A</span><span>N</span><span>D</span><span>I</span><span>A</span>
                  </div>
                </div>
                <span className="text-xl font-semibold ml-2 text-white">SMS</span>
              </div>
              <p className="text-gray-400 mb-8 max-w-sm">
                Empowering organizations to grow smarter with robust messaging tools and carrier-grade infrastructure.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-lg mb-6 text-white">Quick Links</h4>
              <ul className="space-y-4 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
                <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
                <li><Link href="/login" className="hover:text-white transition-colors">Sign In</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-lg mb-6 text-white">Contact</h4>
              <ul className="space-y-4 text-gray-400">
                <li>Nairobi, Kenya</li>
                <li><a href="mailto:dandiaholdingsltd@gmail.com" className="hover:text-white transition-colors">dandiaholdingsltd@gmail.com</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 mt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-gray-500">
            <p>© {new Date().getFullYear()} Dandia Holdings Ltd. All rights reserved.</p>
            <p>Designed for the future of communication.</p>
          </div>
        </div>
      </footer>

    </div>
  );
}
