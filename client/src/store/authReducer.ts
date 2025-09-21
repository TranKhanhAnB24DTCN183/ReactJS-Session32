const initialState = {
  registeredUser: null as null | { email: string; password: string }
};

type AuthAction = {
  type: string;
  payload?: { email: string; password: string };
};

export default function authReducer(state = initialState, action: AuthAction) {
  switch (action.type) {
    case 'REGISTER':
      return { ...state, registeredUser: action.payload || null };
    default:
      return state;
  }
}
