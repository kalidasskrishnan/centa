import React from 'react';

const IndexSectionHeaders16: React.FC = () => {
    return (
        <section className="bg-blue-50">
  <div className="overflow-hidden pt-12 lg:pt-16">
    <div className="max-w-7xl px-4 sm:px-6 lg:px-8 mx-auto">
      <div className="flex flex-wrap -m-8">
        <div className="w-full md:w-1/2 p-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-5 bg-green-50 border border-green-200 rounded-full"><a className="text-sm font-semibold text-slate-900" href="#">Next Slot: Only 23 seats left ⚡</a></div>
          <h1 className="mb-5 text-5xl sm:text-6xl lg:text-7xl font-semibold md:max-w-xl leading-tight text-slate-900 tracking-tight">CENTA Teaching Quotient</h1>
          <p className="mb-8 text-lg text-slate-600 leading-relaxed max-w-xl font-medium">Internationally Recognized Certification Test for Teachers</p>
          <div className="flex flex-wrap gap-3 mb-10">
            <div className="w-full md:w-auto">
              <button className="px-6 py-3 text-base bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors w-full" type="button">Enroll Now - ₹999</button>
            </div>
            <div className="w-full md:w-auto">
              <button className="inline-flex items-center justify-center gap-2 px-6 py-3 text-base bg-white border border-slate-200 text-slate-900 font-semibold rounded-xl hover:border-slate-300 hover:bg-slate-50 transition-colors w-full" type="button">
                <svg xmlns="http://www.w3.org/2000/svg" width={19} height={18} viewBox="0 0 19 18" fill="none" className=''>
                  <path d="M4.75 3.75C3.64543 3.75 2.75 4.64543 2.75 5.75V11.75C2.75 12.8546 3.64543 13.75 4.75 13.75H6.5V16.5L9.5 13.75H14.25C15.3546 13.75 16.25 12.8546 16.25 11.75V5.75C16.25 4.64543 15.3546 3.75 14.25 3.75H4.75Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="6.5" cy="8.75" r="0.75" fill="currentColor" /><circle cx="9.5" cy="8.75" r="0.75" fill="currentColor" /><circle cx="12.5" cy="8.75" r="0.75" fill="currentColor" />
                </svg>
                <span>Questions? Chat with Us</span>
              </button>
            </div>
          </div>
          {/* Upcoming Batches - Desktop/Tablet Only */}
          <div className="mb-5 hidden md:block">
            <p className="mb-3 text-sm text-slate-600 font-semibold uppercase tracking-wider">AVAILABLE ONLINE TEST SLOTS</p>
            <div className="flex gap-3 overflow-x-auto pb-4">
              <div className="flex-shrink-0">
                <div className="px-5 py-4 bg-white border border-slate-200 rounded-xl hover:border-slate-300 hover:shadow-sm transition-all">
                  <p className="text-base font-semibold text-slate-900 mb-1 whitespace-nowrap">Oct 15, 2025</p>
                  <p className="text-sm text-slate-600 font-medium whitespace-nowrap">10:00 AM IST</p>
                  <p className="mt-2 whitespace-nowrap text-sm text-red-600">23 seats left ⚡</p>
                </div>
              </div>
              <div className="flex-shrink-0">
                <div className="px-5 py-4 bg-white border border-slate-200 rounded-xl hover:border-slate-300 hover:shadow-sm transition-all">
                  <p className="text-base font-semibold text-slate-900 mb-1 whitespace-nowrap">Nov 1, 2025</p>
                  <p className="text-sm text-slate-600 font-medium whitespace-nowrap">10:00 AM IST</p>
                  <p className="text-sm mt-2 whitespace-nowrap text-green-600">45 seats left</p>
                </div>
              </div>
              <div className="flex-shrink-0">
                <div className="px-5 py-4 bg-white border border-slate-200 rounded-xl hover:border-slate-300 hover:shadow-sm transition-all">
                  <p className="text-base font-semibold text-slate-900 mb-1 whitespace-nowrap">Nov 20, 2025</p>
                  <p className="text-sm text-slate-600 font-medium whitespace-nowrap">2:00 PM IST</p>
                  <p className="text-sm mt-2 whitespace-nowrap text-green-600">50 seats left</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="w-full md:w-1/2 p-8">
          <img className="w-full h-auto transform hover:-translate-y-4 transition-transform duration-500" src="flaro-assets/images/headers/header.png" alt="CENTA Teaching Quotient" />
        </div>
        {/* Upcoming Batches - Mobile Only (Below Image) */}
        <div className="w-full p-8 pt-0 md:hidden">
          <div className="mb-8">
            <p className="mb-3 text-sm text-slate-600 font-semibold uppercase tracking-wider">AVAILABLE ONLINE TEST SLOTS</p>
            <div className="flex gap-3 overflow-x-auto pb-4 snap-x snap-mandatory">
              <div className="flex-shrink-0 snap-start">
                <div className="px-5 py-4 bg-white border border-slate-200 rounded-xl hover:border-slate-300 hover:shadow-sm transition-all">
                  <p className="text-base font-semibold text-slate-900 mb-1 whitespace-nowrap">Oct 15, 2025</p>
                  <p className="text-sm text-slate-600 font-medium whitespace-nowrap">10:00 AM IST</p>
                  <p className="mt-2 whitespace-nowrap text-sm text-red-600">23 seats left ⚡</p>
                </div>
              </div>
              <div className="flex-shrink-0 snap-start">
                <div className="px-5 py-4 bg-white border border-slate-200 rounded-xl hover:border-slate-300 hover:shadow-sm transition-all">
                  <p className="text-base font-semibold text-slate-900 mb-1 whitespace-nowrap">Nov 1, 2025</p>
                  <p className="text-sm text-slate-600 font-medium whitespace-nowrap">10:00 AM IST</p>
                  <p className="text-sm mt-2 whitespace-nowrap text-green-600">45 seats left</p>
                </div>
              </div>
              <div className="flex-shrink-0 snap-start">
                <div className="px-5 py-4 bg-white border border-slate-200 rounded-xl hover:border-slate-300 hover:shadow-sm transition-all">
                  <p className="text-base font-semibold text-slate-900 mb-1 whitespace-nowrap">Nov 20, 2025</p>
                  <p className="text-sm text-slate-600 font-medium whitespace-nowrap">2:00 PM IST</p>
                  <p className="text-sm mt-2 whitespace-nowrap text-green-600">50 seats left</p>
                </div>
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

export default IndexSectionHeaders16;