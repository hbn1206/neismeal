
import React from 'react';
import { MealInfo } from '../types';

interface MealCardProps {
  meal: MealInfo;
}

const MealCard: React.FC<MealCardProps> = ({ meal }) => {
  // Format date: 20231215 -> 2023년 12월 15일
  const formatDate = (dateStr: string) => {
    const year = dateStr.substring(0, 4);
    const month = dateStr.substring(4, 6);
    const day = dateStr.substring(6, 8);
    return `${year}년 ${month}월 ${day}일`;
  };

  // Clean dish name: Remove allergy numbers and <br/> tags
  const cleanMenu = (dishStr: string) => {
    return dishStr
      .replace(/\([0-9.]+\)/g, '') // Remove (1.2.3) style allergy info
      .split('<br/>')
      .map(item => item.trim())
      .filter(item => item.length > 0);
  };

  const menuItems = cleanMenu(meal.DDISH_NM);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col h-full hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-bold text-gray-800">{formatDate(meal.MLSV_YMD)}</h3>
          <span className="inline-block px-3 py-1 bg-indigo-50 text-indigo-600 text-xs font-bold rounded-full mt-1">
            {meal.MMEAL_SC_NM}
          </span>
        </div>
        {meal.CAL_INFO && (
          <div className="bg-green-50 px-3 py-1 rounded-lg">
            <span className="text-sm font-semibold text-green-700">{meal.CAL_INFO}</span>
          </div>
        )}
      </div>

      <div className="mt-4">
        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">오늘의 메뉴</p>
        <ul className="space-y-2">
          {menuItems.map((item, idx) => (
            <li key={idx} className="text-gray-700 font-medium flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-indigo-300 rounded-full"></span>
              {item}
            </li>
          ))}
        </ul>
      </div>

      {meal.NTR_INFO && (
        <div className="mt-auto pt-4 border-t border-gray-50">
          <p className="text-[10px] text-gray-400 leading-tight">
            영양정보: {meal.NTR_INFO.replace(/<br\/>/g, ', ')}
          </p>
        </div>
      )}
    </div>
  );
};

export default MealCard;
