// Kiểu dữ liệu User
export interface User {
  id: number;
  userName: string;
  gender: string;
  dateBirth: string;
  address: string;
}

const initialState: { users: User[] } = {
  users: [
    {
      id: 1,
      userName: 'Nguyen Van A',
      gender: 'Male',
      dateBirth: '2000-01-01',
      address: 'Hà Nội'
    },
    {
      id: 2,
      userName: 'Tran Thi B',
      gender: 'Female',
      dateBirth: '1999-05-12',
      address: 'TP. Hồ Chí Minh'
    }
  ]
};

type UserAction = { type: string; payload?: User };

export default function userReducer(state = initialState, action: UserAction) {
  switch (action.type) {
    case 'ADD_USER':
      return {
        ...state,
        users: [...state.users, action.payload!]
      };
    default:
      return state;
  }
}
