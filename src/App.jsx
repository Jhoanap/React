import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Counter from './pages/Counter.jsx';
import Movie from './pages/Movie.jsx';
import './style.css'; 


export default function App() {
    return (
        <BrowserRouter>
            <nav>
                <Link to="/">Home</Link> | {" "}
                <Link to="/Counter">Counter</Link> | {" "}
                <Link to="/Movie">Movie</Link> | {" "}
            </nav>
       
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/Counter" element={<Counter />} />
                <Route path="/Movie" element={<Movie />} />
            </Routes>
          
        </BrowserRouter>
    );
}