import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Brand Info */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <img src="/logo.jpeg" alt="Padhaan Logo" className="h-10 w-10 rounded-full grayscale opacity-80" />
            <span className="font-bold text-xl text-white">Padhaan</span>
          </div>
          <p className="text-sm text-slate-400 mb-4 pr-4">
            Connecting under-resourced students to verified scholarship opportunities through school engagement and structured guidance.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/scholarships" className="hover:text-white transition-colors">Scholarship Database</Link></li>
            <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
            <li><Link to="/get-involved" className="hover:text-white transition-colors">Partner as a School or NGO</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white font-semibold mb-4">Contact Us</h3>
          <p className="text-sm text-slate-400 mb-2">Reach out to us for collaborations or inquiries.</p>
          <a href="mailto:contact@padhaan.org" className="text-blue-400 hover:text-blue-300 font-medium text-sm">
            contact@padhaan.org
          </a>
          <p className="text-xs text-slate-500 mt-6">
            © {new Date().getFullYear()} Padhaan. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}