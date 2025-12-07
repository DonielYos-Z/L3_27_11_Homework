import { useState } from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";

import './App.css'
import Home from './pages/Home';
import About from './pages/About';
import Page404 from './pages/Page404';
import Header from './components/Header';
import Phones from './pages/Phones';
import PhoneInfo from './pages/PhoneInfo';
import VOD from './pages/VOD';
import MovieInfo from './pages/MovieInfo';


function App() {


    return (
        <BrowserRouter>
            {/* header */}
            <Header />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/phones" element={<Phones />} />
                <Route path="/phones/info/:id" element={<PhoneInfo />} />
                <Route path="/vod" element={<VOD />} />
                <Route path="/movieinfo/:id" element={<MovieInfo />} />
                <Route path="*" element={<Page404 />} />
            </Routes>
        </BrowserRouter>
    )
}

export default App
