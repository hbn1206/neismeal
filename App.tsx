
import React, { useState } from 'react';
import Header from './components/Header';
import SearchForm from './components/SearchForm';
import MealCard from './components/MealCard';
import { SearchParams, MealInfo, SchoolInfo } from './types';
import { DEFAULT_OFFICE } from './constants';
import { getSchoolInfo, getMealInfo } from './services/neisService';

const App: React.FC = () => {
  const [params, setParams] = useState<SearchParams>(() => {
    // Local date formatting helper to avoid timezone issues with toISOString()
    const getLocalFormat = (date: Date) => {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      return `${year}-${month}-${day}`;
    };

    const today = new Date();
    const end = new Date();
    end.setDate(today.getDate() + 6); // Default to a 1-week view

    return {
      officeCode: DEFAULT_OFFICE.code,
      schoolName: '', // Explicitly empty as requested
      startDate: getLocalFormat(today),
      endDate: getLocalFormat(end),
    };
  });

  const [meals, setMeals] = useState<MealInfo[]>([]);
  const [currentSchool, setCurrentSchool] = useState<SchoolInfo | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async () => {
    if (!params.schoolName.trim()) {
      alert('조회할 학교명을 입력해주세요.');
      return;
    }

    setLoading(true);
    setError(null);
    setMeals([]);

    try {
      // 1. Fetch school information using name and office code
      const schools = await getSchoolInfo(params.schoolName, params.officeCode);
      
      if (schools.length === 0) {
        setError('해당하는 학교를 찾을 수 없습니다. 교육청과 학교명을 다시 확인해주세요.');
        setCurrentSchool(null);
        setLoading(false);
        return;
      }

      // Automatically select the first school result
      const school = schools[0];
      setCurrentSchool(school);

      // 2. Fetch meal information for the selected school and date range
      const mealData = await getMealInfo(
        school.ATPT_OFCDC_SC_CODE,
        school.SD_SCHUL_CODE,
        params.startDate,
        params.endDate
      );

      if (mealData.length === 0) {
        setError('해당 기간에 등록된 급식 정보가 없습니다.');
      } else {
        setMeals(mealData);
      }
    } catch (err: any) {
      setError(err.message || '데이터를 불러오는 중 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />
      
      <main className="flex-1 w-full pb-20">
        <SearchForm 
          params={params} 
          setParams={setParams} 
          onSearch={handleSearch} 
          loading={loading}
        />

        <div className="max-w-6xl mx-auto px-4">
          {/* Active School Display */}
          {currentSchool && !loading && (
            <div className="bg-white border border-indigo-100 rounded-2xl p-5 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">{currentSchool.SCHUL_NM}</h2>
                  <p className="text-sm text-gray-500">{currentSchool.LCTN_SC_NM}</p>
                </div>
              </div>
              <div className="text-sm text-indigo-600 font-medium px-4 py-1.5 bg-indigo-50 rounded-full text-center">
                조회 범위: {params.startDate.replace(/-/g, '.')} ~ {params.endDate.replace(/-/g, '.')}
              </div>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-100 text-red-700 px-6 py-12 rounded-3xl text-center shadow-sm">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <p className="text-xl font-bold mb-2">{error}</p>
              <p className="text-gray-500">정확한 학교명을 입력했는지 다시 확인해주세요.</p>
            </div>
          )}

          {/* Loading State */}
          {loading && (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mb-4"></div>
              <p className="text-gray-500 font-medium">급식 정보를 불러오는 중입니다...</p>
            </div>
          )}

          {/* Results Grid */}
          {!loading && meals.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-fadeIn">
              {meals.map((meal, index) => (
                <MealCard key={`${meal.MLSV_YMD}-${index}-${meal.MMEAL_SC_NM}`} meal={meal} />
              ))}
            </div>
          )}

          {/* Empty State / Initial View */}
          {!loading && !currentSchool && !error && (
            <div className="py-24 text-center flex flex-col items-center bg-white rounded-3xl shadow-sm border border-gray-100">
              <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">학교를 검색해보세요</h2>
              <p className="text-gray-500 max-w-sm mx-auto">상단 드롭다운에서 교육청을 선택하고,<br />학교명을 입력하여 맛있는 급식 메뉴를 확인하세요.</p>
            </div>
          )}
        </div>
      </main>

      <footer className="bg-white border-t border-gray-100 py-10 px-4 text-center mt-auto">
        <p className="text-sm text-gray-400 font-medium">© 2024 학교 급식 정보 조회 서비스</p>
        <p className="text-xs text-gray-300 mt-1">데이터 출처: 나이스(NEIS) 교육정보 개방 포털</p>
      </footer>
    </div>
  );
};

export default App;
