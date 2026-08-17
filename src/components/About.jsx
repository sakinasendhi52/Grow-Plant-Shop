import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import { PiPottedPlantFill } from "react-icons/pi";
import { RiFlowerFill } from "react-icons/ri";
import { FaTrophy } from "react-icons/fa";
import { FaTruck } from "react-icons/fa6";

function About(){
    return(
        <Container>
            <Row className='py-5'>
                <Col style={{textAlign:"center"}}>
                    <PiPottedPlantFill size={50} style={{color:"rgb(0, 171, 132)", backgroundColor:"rgba(129, 129, 129, 0.12)", padding:"10px", borderRadius:"50%"}}/>
                    <h3 className="d-inline-block ps-3" style={{fontSize:"22px", fontWeight:"700"}}>High Quality Plants</h3>
                </Col>
                <Col style={{textAlign:"center"}}>
                    <RiFlowerFill size={50} style={{color:"rgb(0, 171, 132)", backgroundColor:"rgba(129, 129, 129, 0.12)", padding:"10px", borderRadius:"50%"}}/>
                    <h3 className="d-inline-block ps-3" style={{fontSize:"22px", fontWeight:"700"}}>Wide Plant Range</h3>
                </Col>
                <Col style={{textAlign:"center"}}>
                    <FaTrophy size={50} style={{color:"rgb(0, 171, 132)", backgroundColor:"rgba(129, 129, 129, 0.12)", padding:"10px", borderRadius:"50%"}}/>
                    <h3 className="d-inline-block ps-3" style={{fontSize:"22px", fontWeight:"700"}}>Excellent Services</h3>
                </Col>
                <Col style={{textAlign:"center"}}>
                    <FaTruck size={50} style={{color:"rgb(0, 171, 132)", backgroundColor:"rgba(129, 129, 129, 0.12)", padding:"10px", borderRadius:"50%"}}/>
                    <h3 className="d-inline-block ps-3" style={{fontSize:"22px", fontWeight:"700"}}>Fast Delivery</h3>
                </Col>
            </Row>
        </Container>
    );
}

export default About;