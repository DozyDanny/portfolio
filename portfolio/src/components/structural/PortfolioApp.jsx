import React, { useEffect, useState } from 'react';
import {BrowserRouter, Route, Routes } from 'react-router-dom';
import {Outlet} from "react-router-dom";

import PortfolioLayout from './PortfolioLayout';
import Home from '../content/Home';
import AboutMe from '../content/AboutMe';
import Projects from '../content/Projects';
import Blog from '../content/Blog';

function PortfolioApp() {
    return (
        <BrowserRouter basename={import.meta.env.BASE_URL}>
            <Routes>
                <Route path="/" element={<PortfolioLayout/>}>
                    <Route index element={<Home />}></Route>
                    <Route path="/about-me" element={<AboutMe/>}></Route>
                    <Route path="/projects" element={<Projects/>}></Route>
                    <Route path="/blog" element={<Blog/>}></Route>
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default PortfolioApp;