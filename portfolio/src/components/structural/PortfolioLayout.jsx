import React from "react";
import { Nav, Navbar, Tooltip } from "react-bootstrap";
import { Link, Outlet } from "react-router-dom";
import '../../index.css';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { useEffect, useState } from "react";
import homeIcon from "../../assets/216242_home_icon.svg"
import projectsIcon from "../../assets/216184_edit_icon.svg"
import blogIcon from "../../assets/216422_list_th_icon.svg"
import aboutMeIcon from "../../assets/216498_user_icon.svg"

function PortfolioLayout(props) {

    const [isMobile, setIsMobile] = useState(() => window.innerWidth < 675)
 
    //choose the screen size 
    const handleResize = () => {
        if (window.innerWidth < 675) {
            setIsMobile(true)
        } else {
            setIsMobile(false)
        }
    }

    // create an event listener
    useEffect(() => {
        window.addEventListener("resize", handleResize)
        return () => window.removeEventListener("resize", handleResize)
    }, [])

    return (
        <div className="root-container">
            <Container fluid className="full-height portfolio-background" style={{backgroundColor: "#111725"}}>
                <svg className="portfolio-background__pattern" aria-hidden="true" focusable="false">
                    <defs>
                        <pattern id="portfolio-hexagons" width="56" height="64" patternUnits="userSpaceOnUse">
                            <path d="M14 1 27 8.5v15L14 31 1 23.5v-15L14 1Zm28 32 13 7.5v15L42 63 29 55.5v-15L42 33Z" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#portfolio-hexagons)" />
                </svg>
                <Navbar className="portfolio-navbar" bg="#111725" sticky="top" variant="dark" style={{ backgroundColor: "#111725", borderBottom: "2px solid #20242e" }}>
                    <Nav className="mx-auto"> {/* Use mx-auto to center align items */}
                        {isMobile ?
                        <>
                            <Nav.Link as={Link} to="/"> <img src={homeIcon} alt="Home Icon" style={{ filter: 'invert(1)', height: 50}} /> </Nav.Link>
                            <Nav.Link as={Link} to="about-me"> <img src={aboutMeIcon} alt="About Me Icon" style={{ filter: 'invert(1)', height: 50}} /> </Nav.Link>
                            <Nav.Link as={Link} to="projects"> <img src={projectsIcon} alt="Projects Icon" style={{ filter: 'invert(1)', height: 50}} /> </Nav.Link>
                            <Nav.Link as={Link} to="blog"> <img src={blogIcon} alt="Blog Icon" style={{ filter: 'invert(1)', height: 50}} /> </Nav.Link>
                        </> :
                        <>
                            <Nav.Link as={Link} to="/"><h2 className="headerButton">Home</h2></Nav.Link>
                            <Nav.Link as={Link} to="about-me"><h2 className="headerButton">About Me</h2></Nav.Link>
                            <Nav.Link as={Link} to="projects"><h2 className="headerButton">Projects</h2></Nav.Link>
                            <Nav.Link as={Link} to="blog"><h2 className="headerButton">Blog</h2></Nav.Link>
                        </>}
                        
                    </Nav>
                </Navbar>
                <Row className="justify-content-center"> {/* Center align content */}
                    <Col sm={12} md={10} lg={8} xl={6}>
                        <Outlet /> {/* Render nested routes here */}
                    </Col>
                </Row>
            </Container>
        </div>
    );
}

export default PortfolioLayout;