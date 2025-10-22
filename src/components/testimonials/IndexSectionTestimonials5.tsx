import React from 'react';

const IndexSectionTestimonials5: React.FC = () => {
    return (
        <section className="relative py-12 lg:py-16 overflow-hidden bg-blue-50">
  <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    {/* Section Title */}
    <h2 className="mb-10 text-3xl sm:text-4xl lg:text-5xl font-semibold text-slate-900 text-center tracking-tight">What School Leaders Say?</h2>
    {/* Testimonials Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
      {/* Testimonial Card 1 - Manila */}
      <article className="flex flex-col justify-between px-6 py-5 bg-white/90 backdrop-blur-sm border border-slate-200 rounded-xl hover:shadow-md transition-shadow">
        <div className="space-y-4">
          {/* Author Info */}
          <div className="flex items-center gap-3">
            <img className="h-12 w-12 rounded-full object-cover ring-2 ring-slate-100" src="https://static.shuffle.dev/uploads/files/4e/4e2d44e594b36a6846f3c363d2ea791433db5d7d/tq-teacher-3.png" alt="Wade Warren" />
            <div>
              <h3 className="font-semibold text-base text-slate-900">Manila Carvalho</h3>
              <p className="text-sm text-slate-500">Founder &amp; Principal</p>
            </div>
          </div>
          {/* Testimonial Text */}
          <p className="text-base text-slate-700 leading-relaxed">The CENTA Test helps teachers assess their knowledge and improve — I've already registered.</p>
        </div>
        {/* Timestamp */}
        <div className="mt-5 pt-4 border-t border-slate-100">
          <p className="text-sm text-slate-500">Delhi Public School, Bangalore - East</p>
        </div>
      </article>
      {/* Testimonial Card 2 - Aditya */}
      <article className="flex flex-col justify-between px-6 py-5 bg-white/90 backdrop-blur-sm border border-slate-200 rounded-xl hover:shadow-md transition-shadow">
        <div className="space-y-4">
          {/* Author Info */}
          <div className="flex items-center gap-3">
            <img className="h-12 w-12 rounded-full object-cover ring-2 ring-slate-100" src="https://static.shuffle.dev/uploads/files/4e/4e2d44e594b36a6846f3c363d2ea791433db5d7d/tq-teacher-2.png" alt="Bessie Cooper" />
            <div>
              <h3 className="font-semibold text-base text-slate-900">Aditya Choudhury</h3>
              <p className="text-sm text-slate-500">Dean, Academics</p>
            </div>
          </div>
          {/* Testimonial Text */}
          <p className="text-base text-slate-700 leading-relaxed">CENTA results align perfectly with our internal evaluations — we want every teacher to know its standards.</p>
        </div>
        {/* Timestamp */}
        <div className="mt-5 pt-4 border-t border-slate-100">
          <p className="text-sm text-slate-500">Sunbeam Group of Schools, Varanasi</p>
        </div>
      </article>
      {/* Testimonial Card 3 - Asha */}
      <article className="flex flex-col justify-between px-6 py-5 bg-white/90 backdrop-blur-sm border border-slate-200 rounded-xl hover:shadow-md transition-shadow">
        <div className="space-y-4">
          {/* Author Info */}
          <div className="flex items-center gap-3">
            <img className="h-12 w-12 rounded-full object-cover ring-2 ring-slate-100" src="https://static.shuffle.dev/uploads/files/4e/4e2d44e594b36a6846f3c363d2ea791433db5d7d/tq-teacher-1.png" alt="Jacob Jones" />
            <div>
              <h3 className="font-semibold text-base text-slate-900">Asha Narayanan</h3>
              <p className="text-sm text-slate-500">Head of Curriculum &amp; Quality</p>
            </div>
          </div>
          {/* Testimonial Text */}
          <p className="text-base text-slate-700 leading-relaxed">CENTA Certification ensures teachers stay relevant and skilled — that's why our school prefers CENTA-certified educators.</p>
        </div>
        {/* Timestamp */}
        <div className="mt-5 pt-4 border-t border-slate-100">
          <p className="text-sm text-slate-500">Lodha Institute of Teacher Education, Thane</p>
        </div>
      </article>
    </div>
  </div>
</section>


    );
};

export default IndexSectionTestimonials5;