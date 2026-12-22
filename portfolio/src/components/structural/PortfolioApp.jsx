import { BrowserRouter, Route, Routes } from 'react-router-dom';

import PortfolioLayout from './PortfolioLayout';
import Home from '../content/Home';
import AboutMe from '../content/AboutMe';
import Projects from '../content/Projects';
import Blog from '../content/Blog';
import BlogPost from '../content/blog/BlogPost';
import NotFound from '../content/NotFound';

function PortfolioApp() {
    return (
        <BrowserRouter basename={import.meta.env.BASE_URL}>
            <Routes>
                <Route path="/" element={<PortfolioLayout/>}>
                    <Route index element={<Home />}></Route>
                    <Route path="/about-me" element={<AboutMe/>}></Route>
                    <Route path="/projects" element={<Projects/>}></Route>
                    <Route path="/blog" element={<Blog/>}></Route>
                    <Route path="blog/:slug" element={<BlogPost/>}></Route>
                    <Route path="*" element={<NotFound />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default PortfolioApp;