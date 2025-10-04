import React from 'react';
import { lazy , Suspense } from 'react';
import "bootstrap/dist/css/bootstrap.min.css"
import Loader from "./components/Loader/Loader"
import './App.css';
import NavBar from './components/Navbar/Navbar';
import {BrowserRouter, Route, Routes} from 'react-router-dom'
import Slider from 'react-slick';
import Home from './pages/Home';
import Shop from './pages/Shop'
import Footer from './components/Footer/Footer';
import Cart from './pages/Cart';

function App() {
  return (
    <Suspense fallback={<Loader/>}>
        <BrowserRouter>
          <NavBar/>
           <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/shop' element={<Shop />} />
            <Route path='/cart' element={<Cart/>}/>
          </Routes> 
          <Footer />
        </BrowserRouter>
    </Suspense>
  );
}

export default App;
