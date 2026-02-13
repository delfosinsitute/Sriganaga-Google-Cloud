
import React from 'react';
import { Service, Testimonial } from '../types';

const services: Service[] = [
  {
    id: '1',
    title: 'Google Kubernetes Engine',
    description: 'Scale your containers with confidence. We handle GKE setup, networking, and cluster security.',
    icon: <svg className="w-6 h-6 text-[#4285F4]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
  },
  {
    id: '2',
    title: 'Compute Engine (VMs)',
    description: 'High-performance virtual machines tailored to your workload. Optimized for cost and reliability.',
    icon: <svg className="w-6 h-6 text-[#4285F4]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" /></svg>
  },
  {
    id: '3',
    title: 'Cloud Migration',
    description: 'Zero-downtime migrations from on-prem or other clouds to GCP. We make the transition seamless.',
    icon: <svg className="w-6 h-6 text-[#4285F4]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg>
  },
  {
    id: '4',
    title: 'Security & Monitoring',
    description: 'Continuous threat detection and performance monitoring using Google Cloud operations suite.',
    icon: <svg className="w-6 h-6 text-[#4285F4]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
  }
];

const testimonials: Testimonial[] = [
  {
    name: 'Sarah Chen',
    role: 'CTO',
    company: 'FinTech Hub',
    content: 'CloudScale transformed our legacy infrastructure into a highly available GKE environment. Their billing support saved us 40% in the first quarter.',
    image: 'https://picsum.photos/100/100?random=1'
  },
  {
    name: 'James Wilson',
    role: 'DevOps Lead',
    company: 'Streamify',
    content: 'The migration was flawless. We moved 200TB of data with zero downtime. I cannot recommend their GCP expertise enough.',
    image: 'https://picsum.photos/100/100?random=2'
  }
];

const Home: React.FC = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white py-24 sm:py-32">
        <div className="absolute top-0 right-0 -z-10 h-full w-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-50 via-white to-white opacity-60"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-[#4285F4] text-xs font-bold uppercase tracking-wider mb-6 border border-blue-100">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              Official Google Cloud Partner
            </div>
            <h1 className="text-5xl sm:text-6xl font-bold tracking-tight text-slate-900 mb-8 leading-tight">
              Power Your Enterprise with <span className="gradient-text">Google Cloud</span>
            </h1>
            <p className="text-lg text-slate-600 mb-10 leading-relaxed">
              Accelerate your digital transformation with CloudScale. We provide end-to-end management, migration, and optimization for all your Google Cloud services.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#/contact" className="px-8 py-4 bg-[#4285F4] hover:bg-[#3367D6] text-white rounded-xl font-semibold shadow-xl shadow-blue-500/25 transition-all hover:-translate-y-1 active:scale-95">
                Start Free Consultation
              </a>
              <a href="#/services" className="px-8 py-4 bg-white hover:bg-slate-50 text-slate-900 border border-slate-200 rounded-xl font-semibold transition-all hover:-translate-y-1">
                View Services
              </a>
            </div>
          </div>
        </div>
        
        {/* Abstract shapes for decoration */}
        <div className="mt-20 flex justify-center opacity-40">
           <img src="https://picsum.photos/1200/400?cloud" alt="GCP Dashboard Preview" className="rounded-2xl border border-slate-200 shadow-2xl" />
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl mb-4">Our Cloud Expertise</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">Comprehensive solutions for every stage of your cloud journey.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service) => (
              <div key={service.id} className="bg-white p-8 rounded-2xl border border-slate-200 hover:border-[#4285F4] transition-all hover:shadow-xl group">
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-3">{service.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl mb-6">Why Enterprises Trust <span className="text-[#4285F4]">CloudScale</span></h2>
              <div className="space-y-6">
                {[
                  { title: 'Certified Experts', desc: 'Our team consists of 100% Google Cloud Certified professional architects and engineers.' },
                  { title: 'Billing Optimization', desc: 'We help you navigate complex cloud billing and reduce waste by up to 30%.' },
                  { title: '24/7 Premium Support', desc: 'Round-the-clock monitoring and incident response to keep your apps running.' },
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="flex-shrink-0 w-6 h-6 mt-1 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-slate-900 mb-1">{item.title}</h4>
                      <p className="text-slate-600">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:w-1/2 relative">
               <div className="aspect-square bg-blue-100 rounded-3xl overflow-hidden shadow-inner">
                  <img src="https://picsum.photos/600/600?tech" alt="Engineers at work" className="w-full h-full object-cover mix-blend-multiply opacity-80" />
               </div>
               <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-2xl shadow-2xl border border-slate-100">
                  <div className="flex items-center gap-4">
                    <div className="text-3xl font-bold text-[#4285F4]">99.9%</div>
                    <div className="text-xs text-slate-500 uppercase tracking-widest font-bold">Uptime<br/>Guarantee</div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0 0 L100 0 L100 100 L0 100 Z" fill="url(#grid)" />
            <defs>
              <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5"/>
              </pattern>
            </defs>
          </svg>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Loved by Engineering Teams</h2>
            <p className="text-slate-400">Success stories from teams running on the cloud.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {testimonials.map((t, idx) => (
              <div key={idx} className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 p-10 rounded-3xl">
                <p className="text-xl italic mb-8 text-slate-300">"{t.content}"</p>
                <div className="flex items-center gap-4">
                  <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full grayscale hover:grayscale-0 transition-all cursor-pointer" />
                  <div>
                    <h5 className="font-bold">{t.name}</h5>
                    <p className="text-sm text-slate-500">{t.role}, {t.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#4285F4] rounded-3xl p-12 text-center text-white relative overflow-hidden shadow-2xl shadow-blue-500/40">
            <div className="absolute top-0 right-0 p-4 opacity-20">
               <svg className="w-64 h-64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="white" />
                  <path d="M2 17L12 22L22 17" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M2 12L12 17L22 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </div>
            <h2 className="text-3xl font-bold mb-6 relative z-10">Ready to Scale with Google Cloud?</h2>
            <p className="text-blue-100 mb-10 text-lg relative z-10 max-w-xl mx-auto">
              Book a session with our cloud architects today and get a custom implementation plan.
            </p>
            <div className="flex justify-center relative z-10">
              <a href="#/contact" className="bg-white text-[#4285F4] px-8 py-4 rounded-xl font-bold hover:bg-slate-100 transition-all hover:scale-105 active:scale-95 shadow-xl">
                Get a Custom Quote
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
