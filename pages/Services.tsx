
import React from 'react';

const Services: React.FC = () => {
  const categories = [
    {
      title: "Infrastructure",
      items: [
        { name: "Virtual Machines", desc: "Configuration and rightsizing for GCE instances." },
        { name: "GKE Clusters", desc: "Kubernetes orchestration for scalable apps." },
        { name: "Storage Solutions", desc: "Object, Block and File storage optimization." }
      ]
    },
    {
      title: "Data & AI",
      items: [
        { name: "BigQuery Setup", desc: "Enterprise data warehouse management." },
        { name: "Vertex AI", desc: "Deploying and scaling machine learning models." },
        { name: "Dataflow", desc: "Real-time stream and batch data processing." }
      ]
    },
    {
      title: "Security",
      items: [
        { name: "Cloud Armor", desc: "Enterprise-grade WAF and DDoS protection." },
        { name: "IAM Management", desc: "Strict least-privilege access controls." },
        { name: "Security Command Center", desc: "Continuous vulnerability scanning." }
      ]
    }
  ];

  return (
    <div className="pt-32 pb-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Managed Services</h1>
          <p className="text-slate-600 max-w-2xl">We don't just set up your cloud; we manage, monitor, and master it so you can focus on building your business.</p>
        </div>

        <div className="grid grid-cols-1 gap-16">
          {categories.map((cat, i) => (
            <div key={i}>
              <h2 className="text-xl font-bold text-[#4285F4] uppercase tracking-widest mb-8 flex items-center gap-4">
                {cat.title}
                <div className="h-px bg-slate-200 flex-grow"></div>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {cat.items.map((item, j) => (
                  <div key={j} className="p-8 border border-slate-100 rounded-2xl bg-slate-50 hover:bg-white hover:border-[#4285F4] hover:shadow-lg transition-all">
                    <h3 className="text-lg font-bold mb-2">{item.name}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 p-12 bg-slate-900 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">Need a specialized setup?</h2>
            <p className="text-slate-400">Our solution architects are ready to design your custom cloud architecture.</p>
          </div>
          <button className="bg-[#4285F4] text-white px-8 py-4 rounded-xl font-bold hover:bg-[#3367D6] transition-all">
            Talk to an Architect
          </button>
        </div>
      </div>
    </div>
  );
};

export default Services;
