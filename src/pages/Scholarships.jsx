import { useState, useMemo } from 'react';
import { Search, Filter, BookOpen, MapPin, IndianRupee, GraduationCap, ChevronRight, AlertCircle } from 'lucide-react';

// --- MOCK DATABASE (Sample of 5 - We can expand this to 30 later) ---
const mockScholarships = [
  {
    id: 1,
    name: "National Means-cum-Merit Scholarship",
    provider: "Government of India",
    grade: "Class 8",
    incomeLimit: 350000,
    incomeText: "Below ₹3.5 Lakh/year",
    amount: "₹12,000 / year",
    category: "All",
    type: "Merit-cum-Need",
    location: "Pan-India",
    deadline: "Oct 31, 2026",
    tags: ["Government", "School"]
  },
  {
    id: 2,
    name: "Vidyadhan Scholarship Program",
    provider: "Sarojini Damodaran Foundation",
    grade: "Class 11",
    incomeLimit: 200000,
    incomeText: "Below ₹2 Lakh/year",
    amount: "₹10,000 / year",
    category: "All",
    type: "Merit-based",
    location: "Maharashtra",
    deadline: "Aug 15, 2026",
    tags: ["NGO", "Higher Secondary"]
  },
  {
    id: 3,
    name: "Pre-Matric Scholarship for Minorities",
    provider: "Ministry of Minority Affairs",
    grade: "Class 1 to 10",
    incomeLimit: 100000,
    incomeText: "Below ₹1 Lakh/year",
    amount: "Admission & Tuition Fee + Maintenance",
    category: "Minority",
    type: "Need-based",
    location: "Pan-India",
    deadline: "Nov 15, 2026",
    tags: ["Government", "Minority"]
  },
  {
    id: 4,
    name: "HDFC Badhte Kadam Scholarship",
    provider: "HDFC Bank CSR",
    grade: "Class 11 to Undergraduate",
    incomeLimit: 600000,
    incomeText: "Below ₹6 Lakh/year",
    amount: "Up to ₹1,00,000",
    category: "All",
    type: "Merit-cum-Need",
    location: "Pan-India",
    deadline: "Sep 30, 2026",
    tags: ["CSR", "College"]
  },
  {
    id: 5,
    name: "Post-Matric Scholarship for SC Students",
    provider: "State Government",
    grade: "Class 11 & Above",
    incomeLimit: 250000,
    incomeText: "Below ₹2.5 Lakh/year",
    amount: "Full Tuition Fee + Allowance",
    category: "SC",
    type: "Need-based",
    location: "Maharashtra",
    deadline: "Dec 31, 2026",
    tags: ["State Govt", "SC/ST"]
  }
];

export default function Scholarships() {
  // --- STATE FOR FILTERS ---
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({
    grade: "All",
    income: "All",
    category: "All",
    type: "All"
  });
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // --- FILTERING ENGINE ---
  const filteredScholarships = useMemo(() => {
    return mockScholarships.filter(scholarship => {
      // Search matching
      const matchesSearch = scholarship.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            scholarship.provider.toLowerCase().includes(searchTerm.toLowerCase());
      
      // Dropdown matching
      const matchesGrade = filters.grade === "All" || scholarship.grade.includes(filters.grade) || scholarship.tags.includes(filters.grade);
      const matchesCategory = filters.category === "All" || scholarship.category === filters.category;
      const matchesType = filters.type === "All" || scholarship.type.includes(filters.type) || scholarship.tags.includes(filters.type);
      
      // Income logic (simplified for UI demonstration)
      let matchesIncome = true;
      if (filters.income !== "All") {
        const maxIncome = parseInt(filters.income);
        matchesIncome = scholarship.incomeLimit <= maxIncome;
      }

      return matchesSearch && matchesGrade && matchesCategory && matchesType && matchesIncome;
    });
  }, [searchTerm, filters]);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="bg-slate-50 min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-slate-900">Scholarship Database</h1>
          <p className="text-slate-600 mt-2">Find and filter verified opportunities based on your eligibility.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* LEFT COLUMN: FILTERS (Sticky on Desktop) */}
          <div className="lg:w-1/4">
            {/* Mobile Filter Toggle */}
            <button 
              onClick={() => setShowMobileFilters(!showMobileFilters)}
              className="w-full lg:hidden flex items-center justify-center gap-2 bg-white border border-slate-300 text-slate-700 py-3 rounded-lg font-medium mb-4 shadow-sm"
            >
              <Filter size={18} /> {showMobileFilters ? "Hide Filters" : "Show Filters"}
            </button>

            <div className={`bg-white p-6 rounded-xl shadow-sm border border-slate-200 lg:sticky lg:top-24 ${showMobileFilters ? 'block' : 'hidden lg:block'}`}>
              <div className="flex items-center gap-2 mb-6 pb-4 border-b border-slate-100">
                <Filter size={20} className="text-blue-600" />
                <h2 className="text-lg font-bold text-slate-900">Filters</h2>
              </div>

              {/* Search */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-700 mb-2">Search</label>
                <div className="relative">
                  <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
                  <input 
                    type="text" 
                    placeholder="Search name or provider..." 
                    className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-md text-sm focus:ring-blue-500 focus:border-blue-500 outline-none"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>

              {/* Education Level */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-700 mb-2">Education Level</label>
                <select name="grade" value={filters.grade} onChange={handleFilterChange} className="w-full p-2 border border-slate-300 rounded-md text-sm bg-white outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="All">All Levels</option>
                  <option value="Class 8">Class 8</option>
                  <option value="Class 10">Class 10</option>
                  <option value="Class 11">Class 11-12</option>
                  <option value="College">College / UG</option>
                </select>
              </div>

              {/* Family Income Limit */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-700 mb-2">Max Family Income</label>
                <select name="income" value={filters.income} onChange={handleFilterChange} className="w-full p-2 border border-slate-300 rounded-md text-sm bg-white outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="All">Any Income</option>
                  <option value="100000">Below ₹1 Lakh</option>
                  <option value="250000">Below ₹2.5 Lakh</option>
                  <option value="350000">Below ₹3.5 Lakh</option>
                  <option value="600000">Below ₹6 Lakh</option>
                </select>
              </div>

              {/* Category */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-700 mb-2">Category Eligibility</label>
                <select name="category" value={filters.category} onChange={handleFilterChange} className="w-full p-2 border border-slate-300 rounded-md text-sm bg-white outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="All">Open to All</option>
                  <option value="SC">SC</option>
                  <option value="ST">ST</option>
                  <option value="OBC">OBC</option>
                  <option value="Minority">Minority</option>
                </select>
              </div>

              {/* Scholarship Type */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-700 mb-2">Scholarship Type</label>
                <select name="type" value={filters.type} onChange={handleFilterChange} className="w-full p-2 border border-slate-300 rounded-md text-sm bg-white outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="All">All Types</option>
                  <option value="Government">Government Schemes</option>
                  <option value="CSR">CSR Initiatives</option>
                  <option value="Merit-based">Merit-based</option>
                  <option value="Need-based">Need-based</option>
                </select>
              </div>

              <button 
                onClick={() => {setSearchTerm(""); setFilters({grade: "All", income: "All", category: "All", type: "All"});}}
                className="w-full py-2 text-sm text-blue-600 font-medium hover:bg-blue-50 rounded-md transition-colors"
              >
                Clear All Filters
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN: SCHOLARSHIP GRID */}
          <div className="lg:w-3/4">
            
            <div className="mb-4 text-sm text-slate-500 font-medium">
              Showing {filteredScholarships.length} scholarships
            </div>

            {filteredScholarships.length === 0 ? (
              <div className="bg-white p-12 rounded-xl border border-slate-200 text-center">
                <Search className="mx-auto h-12 w-12 text-slate-300 mb-4" />
                <h3 className="text-lg font-medium text-slate-900">No scholarships found</h3>
                <p className="text-slate-500 mt-2">Try adjusting your filters or search term to find more results.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredScholarships.map((scholarship) => (
                  <div key={scholarship.id} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow flex flex-col h-full">
                    
                    {/* Card Header */}
                    <div className="p-6 border-b border-slate-100 flex-grow">
                      <div className="flex gap-2 flex-wrap mb-3">
                        {scholarship.tags.map(tag => (
                          <span key={tag} className="px-2 py-1 bg-blue-50 text-blue-700 text-[10px] font-bold uppercase tracking-wide rounded-md">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 mb-1 leading-tight">{scholarship.name}</h3>
                      <p className="text-sm text-slate-500 mb-4">{scholarship.provider}</p>
                      
                      {/* Key Details Grid */}
                      <div className="grid grid-cols-2 gap-y-3 text-sm">
                        <div className="flex items-start gap-2">
                          <GraduationCap size={16} className="text-slate-400 mt-0.5" />
                          <div>
                            <span className="block text-[10px] text-slate-400 uppercase font-semibold">For</span>
                            <span className="text-slate-700 font-medium">{scholarship.grade}</span>
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <IndianRupee size={16} className="text-slate-400 mt-0.5" />
                          <div>
                            <span className="block text-[10px] text-slate-400 uppercase font-semibold">Income Limit</span>
                            <span className="text-slate-700 font-medium">{scholarship.incomeText}</span>
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <MapPin size={16} className="text-slate-400 mt-0.5" />
                          <div>
                            <span className="block text-[10px] text-slate-400 uppercase font-semibold">Location</span>
                            <span className="text-slate-700 font-medium">{scholarship.location}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Card Footer (Action) */}
                    <div className="bg-slate-50 p-4 px-6 flex items-center justify-between border-t border-slate-100 mt-auto">
                      <div>
                        <span className="block text-[10px] text-slate-400 uppercase font-semibold">Benefit</span>
                        <span className="text-green-700 font-bold text-sm">{scholarship.amount}</span>
                      </div>
                      <button className="flex items-center gap-1 text-sm font-bold text-blue-600 hover:text-blue-800 transition-colors">
                        View Details <ChevronRight size={16} />
                      </button>
                    </div>

                  </div>
                ))}
              </div>
            )}

            {/* DISCLAIMER SECTION (As per manual) */}
            <div className="mt-12 bg-amber-50 border border-amber-200 rounded-xl p-6 flex gap-4">
              <AlertCircle className="text-amber-600 flex-shrink-0" size={24} />
              <div>
                <h4 className="text-sm font-bold text-amber-900 mb-1">Important Disclaimer</h4>
                <p className="text-sm text-amber-800 leading-relaxed">
                  Scholarship details are compiled from official government and institutional portals. Students are encouraged to verify eligibility, deadlines, and application procedures on the official website before applying[cite: 163, 164].
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}