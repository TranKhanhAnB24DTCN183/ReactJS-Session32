import { createBrowserRouter } from 'react-router-dom';
import CounterView from '../view/CounterView';
import Profile from '../view/Profile';
import ChangeState from '../view/ChangeState';
import ListUser from '../view/ListUser';
import ThemeToggle from '../view/ThemeToggle';
import Register from '../view/Register';
import Login from '../view/Login';

const routers = createBrowserRouter([
  {
    path: '/counter',
    element: <CounterView />
  },
  {
    path: '/profile',
    element: <Profile />
  },
  {
    path: '/change',
    element: <ChangeState />
  },
  {
    path: '/list-user',
    element: <ListUser />
  },
  {
    path: '/theme',
    element: <ThemeToggle />
  },
  {
    path: '/register',
    element: <Register />
  },
  {
    path: '/login',
    element: <Login />
  }
]);

export default routers;
