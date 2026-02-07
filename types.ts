
export interface OfficeOfEducation {
  code: string;
  name: string;
}

export interface SchoolInfo {
  ATPT_OFCDC_SC_CODE: string;
  SD_SCHUL_CODE: string;
  SCHUL_NM: string;
  LCTN_SC_NM: string;
}

export interface MealInfo {
  MLSV_YMD: string;
  MMEAL_SC_NM: string; // Breakfast, Lunch, Dinner
  DDISH_NM: string;   // Menu items (contains <br/> and allergy info)
  CAL_INFO: string;   // Calories
  NTR_INFO: string;   // Nutritional info
}

export interface SearchParams {
  officeCode: string;
  schoolName: string;
  startDate: string;
  endDate: string;
}
