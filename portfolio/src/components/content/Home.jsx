import "../../index.css";
import { useState, useEffect, useLayoutEffect, useRef } from 'react';
import { Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import ConnectFourImage from "../../assets/connectfour.png"
import MazeImage from "../../assets/maze.png"
import CalculatorImage from "../../assets/graphingcalculator.jpg"
import WebsiteImage from "../../assets/website.png"
import { Row, Col, Button, Card, CardBody, CardImg } from "react-bootstrap";

const navbarheight = 94

const roughheightofarrow = 100 // just an estimate

function getWindowDimensions() {
    const { innerWidth: width, innerHeight: height } = window;
    return {
        width,
        height
    };
}

export const ArrowSmallDownIcon = (props) => (
  <svg
    xmlns="http://w3.org"
    width="80"
    height="80"
    viewBox="0 0 6 16"
    {...props}
  >
    <path
      fillRule="evenodd"
      d="M4 7V5H2v2H0l3 4l3-4H4z"
      fill="currentColor"
    />
  </svg>
);

function handleScroll() {
    window.scroll({
      top: window.innerHeight - navbarheight,
      left: 0, 
      behavior: 'smooth',
    });
  }


export default function Home()
{
    const [windowDimensions, setWindowDimensions] = useState(getWindowDimensions());
    const [isHeroOverflowing, setIsHeroOverflowing] = useState(false);
    const heroRef = useRef(null);


    useEffect(() => {
        function handleResize() {
        setWindowDimensions(getWindowDimensions());
        }

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    useLayoutEffect(() => {
        const hero = heroRef.current;
        if (hero) {
            setIsHeroOverflowing(hero.scrollHeight > hero.clientHeight);
        }
    }, [windowDimensions]);

    return <>
        <Container ref={heroRef} style={{height: `calc(100svh - 94px)`, alignContent: 'center'}}>
            <h1 className="boujee-text">Daniel Hungness</h1>
            <h3>Software Engineer focusing on Business Automation and Application Development</h3>
            <subtitle>Skills including</subtitle>
            <ul>
                <li>C# .NET APIs</li>
                <li>Microsoft Azure</li>
                <li>Kubernetes</li>
                <li>SQL Databases</li>
                <li>Azure Functions</li>
                <li>Azure Pipelines</li>
                <li>Unit testing, Regression testing, and Test Driven Development</li>
            </ul>
        </Container>

         {/*!isHeroOverflowing && <Container style={{alignContent: 'center'}}> */}
            {/* <button */}
                {/* onClick={handleScroll} */}
                {/* style={{ */}
                   {/* display: 'flex', */}
                    {/* alignItems: 'center', */}
                    {/* gap: '6px', */}
                    {/* background: 'none', */}
                    {/* border: 'none', */}
                    {/* padding: 0, */}
                    {/* color: '#fff', */}
                    {/* margin: '0 auto' */}
                {/* }} */}
                {/* > */}
                {/* <ArrowSmallDownIcon /> */}
            {/* </button> */}
        {/* </Container>} */}

        <Container style={{paddingTop: 100}}>
            <h1 className="boujee-text" style={{paddingTop: 40}}>Projects</h1>
            <Row>
                <Col sm={6} md={3} style={{ marginBottom: '1em' }}>
                    <Card as={Link} to="/projects" style={{ height: '100%', backgroundColor: "#0d1322"}}>
                        <CardImg
                            alt="Graphing Calculator"
                            src={CalculatorImage}
                            style={{ height: '7rem', objectFit: 'cover' }}
                            top
                        />
                        <CardBody>
                            <p>Graphing Calculator</p>
                        </CardBody>
                    </Card>
                </Col>
                <Col sm={6} md={3} style={{ marginBottom: '1em' }}>
                    <Card as={Link} to="/projects" style={{ height: '100%', backgroundColor: "#0d1322"}}>
                        <CardImg
                            alt="Graphing Calculator"
                            src={WebsiteImage}
                            style={{ height: '7rem', objectFit: 'cover' }}
                            top
                        />
                        <CardBody>
                            <p>Portfolio Website</p>
                        </CardBody>
                    </Card>
                </Col>
                <Col sm={6} md={3} style={{ marginBottom: '1em' }}>
                    <Card as={Link} to="/projects" style={{ height: '100%', backgroundColor: "#0d1322"}}>
                        <CardImg
                            alt="ConnectFour"
                            src={ConnectFourImage}
                            style={{ height: '7rem', objectFit: 'cover' }}
                            top
                        />
                        <CardBody>
                            <p>Connect Four</p>
                        </CardBody>
                    </Card>
                </Col>
                <Col sm={6} md={3} style={{ marginBottom: '1em' }}>
                    <Card as={Link} to="/projects" style={{ height: '100%', backgroundColor: "#0d1322"}}>
                        <CardImg
                            alt="Maze Solver"
                            src={MazeImage}
                            style={{ height: '7rem', objectFit: 'cover' }}
                            top
                        />
                        <CardBody>
                            <p>Maze Solver</p>
                        </CardBody>
                    </Card>
                </Col>
            </Row>


        </Container>

        <Container style={{paddingTop: 100}}>
            <h1 style={{paddingTop: 40, paddingBottom: 30}} className="boujee-text">Experience</h1>
            {/* <Button className="boujee-button">View Resume as PDF</Button> */}

            <h2 style={{paddingBottom: 17, paddingTop: 0}}>TruStage</h2>

            <Col style={{paddingLeft: 60}}>
                <Row>
                    <Col>
                        <h3>Application Analyst II</h3>
                    </Col>
                    <Col>
                        <div style={{ textAlign: 'right' }}>
                            <subtitle>July 2025 - Present</subtitle>
                        </div>
                    </Col>
                </Row>
                <subtitle>C#, .NET</subtitle>
                <ul>
                    <li>Continuing on the Life Products team</li>
                </ul>
                <Row>
                    <Col>
                        <h3>Application Analyst I</h3>
                    </Col>
                    <Col>
                        <div style={{ textAlign: 'right' }}>
                            <subtitle>August 2024 - June 2025</subtitle>
                        </div>
                    </Col>
                </Row>
                <subtitle>C#, .NET</subtitle>
                <ul>
                    <li>Working on the Life Products team</li>
                </ul>
                <Row>
                    <Col>
                        <h3>IT Intern</h3>
                    </Col>
                    <Col>
                        <div style={{ textAlign: 'right' }}>
                            <subtitle>June 2024 - August 2024</subtitle>
                        </div>
                    </Col>
                </Row>
                <subtitle>C#, .NET</subtitle>
                <ul>
                    <li>Built unit tests into CI/CD pipelines</li>
                    <li>Served as a project lead for a user story</li>
                    <li>Provided bug fixes to business applications</li>
                </ul>
                <Row>
                    <Col>
                        <h3>IT Intern</h3>
                    </Col>
                    <Col>
                        <div style={{ textAlign: 'right' }}>
                            <subtitle>June 2023 - August 2023</subtitle>
                        </div>
                    </Col>
                </Row>
                <subtitle>SQL, Agile Software Development</subtitle>
                <ul>
                    <li>Gained experience with the Agile software development</li>
                    <li>Learned SQL</li>
                    <li>Learned Azure Pipelines</li>
                </ul>
            </Col>

            <h2 style={{paddingBottom: 17}}>University of Wisconsin-Madison</h2>

            <Col style={{paddingLeft: 60}}>
                <Row>
                    <Col>
                        <h3>B.S. in Computer Science</h3>
                    </Col>
                    <Col>
                        <div style={{ textAlign: 'right' }}>
                            <subtitle>2020 - 2024</subtitle>
                        </div>
                    </Col>
                </Row>
            </Col>


            
            <h1 style={{paddingBottom: 300}}></h1>
        </Container>
        <h4 style={{textAlign: 'center'}}>🐊 <span style={{fontFamily: 'monospace'}}>You've made it to the bottom!</span></h4>
    </>
}
