
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="#4285F4" />
              </svg>
              <span className="text-lg font-bold tracking-tight">CloudScale</span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed">
              Empowering enterprises with world-class Google Cloud solutions. Your journey to the cloud starts here.
            </p>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-6">Services</h4>
            <ul className="space-y-4">
              <li><a href="#/services" className="text-slate-500 text-sm hover:text-[#4285F4] transition-colors">GKE Management</a></li>
              <li><a href="#/services" className="text-slate-500 text-sm hover:text-[#4285F4] transition-colors">Cloud Migration</a></li>
              <li><a href="#/services" className="text-slate-500 text-sm hover:text-[#4285F4] transition-colors">Compute Engine</a></li>
              <li><a href="#/services" className="text-slate-500 text-sm hover:text-[#4285F4] transition-colors">Security Audit</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-6">Company</h4>
            <ul className="space-y-4">
              <li><a href="#/about" className="text-slate-500 text-sm hover:text-[#4285F4] transition-colors">About Us</a></li>
              <li><a href="#/pricing" className="text-slate-500 text-sm hover:text-[#4285F4] transition-colors">Pricing</a></li>
              <li><a href="#" className="text-slate-500 text-sm hover:text-[#4285F4] transition-colors">Careers</a></li>
              <li><a href="#/contact" className="text-slate-500 text-sm hover:text-[#4285F4] transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-6">Newsletter</h4>
            <p className="text-slate-500 text-sm mb-4">Stay updated with the latest cloud trends.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="email@company.com" 
                className="bg-white border border-slate-200 rounded-lg px-4 py-2 text-sm w-full focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
              <button className="bg-[#4285F4] text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-[#3367D6] transition-colors">
                Join
              </button>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-400 text-xs text-center md:text-left">
            © {new Date().getFullYear()} CloudScale Solutions. Google Cloud and the Google Cloud logo are trademarks of Google LLC.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-slate-400 hover:text-slate-600"><span className="sr-only">Twitter</span><svg className="h-5 w-5 fill-current" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.84 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg></a>
            <a href="#" className="text-slate-400 hover:text-slate-600"><span className="sr-only">LinkedIn</span><svg className="h-5 w-5 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
