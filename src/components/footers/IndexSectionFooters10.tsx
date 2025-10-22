import React from 'react';

const IndexSectionFooters10: React.FC = () => {
    return (
        <footer className="relative py-12 lg:py-16 bg-white overflow-hidden">
  {/* Background Decoration */}
  <img className="absolute right-0 top-0 h-full w-full object-cover opacity-30" src="flaro-assets/images/footers/gradient2.svg" alt="" aria-hidden="true" />
  <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 lg:gap-8">
      {/* Logo Column */}
      <div className="col-span-2 sm:col-span-3 lg:col-span-2">
        <a className="inline-block" href="#" aria-label="Home">
          <img className="h-20" src="https://static.shuffle.dev/uploads/files/4e/4e2d44e594b36a6846f3c363d2ea791433db5d7d/centa-logo.svg" alt="Company Logo" />
        </a>
      </div>
      {/* Product Column */}
      <div className="col-span-1">
        <h3 className="mb-3 text-sm font-semibold text-slate-900 uppercase tracking-wider">FOR TEACHERS</h3>
        <ul className="space-y-2.5 removed">
          <li className="removed">
            <a className="text-base text-slate-600 hover:text-slate-900 transition-colors" href="#">Courses</a>
          </li>
          <li className=''>
            <a className="text-base text-slate-600 hover:text-slate-900 transition-colors" href="#">Live Events</a>
          </li>
          <li><a className="text-base text-slate-600 hover:text-slate-900 transition-colors" href="#">Teacher Certification</a></li>
          <li><a className="text-base text-slate-600 hover:text-slate-900 transition-colors" href="#">Community</a></li>
          <li><a className="text-base text-slate-600 hover:text-slate-900 transition-colors" href="#">Job Search</a></li>
        </ul>
      </div>
      {/* For Developers Column */}
      <div className="col-span-1">
        <h3 className="mb-3 text-sm font-semibold text-slate-900 uppercase tracking-wider">FOR SCHOOLS</h3>
        <ul className="space-y-2.5">
          <li><a className="text-base text-slate-600 hover:text-slate-900 transition-colors" href="#">CENTA for Schools</a></li>
          <li><a className="text-base text-slate-600 hover:text-slate-900 transition-colors" href="#">Teacher Certification</a></li>
          <li><a className="text-base text-slate-600 hover:text-slate-900 transition-colors" href="#">Teacher Training</a></li>
          <li><a className="text-base text-slate-600 hover:text-slate-900 transition-colors" href="#">Teacher as a Service</a></li>
        </ul>
      </div>
      {/* Resources Column */}
      <div className="col-span-1">
        <h3 className="mb-3 text-sm font-semibold text-slate-900 uppercase tracking-wider">FOR PARENTS</h3>
        <ul className="space-y-2.5">
          <li><a className="text-base text-slate-600 hover:text-slate-900 transition-colors" href="#">Hire a Tutor</a></li>
          <li><a className="text-base text-slate-600 hover:text-slate-900 transition-colors" href="#">Webinars</a></li>
          <li>
          </li><li>
          </li><li>
          </li></ul>
      </div>
      {/* Legal Column */}
      <div className="col-span-1">
        <h3 className="mb-3 text-sm font-semibold text-slate-900 uppercase tracking-wider">HELP &amp; LEGAL</h3>
        <ul className="space-y-2.5">
          <li><a className="text-base text-slate-600 hover:text-slate-900 transition-colors" href="#">Contact Us</a></li>
          <li><a className="text-base text-slate-600 hover:text-slate-900 transition-colors" href="#">Privacy Policy</a></li>
          <li><a className="text-base text-slate-600 hover:text-slate-900 transition-colors" href="#">Terms of Service</a></li>
          <li><a className="text-base text-slate-600 hover:text-slate-900 transition-colors" href="#">Refund Policy</a></li>
        </ul>
      </div>
    </div>
  </div>
</footer>


    );
};

export default IndexSectionFooters10;