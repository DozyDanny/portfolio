import "../../index.css";
import { Link } from 'react-router-dom';
import './AboutMe.css';

export default function AboutMe()
{
    return <>
        <h1 className="boujee-text" style={{paddingTop: 40, paddingBottom: 38}}>About me</h1>
        <p>I'm a software engineer who enjoys making things.</p>
        <p>In my spare time I play disc golf, read books (mostly fantasy), make music, and add stuff to this website.</p>
        <p className="about-me-inline-links">Most of my software projects are either coding assignments from university, or work projects. I do, however, have a small handful of personal projects I'm working on, which I've listed on this website under the <Link to="/projects">Projects</Link> page. I also started a <Link to="/blog">Blog</Link> which I intend to use as an avenue to share my learning as I continue down my career in IT.</p>
        <h2 style={{paddingBottom: 25}}>Other places you can find me:</h2>
        <h3><a href="https://github.com/dozydanny" target="_blank" rel="noopener noreferrer">Github</a></h3>
        <h3><a href="https://www.linkedin.com/in/daniel-hungness" target="_blank" rel="noopener noreferrer">LinkedIn</a></h3>
    </>
}