const initialState = {
  darkMode: false
};

type ThemeAction = {
  type: string;
  payload?: boolean;
};

export default function themeReducer(state = initialState, action: ThemeAction) {
  switch (action.type) {
    case 'TOGGLE_THEME':
      return { ...state, darkMode: action.payload ?? state.darkMode };
    default:
      return state;
  }
}
