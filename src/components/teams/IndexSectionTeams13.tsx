import React from 'react';

const IndexSectionTeams13: React.FC = () => {
    return (
        <section className="py-12 lg:py-16 bg-white">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    {/* Header */}
    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 mb-10">
      <div className="max-w-3xl">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-slate-900 tracking-tight">Assessment Format &amp; Structure</h2>
        <p className="mt-3 text-base text-slate-600 leading-relaxed">Online assessment — works on laptop or smartphone. Camera and stable internet recommended.</p>
      </div>
      <div className="flex-shrink-0 lg:pt-2">
        <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-slate-200">
          <svg className="h-5 w-5 text-indigo-600 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 8v5l3 3" />
            <circle cx={12} cy={12} r={9} />
          </svg>
          <span className="text-sm font-semibold text-slate-900 whitespace-nowrap">90 mins · Online Mode</span>
        </span>
      </div>
    </div>
    {/* Main Grid */}
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-8 items-start">
      {/* Left Content - Quick Summary */}
      <div className="lg:col-span-3">
        <div className="rounded-xl border border-slate-200 bg-white px-6 py-5">
          <h3 className="text-xl sm:text-2xl font-semibold text-slate-900">Quick summary</h3>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">The assessment is MCQ-based across 4 sections. Total 40 questions, 100 marks — no negative marking.</p>
          {/* Info Cards Grid */}
          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-gradient-to-br to-purple-50 px-6 py-5 border from-blue-50 border-blue-100">
              <div className="text-sm text-slate-600 mb-1">Format</div>
              <div className="text-base font-semibold text-slate-900">MCQ — 4 Sections</div>
            </div>
            <div className="rounded-xl bg-gradient-to-br to-purple-50 px-6 py-5 border from-blue-50 border-blue-100">
              <div className="text-sm text-slate-600 mb-1">Duration</div>
              <div className="text-base font-semibold text-slate-900">90 Minutes</div>
            </div>
            <div className="rounded-xl bg-gradient-to-br to-purple-50 px-6 py-5 border from-blue-50 border-blue-100">
              <div className="text-sm text-slate-600 mb-1">Questions</div>
              <div className="text-base font-semibold text-slate-900">40</div>
            </div>
            <div className="rounded-xl bg-gradient-to-br to-purple-50 px-6 py-5 border from-blue-50 border-blue-100">
              <div className="text-sm text-slate-600 mb-1">Total Marks</div>
              <div className="text-base font-semibold text-slate-900">
                100 —
                <span className="text-slate-600 font-normal">No negative</span>
              </div>
            </div>
          </div>
          {/* Distribution Table */}
          <div className="mt-6">
            <h4 className="text-base font-semibold text-slate-900 mb-3">Section-wise distribution</h4>
            <div className="overflow-x-auto -mx-6 lg:mx-0">
              <div className="inline-block min-w-full align-middle">
                <div className="overflow-hidden">
                  <table className="min-w-full divide-y divide-slate-200">
                    <thead className="bg-slate-50">
                      <tr><th scope="col" className="py-3 px-4 text-left text-sm font-semibold text-slate-900">Section</th><th scope="col" className="py-3 px-4 text-center text-sm font-semibold text-slate-900">Questions</th><th scope="col" className="py-3 px-4 text-center text-sm font-semibold text-slate-900">Marks</th></tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 bg-white">
                      <tr>
                        <td className="py-3 px-4 text-sm text-slate-900">Subject Expertise</td>
                        <td className="py-3 px-4 text-center text-sm text-slate-600">12</td>
                        <td className="py-3 px-4 text-center text-sm text-slate-600">28</td>
                      </tr>
                      <tr className="bg-slate-50/50">
                        <td className="py-3 px-4 text-sm text-slate-900">Pedagogical Content Knowledge</td>
                        <td className="py-3 px-4 text-center text-sm text-slate-600">8</td>
                        <td className="py-3 px-4 text-center text-sm text-slate-600">20</td>
                      </tr>
                      <tr>
                        <td className="py-3 px-4 text-sm text-slate-900">Professional Competencies</td>
                        <td className="py-3 px-4 text-center text-sm text-slate-600">10</td>
                        <td className="py-3 px-4 text-center text-sm text-slate-600">28</td>
                      </tr>
                      <tr className="bg-slate-50/50">
                        <td className="py-3 px-4 text-sm text-slate-900">General Pedagogy</td>
                        <td className="py-3 px-4 text-center text-sm text-slate-600">10</td>
                        <td className="py-3 px-4 text-center text-sm text-slate-600">24</td>
                      </tr>
                    </tbody>
                    <tfoot className="bg-white border-t-2 border-slate-300">
                      <tr>
                        <td className="py-3 px-4 text-sm font-semibold text-slate-900">Grand Total</td>
                        <td className="py-3 px-4 text-center text-sm font-semibold text-slate-900">40</td>
                        <td className="py-3 px-4 text-center text-sm font-semibold text-slate-900">100</td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Right Content - Assessment Domains */}
      <div className="lg:col-span-2">
        <div className="rounded-xl border border-slate-200 bg-white px-6 py-5">
          <h4 className="text-xl font-semibold text-slate-900 mb-4">TQ Assessment Domains</h4>
          <div className="overflow-x-auto -mx-6 lg:mx-0">
            <div className="inline-block min-w-full align-middle">
              <div className="overflow-hidden">
                <table className="min-w-full divide-y divide-slate-200">
                  <thead className="bg-slate-50">
                    <tr><th scope="col" className="py-3 px-3 text-left text-sm font-semibold text-slate-900">Domain</th><th scope="col" className="py-3 px-3 text-left text-sm font-semibold text-slate-900">Grade Levels</th><th scope="col" className="py-3 px-3 text-center text-sm font-semibold text-slate-900">Syllabus</th></tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white">
                    <tr>
                      <td className="py-3 px-3 text-sm text-slate-900">Early Childhood</td>
                      <td className="py-3 px-3 text-sm text-slate-600">Pre-primary</td>
                      <td className="py-3 px-3 text-center"><a href="#" className="text-sm font-medium hover:underline transition-colors" style={{color: '#3DB0E4'}}>View</a></td>
                    </tr>
                    <tr className="bg-slate-50/50">
                      <td className="py-3 px-3 text-sm text-slate-900">Primary</td>
                      <td className="py-3 px-3 text-sm text-slate-600">Primary</td>
                      <td className="py-3 px-3 text-center"><a href="#" className="text-sm font-medium hover:underline transition-colors" style={{color: '#3DB0E4'}}>View</a></td>
                    </tr>
                    <tr>
                      <td className="py-3 px-3 text-sm text-slate-900">English</td>
                      <td className="py-3 px-3 text-sm text-slate-600">Pri. to Sr. Sec.</td>
                      <td className="py-3 px-3 text-center"><a href="#" className="text-sm font-medium hover:underline transition-colors" style={{color: '#3DB0E4'}}>View</a></td>
                    </tr>
                    <tr className="bg-slate-50/50">
                      <td className="py-3 px-3 text-sm text-slate-900">Hindi</td>
                      <td className="py-3 px-3 text-sm text-slate-600">Pri. to Sr. Sec.</td>
                      <td className="py-3 px-3 text-center"><a href="#" className="text-sm font-medium hover:underline transition-colors" style={{color: '#3DB0E4'}}>View</a></td>
                    </tr>
                    <tr>
                      <td className="py-3 px-3 text-sm text-slate-900">Mathematics</td>
                      <td className="py-3 px-3 text-sm text-slate-600">Pri. to Sr. Sec.</td>
                      <td className="py-3 px-3 text-center"><a href="#" className="text-sm font-medium hover:underline transition-colors" style={{color: '#3DB0E4'}}>View</a></td>
                    </tr>
                    <tr className="bg-slate-50/50">
                      <td className="py-3 px-3 text-sm text-slate-900">Science</td>
                      <td className="py-3 px-3 text-sm text-slate-600">Pri. to Sr. Sec.</td>
                      <td className="py-3 px-3 text-center"><a href="#" className="text-sm font-medium hover:underline transition-colors" style={{color: '#3DB0E4'}}>View</a></td>
                    </tr>
                    <tr>
                      <td className="py-3 px-3 text-sm text-slate-900">Social Science</td>
                      <td className="py-3 px-3 text-sm text-slate-600">Pri. to Sr. Sec.</td>
                      <td className="py-3 px-3 text-center"><a href="#" className="text-sm font-medium hover:underline transition-colors" style={{color: '#3DB0E4'}}>View</a></td>
                    </tr>
                    <tr className="bg-slate-50/50">
                      <td className="py-3 px-3 text-sm text-slate-900">Commerce</td>
                      <td className="py-3 px-3 text-sm text-slate-600">Sr. Secondary</td>
                      <td className="py-3 px-3 text-center"><a href="#" className="text-sm font-medium hover:underline transition-colors" style={{color: '#3DB0E4'}}>View</a></td>
                    </tr>
                    <tr>
                      <td className="py-3 px-3 text-sm text-slate-900">General Pedagogy</td>
                      <td className="py-3 px-3 text-sm text-slate-600">All</td>
                      <td className="py-3 px-3 text-center"><a href="#" className="text-sm font-medium hover:underline transition-colors" style={{color: '#3DB0E4'}}>View</a></td>
                    </tr>
                    <tr className="bg-slate-50/50">
                      <td className="py-3 px-3 text-sm text-slate-900">School Leader</td>
                      <td className="py-3 px-3 text-sm text-slate-600">All</td>
                      <td className="py-3 px-3 text-center"><a href="#" className="text-sm font-medium hover:underline transition-colors" style={{color: '#3DB0E4'}}>View</a></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>


    );
};

export default IndexSectionTeams13;