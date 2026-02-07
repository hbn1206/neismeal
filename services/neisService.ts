
import { NEIS_API_KEY } from '../constants';
import { SchoolInfo, MealInfo } from '../types';

const BASE_URL = 'https://open.neis.go.kr/hub';

/**
 * Fetch school information based on name and office code
 */
export async function getSchoolInfo(schoolName: string, officeCode: string): Promise<SchoolInfo[]> {
  const url = new URL(`${BASE_URL}/schoolInfo`);
  url.searchParams.append('KEY', NEIS_API_KEY);
  url.searchParams.append('Type', 'json');
  url.searchParams.append('SCHUL_NM', schoolName);
  url.searchParams.append('ATPT_OFCDC_SC_CODE', officeCode);

  try {
    const response = await fetch(url.toString());
    const data = await response.json();

    if (data.schoolInfo) {
      return data.schoolInfo[1].row;
    }
    
    if (data.RESULT && data.RESULT.CODE === 'INFO-200') {
      return []; // No results found
    }

    throw new Error(data.RESULT?.MESSAGE || '학교 정보를 불러오는 중 오류가 발생했습니다.');
  } catch (error) {
    console.error('Error fetching school info:', error);
    throw error;
  }
}

/**
 * Fetch meal information for a specific school and date range
 */
export async function getMealInfo(
  officeCode: string, 
  schoolCode: string, 
  startDate: string, 
  endDate: string
): Promise<MealInfo[]> {
  const url = new URL(`${BASE_URL}/mealServiceDietInfo`);
  url.searchParams.append('KEY', NEIS_API_KEY);
  url.searchParams.append('Type', 'json');
  url.searchParams.append('ATPT_OFCDC_SC_CODE', officeCode);
  url.searchParams.append('SD_SCHUL_CODE', schoolCode);
  url.searchParams.append('MLSV_FROM_YMD', startDate.replace(/-/g, ''));
  url.searchParams.append('MLSV_TO_YMD', endDate.replace(/-/g, ''));

  try {
    const response = await fetch(url.toString());
    const data = await response.json();

    if (data.mealServiceDietInfo) {
      return data.mealServiceDietInfo[1].row;
    }

    if (data.RESULT && data.RESULT.CODE === 'INFO-200') {
      return []; // No meals found
    }

    throw new Error(data.RESULT?.MESSAGE || '급식 정보를 불러오는 중 오류가 발생했습니다.');
  } catch (error) {
    console.error('Error fetching meal info:', error);
    throw error;
  }
}
