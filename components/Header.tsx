
import React from 'react';

const Header: React.FC = () => {
  return (
    <div className="bg-indigo-600 text-white pt-10 pb-20 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-3 mb-2">
          <div className="bg-white p-2 rounded-lg text-indigo-600">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold tracking-tight">학교 급식 정보 조회</h1>
        </div>
        <p className="text-indigo-100 opacity-90">전국의 학교 식단을 날짜별로 간편하게 확인해보세요.</p>
      </div>
    </div>
  );
};

export default Header;
