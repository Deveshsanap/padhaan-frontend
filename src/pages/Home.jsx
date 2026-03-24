import { Link } from 'react-router-dom';
import { BookOpen, Users, CheckSquare, ArrowRight, FileText } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      
      {/* 1. HERO SECTION */}
      <section className="bg-blue-50 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-6">
            Scholarship access through <span className="text-blue-600">school-verified support</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            Helping under-resourced students discover and apply for credible scholarships through school engagement and structured information.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/scholarships" className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-2">
              <BookOpen size={20} /> View Scholarships
            </Link>
            <Link to="/get-involved" className="bg-white text-slate-700 border border-slate-300 px-8 py-3 rounded-lg font-medium hover:bg-slate-50 transition-colors">
              Partner with us
            </Link>
          </div>
        </div>
      </section>

      {/* 2. FOUNDER INTRO (Using your provided text and introphoto.jpeg) */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="w-full md:w-1/3 flex justify-center">
            <img 
              src="/introphoto.jpeg" 
              alt="Manya, Founder of Padhaan" 
              className="rounded-2xl shadow-lg w-64 h-64 object-cover object-top border-4 border-blue-50"
            />
          </div>
          <div className="w-full md:w-2/3">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Meet the Founder</h2>
            <p className="text-lg text-slate-700 leading-relaxed mb-4">
              Hi, I’m Manya! I founded <span className="font-semibold text-blue-600">Padhaan</span>, an initiative dedicated to helping students discover and access scholarships. I run workshops, collect resources, and am now building a website to make scholarship information accessible to everyone.
            </p>
            <p className="text-lg text-slate-700 leading-relaxed">
              Beyond Padhaan, I’m passionate about economics, psychology, and understanding how informal systems work in daily life. I also explore these interests through photojournalism and small research projects, documenting the world around me and finding the stories that often go unnoticed.
            </p>
          </div>
        </div>
      </section>

      {/* 3. WHAT WE DO (The 3 Pillars) */}
      <section className="bg-slate-50 py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">What We Do</h2>
            <p className="text-slate-600 mt-4 max-w-2xl mx-auto">Many scholarships exist, but students are unaware or lack the documentation to apply. We bridge that gap.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100">
              <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center text-blue-600 mb-6">
                <Users size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">School Engagement</h3>
              <p className="text-slate-600">Direct sessions in schools to spread scholarship awareness and work with teachers to identify academically capable students.</p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100">
              <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center text-green-600 mb-6">
                <FileText size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Documentation Guidance</h3>
              <p className="text-slate-600">Helping students prepare necessary documents like income certificates, report cards, IDs, and bank details required for applications.</p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100">
              <div className="bg-purple-100 w-12 h-12 rounded-lg flex items-center justify-center text-purple-600 mb-6">
                <BookOpen size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Scholarship Access</h3>
              <p className="text-slate-600">Collecting and organizing credible scholarship information from NGOs, CSR, and government sources so students can apply effectively.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. ON-GROUND ENGAGEMENT (Photo Grid using your assets) */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-bold text-slate-900">On-Ground Engagement</h2>
              <p className="text-slate-600 mt-2">Real impact through awareness sessions and guidance.</p>
            </div>
          </div>
          
          {/* Using sample filenames from your screenshot */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <img src="/IMG-20260316-WA0001.jpg" alt="Scholarship awareness session" className="w-full h-48 object-cover rounded-lg shadow-sm hover:opacity-90 transition-opacity" />
            <img src="/IMG-20260316-WA0003.jpg" alt="Document readiness guidance" className="w-full h-48 object-cover rounded-lg shadow-sm hover:opacity-90 transition-opacity" />
            <img src="/IMG-20260316-WA0004.jpg" alt="Student engagement" className="w-full h-48 object-cover rounded-lg shadow-sm hover:opacity-90 transition-opacity" />
            <img src="/IMG-20260316-WA0005.jpg" alt="School visit" className="w-full h-48 object-cover rounded-lg shadow-sm hover:opacity-90 transition-opacity" />
          </div>
          <p className="text-xs text-slate-400 mt-4 text-center">* All images adhere to strict privacy guidelines. No sensitive personal data is shown.</p>
        </div>
      </section>

      {/* 5. DOCUMENT READINESS CHECKLIST */}
      <section className="bg-blue-600 py-16 px-4 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8">Basic Documents to Keep Ready</h2>
          <div className="flex flex-wrap justify-center gap-4 text-left">
            {['Income certificate', 'School marksheets / report cards', 'Aadhaar or ID proof', 'Bank account details', 'Caste certificate (if required)'].map((doc, i) => (
              <div key={i} className="bg-blue-700/50 px-6 py-3 rounded-full flex items-center gap-3 backdrop-blur-sm border border-blue-500/30">
                <CheckSquare size={18} className="text-blue-300" />
                <span className="font-medium">{doc}</span>
              </div>
            ))}
          </div>
          <p className="mt-8 text-blue-200 text-sm italic">Note: Different scholarships require different documentation.</p>
        </div>
      </section>

    </div>
  );
}