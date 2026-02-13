
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="pt-32 pb-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-24">
          <h1 className="text-4xl font-bold text-slate-900 mb-6">Built for the <span className="text-[#4285F4]">Cloud-Native</span> Era</h1>
          <p className="text-lg text-slate-600 leading-relaxed">
            CloudScale was founded with a single mission: to make world-class infrastructure accessible to companies of all sizes. As an official Google Cloud Partner, we combine deep technical expertise with a relentless focus on customer success.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-32 items-center">
          <div>
            <img src="https://picsum.photos/800/600?office" alt="Our Team" className="rounded-3xl shadow-2xl" />
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-6">Our Vision</h2>
            <p className="text-slate-600 mb-8 leading-relaxed">
              We believe that infrastructure should be invisible. It should be reliable, secure, and infinitely scalable so that you can focus on what matters most—your product.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h4 className="text-4xl font-bold text-[#4285F4] mb-2">100+</h4>
                <p className="text-sm text-slate-500 uppercase font-bold">Clients Served</p>
              </div>
              <div>
                <h4 className="text-4xl font-bold text-[#4285F4] mb-2">500+</h4>
                <p className="text-sm text-slate-500 uppercase font-bold">Clusters Managed</p>
              </div>
              <div>
                <h4 className="text-4xl font-bold text-[#4285F4] mb-2">24/7</h4>
                <p className="text-sm text-slate-500 uppercase font-bold">Uptime Support</p>
              </div>
              <div>
                <h4 className="text-4xl font-bold text-[#4285F4] mb-2">15+</h4>
                <p className="text-sm text-slate-500 uppercase font-bold">GCP Certifications</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-slate-50 p-12 rounded-3xl text-center">
          <h2 className="text-2xl font-bold mb-4">Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-12">
            {[
              { title: 'Reliability First', desc: 'System stability is our highest priority in everything we build.' },
              { title: 'Security by Default', desc: 'No resource is ever deployed without proper security parameters.' },
              { title: 'Radical Transparency', desc: 'Clear communication about costs, incidents, and infrastructure.' }
            ].map((v, i) => (
              <div key={i}>
                <h3 className="text-lg font-bold mb-3">{v.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
