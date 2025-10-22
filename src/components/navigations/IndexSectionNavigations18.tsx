import React, { useState } from "react";

const IndexSectionNavigations18: React.FC = () => {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <section>
      <nav className="bg-white">
        <div className="max-w-7xl mx-auto overflow-hidden">
          <div className="flex items-center justify-between px-4 sm:px-6 lg:px-8 py-2">
            {/* Logo */}
            <div className="w-auto">
              <div className="flex flex-wrap items-center">
                <div className="w-auto mr-14">
                  <a href="#" aria-label="Home">
                    <img
                      className="h-12"
                      src="https://static.shuffle.dev/uploads/files/4e/4e2d44e594b36a6846f3c363d2ea791433db5d7d/centa-logo.svg"
                      alt="Centa Logo"
                    />
                  </a>
                </div>
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="w-auto">
              <div className="flex flex-wrap items-center">
                <div className="w-auto hidden lg:block">
                  <ul className="flex items-center mr-10 gap-9">
                    <li>
                      <a
                        className="text-base font-medium text-slate-700 hover:text-slate-900 transition-colors"
                        href="#"
                      >
                        Courses
                      </a>
                    </li>
                    <li>
                      <a
                        className="text-base font-medium text-slate-700 hover:text-slate-900 transition-colors"
                        href="#"
                      >
                        Live Events
                      </a>
                    </li>
                    <li>
                      <a
                        className="text-base font-medium text-slate-700 hover:text-slate-900 transition-colors"
                        href="#"
                      >
                        Teacher Certification
                      </a>
                    </li>
                    <li>
                      <a
                        className="text-base font-medium text-slate-700 hover:text-slate-900 transition-colors"
                        href="#"
                      >
                        Community
                      </a>
                    </li>
                    <li>
                      <a
                        className="text-base font-medium text-slate-700 hover:text-slate-900 transition-colors"
                        href="#"
                      >
                        Job Search
                      </a>
                    </li>
                  </ul>
                </div>

                {/* Desktop Button */}
                <div className="w-auto hidden lg:block">
                  <button
                    className="px-6 py-2 text-base bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors whitespace-nowrap"
                    type="button"
                  >
                    My Account
                  </button>
                </div>

                {/* Mobile Menu Button */}
                <div className="w-auto lg:hidden">
                  <button
                    onClick={() => setMobileNavOpen(true)}
                    className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                    aria-label="Toggle menu"
                  >
                    <svg
                      className="w-6 h-6"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        d="M4 6h16M4 12h16M4 18h16"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Navigation Menu */}
          {mobileNavOpen && (
            <div className="fixed inset-0 z-50 lg:hidden">
              {/* Overlay */}
              <div
                className="fixed inset-0 bg-slate-900 bg-opacity-50"
                onClick={() => setMobileNavOpen(false)}
              />
              {/* Side Menu */}
              <nav className="fixed top-0 left-0 bottom-0 w-4/6 sm:max-w-xs bg-white h-full overflow-y-auto shadow-xl transform transition-transform duration-300 ease-out translate-x-0">
                <div className="flex flex-col h-full px-6 pt-6">
                  <div className="flex items-center justify-between mb-8">
                    <a className="inline-block" href="#" aria-label="Home">
                      <img
                        className="h-12"
                        src="https://static.shuffle.dev/uploads/files/4e/4e2d44e594b36a6846f3c363d2ea791433db5d7d/centa-logo.svg"
                        alt="Centa Logo"
                      />
                    </a>
                    <button
                      onClick={() => setMobileNavOpen(false)}
                      className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                      aria-label="Close menu"
                    >
                      <svg
                        width={24}
                        height={24}
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M6 18L18 6M6 6L18 18"
                          stroke="#111827"
                          strokeWidth={2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  </div>

                  <div className="flex-1 py-8">
                    <ul className="space-y-6">
                      <li className="text-sm font-bold text-indigo-600 uppercase tracking-wide mb-3 pointer-events-none">
                        For Teachers
                      </li>
                      <li>
                        <a className="block text-base font-medium text-slate-700 hover:text-indigo-600 transition-colors" href="#">
                          Courses
                        </a>
                      </li>
                      <li>
                        <a className="block text-base font-medium text-slate-700 hover:text-indigo-600 transition-colors" href="#">
                          Live Events
                        </a>
                      </li>
                      <li>
                        <a className="block text-base font-medium text-slate-700 hover:text-indigo-600 transition-colors" href="#">
                          Teacher Certification
                        </a>
                      </li>
                      <li>
                        <a className="block text-base font-medium text-slate-700 hover:text-indigo-600 transition-colors" href="#">
                          Community
                        </a>
                      </li>
                      <li>
                        <a className="block text-base font-medium text-slate-700 hover:text-indigo-600 transition-colors" href="#">
                          Job Search
                        </a>
                      </li>
                      <li className="border-t border-slate-200 pt-6"></li>
                      <li>
                        <a className="block text-base font-medium text-slate-700 hover:text-indigo-600 transition-colors" href="#">
                          For Schools
                        </a>
                      </li>
                      <li>
                        <a className="block text-base font-medium text-slate-700 hover:text-indigo-600 transition-colors" href="#">
                          For Parents
                        </a>
                      </li>
                      <li>
                        <a className="block text-base font-medium text-slate-700 hover:text-indigo-600 transition-colors" href="#">
                          For Governments
                        </a>
                      </li>
                    </ul>
                  </div>

                  <div className="pb-6">
                    <button
                      className="px-6 py-3 text-base bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition-colors w-full"
                      type="button"
                    >
                      My Account
                    </button>
                  </div>
                </div>
              </nav>
            </div>
          )}
        </div>
      </nav>
    </section>
  );
};

export default IndexSectionNavigations18;
