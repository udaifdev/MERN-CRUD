import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import UserLayout from './components/UserLayout.jsx';
import AdminLayout from './components/admin/AdminLayout.jsx';
import './index.css';
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom';
import { Provider } from 'react-redux';
import store from './store.js';
import HomeScreen from './screens/HomeScreen.jsx';
import LoginScreen from './screens/LoginScreen.jsx';
import SignupScreen from './screens/SignupScreen.jsx';
import ProfileScreen from './screens/ProfileScreen.jsx';
import PrivateRoute from './components/PrivateRoute.jsx';
import AdminPrivateRoute from './components/admin/AdminPrivateRoute.jsx';
import AdminLogin from './components/admin/AdminLogin.jsx';
import AdminHome from './components/admin/AdminHome.jsx';
import AddUser from './components/admin/AddUser.jsx';
import UpdateUser from './components/admin/UpdateUser.jsx';

const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route path='/' element={<UserLayout />}>
        <Route index={true} path='/' element={<HomeScreen />} />
        <Route path='/login' element={<LoginScreen />} />
        <Route path='/register' element={<SignupScreen />} />
        {/* Private User Route */}
        <Route path='' element={<PrivateRoute />}>
          <Route path='/profile' element={<ProfileScreen />} />
        </Route>
      </Route>

      {/* Admin Login (No layout wrapper to keep it completely plain, or you can give it a layout) */}
      <Route path='/admin' element={<AdminLogin />} />

      {/* Admin Protected Routes with Layout */}
      <Route path='' element={<AdminPrivateRoute />}>
        <Route path='/adminHome' element={<AdminLayout />}>
          <Route index={true} element={<AdminHome />} />
        </Route>
        <Route path='/addUser' element={<AdminLayout />}>
          <Route index={true} element={<AddUser />} />
        </Route>
        <Route path='/admin/update/:id' element={<AdminLayout />}>
          <Route index={true} element={<UpdateUser />} />
        </Route>
      </Route>
    </>
  )
);

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>
  </Provider>
);
