
import React from 'react';
import { NAV_ITEMS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-cream border-t border-petal/50 py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-20">
          <div className="md:col-span-5 space-y-8">
            <div className="flex items-center gap-3">
              <div className="size-8 bg-earth-green rounded-full shadow-lg"></div>
              <span className="font-display font-bold text-3xl text-earth-green tracking-tighter">Gravita Oasis</span>
            </div>
            <p className="text-lg text-earth-green/70 leading-relaxed max-w-sm">
              Empowering healthcare organizations with precise compliance and operational excellence since 2021.
            </p>
            <div className="flex gap-4">
              <a href="#" className="size-12 rounded-full bg-sand flex items-center justify-center text-earth-green hover:bg-clay hover:text-white transition-all shadow-sm">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>
              </a>
              <a href="#" className="size-12 rounded-full bg-sand flex items-center justify-center text-earth-green hover:bg-clay hover:text-white transition-all shadow-sm">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect height="12" width="4" x="2" y="9"></rect><circle cx="4" cy="4" r="2"></circle></svg>
              </a>
            </div>
          </div>
          
          <div className="md:col-span-2 space-y-6">
            <h4 className="font-bold text-earth-green uppercase tracking-widest text-xs">Services</h4>
            <ul className="space-y-4 text-earth-green/60 text-sm font-medium">
              <li><a href="#" className="hover:text-clay transition-colors">OASIS Review</a></li>
              <li><a href="#" className="hover:text-clay transition-colors">ICD-10 Coding</a></li>
              <li><a href="#" className="hover:text-clay transition-colors">HIPAA Audit</a></li>
              <li><a href="#" className="hover:text-clay transition-colors">Regulatory Consulting</a></li>
            </ul>
          </div>
          
          <div className="md:col-span-2 space-y-6">
            <h4 className="font-bold text-earth-green uppercase tracking-widest text-xs">Company</h4>
            <ul className="space-y-4 text-earth-green/60 text-sm font-medium">
              <li><a href="#" className="hover:text-clay transition-colors">Our Mission</a></li>
              <li><a href="#" className="hover:text-clay transition-colors">Expert Team</a></li>
              <li><a href="#" className="hover:text-clay transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-clay transition-colors">Contact Us</a></li>
            </ul>
          </div>
          
          <div className="md:col-span-3 space-y-6">
            <h4 className="font-bold text-earth-green uppercase tracking-widest text-xs">Contact</h4>
            <div className="text-earth-green/60 leading-relaxed text-sm space-y-3 font-medium">
              <p>Gravita Oasis Review Solutions Pvt Ltd.</p>
              <p>1234 Harmony Lane, Austin, TX 78701</p>
              <a href="mailto:hello@gravitaoasis.com" className="text-clay block font-bold hover:underline">hello@gravitaoasis.com</a>
            </div>
          </div>
        </div>
        
        <div className="pt-10 border-t border-petal/50 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-earth-green/40 font-semibold uppercase tracking-wider">
            © 2024 Gravita Oasis. Professional Healthcare Compliance Services.
          </p>
          <div className="flex gap-8 text-xs text-earth-green/40 font-bold uppercase tracking-widest">
            <a href="#" className="hover:text-clay transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-clay transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
