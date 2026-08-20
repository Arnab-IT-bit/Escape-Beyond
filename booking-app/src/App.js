import logo from './logo.svg';
import './App.css';
import Header from './Components/Header/Header';
import { BrowserRouter,Router,Routes,Route, RouterProvider } from 'react-router-dom';
import HomeBanner from './Components/HomeBanner/HomeBanner';
import Slider from './Components/Slider/Slider';
import CardDest from './Components/CardDest/CardDest';
import Footer from './Components/Footer/Footer';
import bannerImg1 from '../src/assets/bannerImg1.png'
import Banner from './Components/Banner/Banner';
import BlogCard from './Components/BlogCard/BlogCard';

import Form from './Components/Form/Form';
import Home from './Pages/Home';
import router from '../src/Routes/AppRoutes'
import "leaflet/dist/leaflet.css";

import { AuthProvider } from './Context/AuthContext';
function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
}

export default App;
