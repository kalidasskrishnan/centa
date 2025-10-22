import React from 'react';

const IndexSectionNavigations17: React.FC = () => {
    return (
        <nav className="bg-gray-900 text-white hidden md:block">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="flex items-center justify-start space-x-8 h-12">
      {/* Active page - thick white border */}
      <a href="#" className="text-sm font-semibold text-white border-b-4 border-white h-full flex items-center transition">For Teachers</a>
      {/* Inactive pages - transparent border */}
      <a href="#" className="text-sm font-medium text-gray-400 hover:text-white border-b-4 border-transparent h-full flex items-center transition">For Schools</a>
      <a href="#" className="text-sm font-medium text-gray-400 hover:text-white border-b-4 border-transparent h-full flex items-center transition">For Parents</a>
      <a href="#" className="text-sm font-medium text-gray-400 hover:text-white border-b-4 border-transparent h-full flex items-center transition">For Governments</a>
    </div>
  </div>
</nav>


    );
};

export default IndexSectionNavigations17;