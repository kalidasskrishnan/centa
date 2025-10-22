import React from 'react';

const IndexSectionNumbers4: React.FC = () => {
    return (
        <section className="py-12 lg:py-16 bg-white">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    {/* Header */}
    <div className="max-w-2xl mb-10">
      <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white border border-slate-200">
        <svg className="h-5 w-5 text-indigo-600 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><circle cx={12} cy={8} r={7} /><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" /></svg>
        <span className="text-sm font-semibold text-slate-900">Registered Certification</span>
      </span>
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-slate-900 tracking-tight mt-5 mb-3">
        About CENTA
        <span className="text-indigo-600">Teaching Quotient</span>
      </h2>
      <p className="text-slate-600 leading-relaxed text-lg">A comprehensive assessment that evaluates the most fundamental competencies of teaching.</p>
    </div>
    {/* Key Info Grid */}
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 mb-10">
      {/* Assessment Details */}
      <div className="bg-gradient-to-br to-purple-50 rounded-xl px-6 py-5 border from-blue-50 border-blue-100">
        <h3 className="text-xl font-semibold text-slate-900 mb-4">Assessment</h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-base text-slate-600">Duration</span>
            <span className="text-base font-semibold text-slate-900">90 minutes</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-base text-slate-600">Mode</span>
            <span className="text-base font-semibold text-slate-900">Online</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-base text-slate-600">Certificate Validity</span>
            <span className="text-base font-semibold text-slate-900">2 years</span>
          </div>
        </div>
      </div>
      {/* Why Choose */}
      <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-white px-5 py-4 rounded-xl border border-slate-200 hover:shadow-sm transition-shadow">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 bg-indigo-50 p-2.5 rounded-lg">
              <svg className="h-5 w-5 text-indigo-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
              </svg>
            </div>
            <div>
              <p className="text-base font-semibold text-slate-900 mb-1">Research-backed</p>
              <p className="text-sm text-slate-600">Validated by education experts</p>
            </div>
          </div>
        </div>
        <div className="bg-white px-5 py-4 rounded-xl border border-slate-200 hover:shadow-sm transition-shadow">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 bg-indigo-50 p-2.5 rounded-lg">
              <svg className="h-5 w-5 text-indigo-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><circle cx={12} cy={8} r={7} /><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" /></svg>
            </div>
            <div>
              <p className="text-base font-semibold text-slate-900 mb-1">Official trademark</p>
              <p className="text-sm text-slate-600">Registered certification mark</p>
            </div>
          </div>
        </div>
        <div className="bg-white px-5 py-4 rounded-xl border border-slate-200 hover:shadow-sm transition-shadow">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 bg-indigo-50 p-2.5 rounded-lg">
              <svg className="h-5 w-5 text-indigo-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></svg>
            </div>
            <div>
              <p className="text-base font-semibold text-slate-900 mb-1">Proven track record</p>
              <p className="text-sm text-slate-600">A decade of trust</p>
            </div>
          </div>
        </div>
        <div className="bg-white px-5 py-4 rounded-xl border border-slate-200 hover:shadow-sm transition-shadow">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 bg-indigo-50 p-2.5 rounded-lg">
              <svg className="h-5 w-5 text-indigo-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx={9} cy={7} r={4} />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            </div>
            <div>
              <p className="text-base font-semibold text-slate-900 mb-1">Trusted by institutions</p>
              <p className="text-sm text-slate-600">Used by schools and governments</p>
            </div>
          </div>
        </div>
      </div>
    </div>
    {/* Video Section */}
    <div className="mb-10">
      <div className="max-w-4xl mx-auto">
        <div className="relative rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
          <div className="aspect-video">
            <iframe className="w-full h-full" src="https://www.youtube.com/embed/ID" title="CENTA Teaching Quotient Video" frameBorder={0} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
          </div>
        </div>
      </div>
    </div>
    {/* Two Column Section */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-8">
      {/* Left: Used For & Who Can Take */}
      <div className="space-y-8">
        <div>
          <h3 className="text-xl sm:text-2xl font-semibold text-slate-900 mb-4">Used For</h3>
          <div className="flex flex-wrap gap-2.5">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-50 text-sm font-medium text-slate-700 border border-slate-200">
              <svg className="h-4 w-4 text-slate-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><circle cx={12} cy={8} r={7} /><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" /></svg>
              Certification
            </span>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-50 text-sm font-medium text-slate-700 border border-slate-200">
              <svg className="h-4 w-4 text-slate-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <rect x={2} y={7} width={20} height={14} rx={2} ry={2} />
                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
              </svg>
              Recruitment
            </span>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-50 text-sm font-medium text-slate-700 border border-slate-200">
              <svg className="h-4 w-4 text-slate-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" /></svg>
              Promotion
            </span>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-50 text-sm font-medium text-slate-700 border border-slate-200">
              <svg className="h-4 w-4 text-slate-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              Appraisals
            </span>
          </div>
        </div>
        <div>
          <h3 className="text-xl sm:text-2xl font-semibold text-slate-900 mb-3">Who Can Take It?</h3>
          <p className="text-base text-slate-600 leading-relaxed mb-4">Any teacher by profession or interest looking to assess their teaching competency:</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex items-center gap-3 text-base text-slate-700">
              <svg className="h-5 w-5 text-indigo-600 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><polyline points="20 6 9 17 4 12" /></svg>
              Current teachers
            </div>
            <div className="flex items-center gap-3 text-base text-slate-700">
              <svg className="h-5 w-5 text-indigo-600 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><polyline points="20 6 9 17 4 12" /></svg>
              Aspiring educators
            </div>
            <div className="flex items-center gap-3 text-base text-slate-700">
              <svg className="h-5 w-5 text-indigo-600 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><polyline points="20 6 9 17 4 12" /></svg>
              Education professionals
            </div>
            <div className="flex items-center gap-3 text-base text-slate-700">
              <svg className="h-5 w-5 text-indigo-600 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><polyline points="20 6 9 17 4 12" /></svg>
              Subject specialists
            </div>
          </div>
        </div>
      </div>
      {/* Right: What You Get */}
      <div className="bg-gradient-to-br via-purple-50 to-pink-50 rounded-xl px-6 py-5 border from-blue-50">
        <h3 className="text-xl sm:text-2xl font-semibold text-slate-900 mb-4">What You Get</h3>
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 bg-white p-2.5 rounded-lg border border-indigo-100 shadow-sm">
              <svg className="h-5 w-5 text-indigo-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><circle cx={12} cy={8} r={7} /><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" /></svg>
            </div>
            <div className="flex-1">
              <p className="text-base font-semibold text-slate-900 mb-1">Digital Badge</p>
              <p className="text-sm text-slate-600 leading-relaxed">Shareable certification credential</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 bg-white p-2.5 rounded-lg border border-indigo-100 shadow-sm">
              <svg className="h-5 w-5 text-indigo-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
              </svg>
            </div>
            <div className="flex-1">
              <p className="text-base font-semibold text-slate-900 mb-1">Detailed Report</p>
              <p className="text-sm text-slate-600 leading-relaxed">Comprehensive performance analysis</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 bg-white p-2.5 rounded-lg border border-indigo-100 shadow-sm">
              <svg className="h-5 w-5 text-indigo-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" /></svg>
            </div>
            <div className="flex-1">
              <p className="text-base font-semibold text-slate-900 mb-1">Growth Recommendations</p>
              <p className="text-sm text-slate-600 leading-relaxed">Personalized development plan</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 bg-white p-2.5 rounded-lg border border-indigo-100 shadow-sm">
              <svg className="h-5 w-5 text-indigo-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <circle cx={12} cy={12} r={10} /><line x1={2} y1={12} x2={22} y2={12} />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
            </div>
            <div className="flex-1">
              <p className="text-base font-semibold text-slate-900 mb-1">Global Recognition</p>
              <p className="text-sm text-slate-600 leading-relaxed">Accepted worldwide</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>


    );
};

export default IndexSectionNumbers4;