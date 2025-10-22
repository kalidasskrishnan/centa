import React from 'react';

const IndexSectionCta6: React.FC = () => {
    return (
        <section className="py-12 lg:py-16 overflow-hidden bg-gradient-to-br to-pink-50 via-purple-50 from-blue-50">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="max-w-2xl mx-auto text-center">
      {/* Heading */}
      <h2 className="mb-3 text-3xl sm:text-4xl lg:text-5xl font-semibold text-slate-900 tracking-tight">Get CENTA TQ Certified</h2>
      {/* Description */}
      <p className="mb-6 text-base text-slate-600">Become a globally certified educator in just 90 minutes — valid for 2 years&nbsp;🎉</p>
      {/* CTA Button */}
      <div className="mb-6">
        <button className="inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-white bg-indigo-600 rounded-xl hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors" type="button">Enroll Now - ₹999</button>
      </div>
      {/* Social Proof */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        {/* Avatar Stack */}
        <div className="flex -space-x-2">
          <img className="h-9 w-9 rounded-full border-2 border-white ring-1 ring-slate-200" src="https://static.shuffle.dev/uploads/files/4e/4e2d44e594b36a6846f3c363d2ea791433db5d7d/tq-teacher-3.png" alt="Teacher avatar" />
          <img className="h-9 w-9 rounded-full border-2 border-white ring-1 ring-slate-200" src="https://static.shuffle.dev/uploads/files/4e/4e2d44e594b36a6846f3c363d2ea791433db5d7d/tq-teacher-2.png" alt="Teacher avatar" />
          <img className="h-9 w-9 rounded-full border-2 border-white ring-1 ring-slate-200" src="https://static.shuffle.dev/uploads/files/4e/4e2d44e594b36a6846f3c363d2ea791433db5d7d/tq-teacher-1.png" alt="Teacher avatar" />
        </div>
        {/* Text */}
        <p className="text-base text-slate-600">
          Join
          <span className="font-semibold text-slate-900">100K+</span>
          teachers
        </p>
      </div>
    </div>
  </div>
</section>


    );
};

export default IndexSectionCta6;