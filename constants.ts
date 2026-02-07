
import { OfficeOfEducation } from './types';

// Use Vite environment variable VITE_NEIS_API_KEY to avoid committing API keys.
// In development, create a `.env` file with `VITE_NEIS_API_KEY=your_key`.
export const NEIS_API_KEY = (import.meta.env?.VITE_NEIS_API_KEY as string) || '';

export const OFFICES_OF_EDUCATION: OfficeOfEducation[] = [
  { code: 'B10', name: '서울특별시교육청' },
  { code: 'C10', name: '부산광역시교육청' },
  { code: 'D10', name: '대구광역시교육청' },
  { code: 'E10', name: '인천광역시교육청' },
  { code: 'F10', name: '광주광역시교육청' },
  { code: 'G10', name: '대전광역시교육청' },
  { code: 'H10', name: '울산광역시교육청' },
  { code: 'I10', name: '세종특별자치시교육청' },
  { code: 'J10', name: '경기도교육청' },
  { code: 'K10', name: '강원도교육청' },
  { code: 'L10', name: '충청북도교육청' },
  { code: 'M10', name: '충청남도교육청' },
  { code: 'N10', name: '전라북도교육청' },
  { code: 'O10', name: '전라남도교육청' },
  { code: 'P10', name: '경상북도교육청' },
  { code: 'Q10', name: '경상남도교육청' },
  { code: 'R10', name: '제주특별자치도교육청' },
];

export const DEFAULT_OFFICE = OFFICES_OF_EDUCATION[0];
