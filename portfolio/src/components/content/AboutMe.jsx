import "../../index.css";

export default function AboutMe(props)
{
    return <>
        <h1 className="boujee-text" style={{paddingTop: 40, paddingBottom: 38}}>About me</h1>
        <h3 style={{paddingBottom: 25}}>I'm a software engineer who enjoys making things.</h3>
        <h3 style={{paddingBottom: 25}}>In my spare time I play disc golf, read fantasy, make music, and add stuff to this website.</h3>
        <h2 style={{paddingBottom: 25}}>Other places you can find me:</h2>
        <h3><a href="https://github.com/dozydanny" target="_blank" rel="noopener noreferrer">Github</a></h3>
        <h3><a href="https://www.linkedin.com/in/daniel-hungness" target="_blank" rel="noopener noreferrer">LinkedIn</a></h3>
    </>
}