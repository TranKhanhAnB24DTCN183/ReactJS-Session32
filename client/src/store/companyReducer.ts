const initialState = {
  company: 'Rikkei Academy'
};

type CompanyAction = {
  type: string;
};

export default function companyReducer(state = initialState, action: CompanyAction) {
  switch (action.type) {
    case 'CHANGE_COMPANY':
      return { ...state, company: 'RikkeiSoft' };
    default:
      return state;
  }
}
