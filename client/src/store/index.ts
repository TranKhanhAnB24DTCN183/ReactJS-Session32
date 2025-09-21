// src/store/store.ts
import { combineReducers, legacy_createStore as createStore } from 'redux';
import counterReducer from './counterReducer';
import profileReducer from './profileReducer';
import companyReducer from './companyReducer';
import themeReducer from './themeReducer';
import userReducer from './listUserReducer';
import authReducer from './authReducer';

const rootReducer = combineReducers({
  counter: counterReducer,
  profile: profileReducer,
  company: companyReducer,
  theme: themeReducer,
  users: userReducer,
  auth: authReducer
});

const store = createStore(rootReducer);

export default store;
