import { useState } from 'react';
import { Building2, School, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';

export default function GetInvolved() {
  const [activeTab, setActiveTab] = useState('school'); // 'school' or 'ngo'

  return (
    <div className="bg-slate-50 min-h-screen">
      
      {/* 1. CSR-STYLE HERO SECTION */}
      <section className="bg-blue-900 text-white py-20 px-4 sm:px-6 lg:px-8 border-b-8 border-blue-600">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6">
            Partner for Collective Impact
          </h1>
          <p className="text-xl text-blue-100 leading-relaxed max-w-3xl mx-auto">
            Bridging the scholarship access gap requires a verified ecosystem. Whether you are a school identifying deserving students or an organization providing opportunities, your partnership makes the invisible gaps visible—and solvable.
          </p>
        </div>
      </section>

      {/* 2. MAIN ONBOARDING PORTAL */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto -mt-10 relative z-10">
        
        {/* Tab Navigation */}
        <div className="flex flex-col sm:flex-row bg-white rounded-t-2xl shadow-sm border border-slate-200 overflow-hidden">
          <button 
            onClick={() => setActiveTab('school')}
            className={`flex-1 py-6 px-8 flex items-center justify-center gap-3 text-lg font-bold transition-all ${
              activeTab === 'school' 
                ? 'bg-blue-50 text-blue-700 border-b-4 border-blue-600' 
                : 'bg-white text-slate-500 hover:bg-slate-50 border-b-4 border-transparent'
            }`}
          >
            <School size={24} /> Partner as a School
          </button>
          <button 
            onClick={() => setActiveTab('ngo')}
            className={`flex-1 py-6 px-8 flex items-center justify-center gap-3 text-lg font-bold transition-all ${
              activeTab === 'ngo' 
                ? 'bg-blue-50 text-blue-700 border-b-4 border-blue-600' 
                : 'bg-white text-slate-500 hover:bg-slate-50 border-b-4 border-transparent'
            }`}
          >
            <Building2 size={24} /> Partner as an NGO / CSR
          </button>
        </div>

        {/* Form Container */}
        <div className="bg-white p-8 md:p-12 rounded-b-2xl shadow-sm border border-t-0 border-slate-200">
          
          {/* --- SCHOOL FORM --- */}
          {activeTab === 'school' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="mb-8 border-b border-slate-100 pb-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-3">School Student Submission Portal</h2>
                <p className="text-slate-600">Securely submit verified data for academically capable students. This data remains strictly confidential and is used solely to match students with appropriate scholarship opportunities.</p>
              </div>

              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">School Name *</label>
                    <input type="text" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-600 focus:bg-white outline-none transition-all" placeholder="Enter full school name" required />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">School Contact Person *</label>
                    <input type="text" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-600 focus:bg-white outline-none transition-all" placeholder="Name and Designation" required />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Student Initials or ID *</label>
                    <input type="text" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-600 focus:bg-white outline-none transition-all" placeholder="e.g., AB-1042 (For Privacy)" required />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Grade / Class *</label>
                    <select className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-600 focus:bg-white outline-none transition-all" required>
                      <option value="">Select Grade</option>
                      <option value="8">Class 8</option>
                      <option value="9">Class 9</option>
                      <option value="10">Class 10</option>
                      <option value="11">Class 11</option>
                      <option value="12">Class 12</option>
                    </select>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Academic Performance</label>
                    <input type="text" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-600 focus:bg-white outline-none transition-all" placeholder="GPA / Percentage" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Family Income Bracket *</label>
                    <select className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-600 focus:bg-white outline-none transition-all" required>
                      <option value="">Select Bracket</option>
                      <option value="<1L">Below ₹1 Lakh</option>
                      <option value="1L-2.5L">₹1 Lakh - ₹2.5 Lakh</option>
                      <option value="2.5L-5L">₹2.5 Lakh - ₹5 Lakh</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Documentation Status</label>
                  <div className="flex flex-wrap gap-4 mt-2">
                    {['Income Certificate', 'Aadhaar', 'Marksheets', 'Bank Account'].map(doc => (
                      <label key={doc} className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer">
                        <input type="checkbox" className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-600" />
                        {doc} Ready
                      </label>
                    ))}
                  </div>
                </div>

                <div className="bg-amber-50 border border-amber-200 p-4 rounded-lg flex items-start gap-3 mt-8">
                  <input type="checkbox" id="consent" className="mt-1 w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-600" required />
                  <label htmlFor="consent" className="text-sm text-amber-900 leading-relaxed font-medium cursor-pointer">
                    I confirm that I have obtained necessary consent to share this basic, anonymized student profile with Padhaan for the sole purpose of scholarship matching.
                  </label>
                </div>

                <button type="submit" className="w-full bg-blue-600 text-white py-4 rounded-lg font-bold text-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 mt-6 shadow-sm">
                  Submit Student Profile <ArrowRight size={20} />
                </button>
              </form>
            </div>
          )}

          {/* --- NGO FORM --- */}
          {activeTab === 'ngo' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="mb-8 border-b border-slate-100 pb-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-3">Scholarship Listing Submission</h2>
                <p className="text-slate-600">Submit your organization's scholarship details to our verified database. Our team will review the criteria and publish it to our school network.</p>
              </div>

              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Organization / CSR Name *</label>
                    <input type="text" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-600 focus:bg-white outline-none transition-all" placeholder="E.g., HDFC Bank CSR" required />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Official Contact Email *</label>
                    <input type="email" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-600 focus:bg-white outline-none transition-all" placeholder="contact@organization.org" required />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Scholarship Name *</label>
                  <input type="text" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-600 focus:bg-white outline-none transition-all" placeholder="Exact title of the scholarship" required />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Eligibility Criteria *</label>
                    <textarea className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-600 focus:bg-white outline-none transition-all h-24" placeholder="Briefly describe who can apply (e.g., Class 10 girls from rural areas)" required></textarea>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Required Documents *</label>
                    <textarea className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-600 focus:bg-white outline-none transition-all h-24" placeholder="List the mandatory documents for application" required></textarea>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Maximum Income Limit (₹)</label>
                    <input type="number" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-600 focus:bg-white outline-none transition-all" placeholder="E.g., 300000" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Application Deadline</label>
                    <input type="date" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-600 focus:bg-white outline-none transition-all text-slate-600" />
                  </div>
                </div>

                <button type="submit" className="w-full bg-slate-900 text-white py-4 rounded-lg font-bold text-lg hover:bg-slate-800 transition-colors flex items-center justify-center gap-2 mt-6 shadow-sm">
                  Submit Scholarship for Review <ArrowRight size={20} />
                </button>
              </form>
            </div>
          )}

        </div>
      </section>

      {/* 3. TRUST & VERIFICATION BANNER */}
      <section className="bg-white py-12 px-4 border-t border-slate-200">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-slate-600">
          <div className="flex items-center gap-4">
            <div className="bg-green-100 p-3 rounded-full text-green-700">
              <ShieldCheck size={28} />
            </div>
            <div>
              <h4 className="font-bold text-slate-900">100% Data Privacy</h4>
              <p className="text-sm">Student identifiers are never made public.</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="bg-blue-100 p-3 rounded-full text-blue-700">
              <CheckCircle2 size={28} />
            </div>
            <div>
              <h4 className="font-bold text-slate-900">Manual Verification</h4>
              <p className="text-sm">All NGO entries are verified before listing.</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}