
import React from 'react';
import { PricingPlan } from '../types';

const plans: PricingPlan[] = [
  {
    name: 'Standard Support',
    price: '$499',
    description: 'Perfect for small teams and startups starting their cloud journey.',
    features: ['Next-day response time', 'Billing management', 'Basic security audit', 'Monthly health checks']
  },
  {
    name: 'Professional',
    price: '$1,299',
    description: 'Designed for scaling companies with mission-critical applications.',
    isPopular: true,
    features: ['4-hour response time', 'GKE Cluster Management', 'Security Command Center', 'Cost optimization reports', '24/7 Monitoring']
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'Bespoke solutions for large organizations and complex environments.',
    features: ['15-min response time', 'Dedicated Architect', 'White-glove migration', 'Full disaster recovery', 'Multi-region compliance']
  }
];

const Pricing: React.FC = () => {
  return (
    <div className="pt-32 pb-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Simple, Transparent Pricing</h1>
          <p className="text-slate-600">Choose the support level that fits your business needs.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, idx) => (
            <div 
              key={idx} 
              className={`relative bg-white p-8 rounded-3xl border ${plan.isPopular ? 'border-[#4285F4] ring-4 ring-blue-500/10' : 'border-slate-200'} shadow-sm flex flex-col`}
            >
              {plan.isPopular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#4285F4] text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                  Most Popular
                </div>
              )}
              <div className="mb-8">
                <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  {plan.price !== 'Custom' && <span className="text-slate-500 text-sm">/month</span>}
                </div>
                <p className="text-slate-500 text-sm">{plan.description}</p>
              </div>
              
              <ul className="space-y-4 mb-10 flex-grow">
                {plan.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-center gap-3 text-sm text-slate-600">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <button className={`w-full py-4 rounded-xl font-bold transition-all ${plan.isPopular ? 'bg-[#4285F4] text-white hover:bg-[#3367D6]' : 'bg-slate-100 text-slate-900 hover:bg-slate-200'}`}>
                Get Started
              </button>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <p className="text-slate-500 text-sm italic">* GCP Infrastructure costs are billed separately by Google. Support fees are inclusive of management only.</p>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
