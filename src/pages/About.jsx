import { ShieldCheck, Eye, School, Target } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-white min-h-screen">
      
      {/* 1. MISSION HEADER (CSR-Style Clean Look) */}
      <section className="bg-slate-900 text-white py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-blue-400 via-slate-900 to-slate-900"></div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6">
            Bridging the Scholarship Access Gap
          </h1>
          <p className="text-xl text-slate-300 leading-relaxed max-w-3xl mx-auto">
            We believe that financial constraints should never dictate a student's academic trajectory. Padhaan exists to make verified opportunities accessible through structured, on-ground support.
          </p>
        </div>
      </section>

      {/* 2. THE PROBLEM & THE INITIATIVE */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Why Padhaan Started</h2>
            <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
              <p>
                Every year, countless scholarships from government schemes, CSR initiatives, and private foundations go unclaimed. The issue isn't a lack of funds; it is a profound <strong className="text-slate-900">information and documentation gap</strong>.
              </p>
              <p>
                Academically capable students from under-resourced backgrounds often miss these life-changing opportunities simply because they are unaware they exist, or they lack the complex documentation required to apply.
              </p>
              <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-lg mt-8">
                <p className="text-blue-900 font-medium italic">
                  "Our initiative does not create scholarships; rather, we build the vital infrastructure needed to connect deserving students to the resources that already exist."
                </p>
              </div>
            </div>
          </div>
          
          {/* Founder Highlight mimicking a CSR Leadership message */}
          <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 shadow-sm relative">
            <div className="absolute -top-6 -left-6 bg-blue-600 text-white p-3 rounded-xl shadow-lg">
              <Target size={28} />
            </div>
            <div className="flex items-center gap-6 mb-6 mt-4">
              <img 
                src="/introphoto.jpeg" 
                alt="Manya" 
                className="w-20 h-20 rounded-full object-cover border-2 border-white shadow-md"
              />
              <div>
                <h3 className="text-xl font-bold text-slate-900">Manya</h3>
                <p className="text-sm text-blue-600 font-semibold uppercase tracking-wider">Founder, Padhaan</p>
              </div>
            </div>
            <p className="text-slate-600 italic leading-relaxed">
              "Beyond running workshops and collecting resources, I am passionate about understanding how informal systems work in daily life. Padhaan is my way of documenting the world around me and finding solutions for the stories that often go unnoticed."
            </p>
          </div>
        </div>
      </section>

      {/* 3. CORE PRINCIPLES (Crucial for institutional trust) */}
      <section className="bg-slate-50 py-20 px-4 sm:px-6 lg:px-8 border-t border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">Our Core Principles</h2>
            <p className="text-slate-600 mt-4 max-w-2xl mx-auto">Operating with the highest standards of integrity to protect students and build trust with our partner schools and NGOs.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
              <ShieldCheck className="text-blue-600 w-12 h-12 mb-6" />
              <h3 className="text-xl font-bold text-slate-900 mb-3">Strict Privacy</h3>
              <p className="text-slate-600 leading-relaxed">
                Student data is never made public. Information collected from schools is kept strictly confidential and accessed only by administrators for matching purposes.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
              <School className="text-blue-600 w-12 h-12 mb-6" />
              <h3 className="text-xl font-bold text-slate-900 mb-3">School Verification</h3>
              <p className="text-slate-600 leading-relaxed">
                We do not accept random submissions. We work directly with teachers and school administrators to identify and verify the credentials of high-potential students.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
              <Eye className="text-blue-600 w-12 h-12 mb-6" />
              <h3 className="text-xl font-bold text-slate-900 mb-3">Total Transparency</h3>
              <p className="text-slate-600 leading-relaxed">
                Every scholarship listed on our platform is thoroughly vetted. We clearly state eligibility criteria and provide direct links to official government and institutional portals.
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}