import logo from './logo.svg';
import './App.css';
import Sidebar from './component/Sidebar';
import Navbar from './component/Navbar';
import { Route, Routes } from 'react-router-dom';
import AdminLayout from './AdminLayout/AdminLayout';

import Dashboard from './Pages/Dashboard';
import HomePageBuilder from './Pages/HomepageBuilder';
import DestinationCards from './Pages/DestinationCards';
import BlogPage from './Pages/BlogPage';
import HotelList from './Pages/HotelList';
import AddHotel from './Pages/AddHotel';
import ViewHotel from './Pages/ViewHotel';
import AdminLogin from './component/AdminLogin/AdminLogin';
import ProtectedRoute from './component/ProtectedRoute';
import Bookings from './Pages/Bookings';
import Users from './Pages/Users';
import Reviews from './Pages/Reviews';
import AssignRoles from './Pages/AssignRoles';
import Permissions from './Pages/Permissions';


function App() {
  return (
    <Routes>

    <Route
        path="/login"
        element={<AdminLogin />}
    />

    <Route
        path="/admin"
        element={
            <ProtectedRoute>
                <AdminLayout />
            </ProtectedRoute>
        }
    >

        <Route index element={<Dashboard />} />

        <Route
            path="/admin/home"
            element={<HomePageBuilder />}
        />

        <Route
            path="/admin/destination-cards"
            element={<DestinationCards />}
        />

        <Route
            path="/admin/blogs"
            element={<BlogPage />}
        />

        <Route
            path="/admin/hotels"
            element={<HotelList />}
        />

        <Route
            path="/admin/hotels/create"
            element={<AddHotel />}
        />

        <Route
            path="/admin/hotels/:id"
            element={<ViewHotel />}
        />
        <Route path='/admin/bookings' element = {<Bookings/>}/>
        <Route path='/admin/users' element={<Users/>} />
        <Route path='/admin/reviews' element={<Reviews/>} />
        <Route path='/admin/roles' element={<AssignRoles/>} />
        <Route path='/admin/permissions' element={<Permissions/>} />
    </Route>

</Routes>
  );
}

export default App;
