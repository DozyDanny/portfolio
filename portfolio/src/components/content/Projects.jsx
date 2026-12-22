import ConnectFourImage from "../../assets/connectfour.png"
import MazeImage from "../../assets/maze.png"
import CalculatorImage from "../../assets/graphingcalculator.jpg"
import WebsiteImage from "../../assets/website.png"
import { Row, Col, Button, Card, CardBody, CardImg } from "react-bootstrap";

export default function Projects()
{
    const handleConnectFourRedirect = () => {
        window.open("https://github.com/DozyDanny/Connect4", "_blank");
    };

    const handleMazeRedirect = () => {
        window.open("https://github.com/DozyDanny/maze-solver", "_blank");
    };

    const handleCalculatorRedirect = () => {
        window.open("https://github.com/DozyDanny/GraphingCalculator", "_blank");
    };

    return <>
        <h1 className="boujee-text" style={{paddingTop: 40}}>Projects</h1>
        <h3 style={{marginBottom: '0.8em'}}>Games, desktop apps, and other projects I&apos;ve made over the years. Primarily focused on interactive things</h3>
        <Row>
            <Col sm={12} md={6} lg={4} style={{ marginBottom: '1em' }}>
                <Card style={{ height: '100%', backgroundColor: "#0d1322"}}>
                    <CardImg
                        alt="Graphing Calculator"
                        src={CalculatorImage}
                        style={{ height: '15rem', objectFit: 'cover' }}
                        top
                    />
                    <CardBody>
                        <h2>Graphing Calculator</h2>
                        <subtitle>C#, .NET</subtitle>
                        <h4 style={{marginBottom: '0.7em'}}>Winforms graphing calculator with a few fun features</h4>
                        <Button onClick={handleCalculatorRedirect}>Source</Button>
                    </CardBody>
                </Card>
            </Col>
            <Col sm={12} md={6} lg={4} style={{ marginBottom: '1em' }}>
                <Card style={{ height: '100%', backgroundColor: "#0d1322"}}>
                    <CardImg
                        alt="Website"
                        src={WebsiteImage}
                        style={{ height: '15rem', objectFit: 'cover' }}
                        top
                    />
                    <CardBody>
                        <h2>Portfolio Website</h2>
                        <subtitle>React, JavaScript</subtitle>
                        <h4 style={{marginBottom: '0.7em'}}>My portfolio website written in Javascript and React</h4>
                        <Button onClick={() => window.open("https://github.com/DozyDanny/portfolio", "_blank")}>Source</Button>
                    </CardBody>
                </Card>
            </Col>
            <Col sm={12} md={6} lg={4} style={{ marginBottom: '1em' }}>
                <Card style={{ height: '100%', backgroundColor: "#0d1322"}}>
                    <CardImg
                        alt="ConnectFour"
                        src={ConnectFourImage}
                        style={{ height: '15rem', objectFit: 'cover' }}
                        top
                    />
                    <CardBody>
                        <h2>Connect Four</h2>
                        <subtitle>Java</subtitle>
                        <h4 style={{marginBottom: '0.7em'}}>Connect Four made with Java FX</h4>
                        <Button onClick={handleConnectFourRedirect}>Source</Button>
                    </CardBody>
                </Card>
            </Col>
            <Col sm={12} md={6} lg={4} style={{ marginBottom: '1em' }}>
                <Card style={{ height: '100%', backgroundColor: "#0d1322"}}>
                    <CardImg
                        alt="Maze Solver"
                        src={MazeImage}
                        style={{ height: '15rem', objectFit: 'cover' }}
                        top
                    />
                    <CardBody>
                        <h2>Maze Solver</h2>
                        <subtitle>C++, .NET</subtitle>
                        <h4 style={{marginBottom: '0.7em'}}>Takes user generated maze files and solves them using any starting location</h4>
                        <Button onClick={handleMazeRedirect}>Source</Button>
                    </CardBody>
                </Card>
            </Col>
        </Row>
        
    </>
}