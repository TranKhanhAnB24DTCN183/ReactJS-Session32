const initialState = {
  value: 0
};

type CounterAction = { type: string; payload?: number };

export default function counterReducer(state = initialState, action: CounterAction) {
  switch (action.type) {
    case 'INCREMENT':
      return { ...state, value: state.value + 1 };
    case 'DECREMENT':
      return { ...state, value: state.value - 1 };
    case 'RESET':
      return { ...state, value: 0 };
    case 'RANDOM':
      return { ...state, value: action.payload ?? state.value };
    default:
      return state;
  }
}
  