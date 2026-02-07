
import React from 'react';
import { OFFICES_OF_EDUCATION } from '../constants';
import { SearchParams } from '../types';

interface SearchFormProps {
  params: SearchParams;
  setParams: React.Dispatch<React.SetStateAction<SearchParams>>;
  onSearch: () => void;
  loading: boolean;
}

const SearchForm: React.FC<SearchFormProps> = ({ params, setParams, onSearch, loading }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setParams(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch();
  };

  return (
    <div className="max-w-6xl mx-auto px-4 -mt-10 mb-10 relative z-10">
      <form 
        onSubmit={handleSubmit}
        className="bg-white rounded-3xl shadow-2xl p-6 md:p-8 flex flex-col lg:row items-stretch lg:items-end gap-6 border border-gray-100"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
          {/* Education Office Selection */}
          <div className="space-y-2">
            <label className="block text-sm font-bold text-gray-700 ml-1">교육청</label>
            <div className="relative">
              <select
                name="officeCode"
                value={params.officeCode}
                onChange={handleChange}
                className="w-full h-14 pl-4 pr-10 bg-gray-50 border-2 border-transparent rounded-2xl focus:border-indigo-500 focus:bg-white focus:outline-none transition-all appearance-none cursor-pointer text-gray-700 font-medium"
              >
                {OFFICES_OF_EDUCATION.map(office => (
                  <option key={office.code} value={office.code}>{office.name}</option>
                ))}
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          </div>

          {/* School Name Input */}
          <div className="space-y-2">
            <label className="block text-sm font-bold text-gray-700 ml-1">학교명</label>
            <input
              type="text"
              name="schoolName"
              value={params.schoolName}
              onChange={handleChange}
              placeholder="예: 서울고등학교"
              className="w-full h-14 px-4 bg-gray-50 border-2 border-transparent rounded-2xl focus:border-indigo-500 focus:bg-white focus:outline-none transition-all text-gray-700 font-medium placeholder:text-gray-300"
              required
            />
          </div>

          {/* Date Selection Group */}
          <div className="md:col-span-2 space-y-2">
            <label className="block text-sm font-bold text-gray-700 ml-1">조회 기간</label>
            <div className="flex items-center gap-2 h-14">
              <input
                type="date"
                name="startDate"
                value={params.startDate}
                onChange={handleChange}
                className="flex-1 h-full px-4 bg-gray-50 border-2 border-transparent rounded-2xl focus:border-indigo-500 focus:bg-white focus:outline-none transition-all text-gray-700 font-medium cursor-pointer"
              />
              <span className="text-gray-300 font-bold">~</span>
              <input
                type="date"
                name="endDate"
                value={params.endDate}
                onChange={handleChange}
                className="flex-1 h-full px-4 bg-gray-50 border-2 border-transparent rounded-2xl focus:border-indigo-500 focus:bg-white focus:outline-none transition-all text-gray-700 font-medium cursor-pointer"
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className={`w-full h-14 px-10 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl flex items-center justify-center gap-3 transition-all shadow-xl hover:shadow-indigo-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed`}
        >
          {loading ? (
            <svg className="animate-spin h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          ) : (
            <>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              급식 조회
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default SearchForm;
