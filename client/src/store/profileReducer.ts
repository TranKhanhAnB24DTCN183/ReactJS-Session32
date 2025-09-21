const initialState = {
  user: [
    {
      id: 1,
      name: 'Tran Khanh An',
      age: 20,
      address: 'Ha Noi'
    }
  ]
};

type CounterAction = {
  type: string;
  payload?: any;
};
export default function counterReducer(state = initialState, action: CounterAction) {
  switch (action.type) {
    case 'ADD_USER':
      return { ...state, user: [...state.user, action.payload] };
    default:
      return state;
  }
}
