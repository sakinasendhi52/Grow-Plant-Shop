import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';

import bg from '../assets/images/story/story-bg.png'

function Story(){
    return(
        <Container fluid className='mb-5 pb-5'>
            <Row className>
                <Col className='p-0' style={{textAlign:"center"}}>
                    <img src={bg} alt="Story Background" width="100%" height="550px"/>
                </Col>
                <Col style={{padding:"100px"}}>
                    <span className='d-block mt-3' style={{fontSize:"18px", fontWeight:"400", letterSpacing:"2px"}}>OUR STORY</span>
                    <h2 style={{marginBottom:"10px", fontSize:"40px", fontWeight:"400"}}>For People Who Love Plants</h2>
                    <p style={{fontSize:"18px", fontWeight:"400"}}>
                        Our story began with one windowsill and a plant that shouldn't have survived the winter. It did — and something about watching it push out a new leaf every week hooked us for good. What started as a hobby slowly filled every corner of our home, then spilled into a small shop down the street. Today, every plant we sell has been grown, watched, and cared for by hands that still get dirt under their nails. We're not trying to be the biggest plant shop in town — just the one that helps a little more green find its way into your life.
                    </p>
                    <Button className='border-0 py-1 px-3 fw-semibold rounded-0' style={{backgroundColor:"rgb(0, 171, 132)",fontSize:"16px", height:"50px", fontFamily:"Rubik, sans-serif"}}>Read More</Button>
                </Col>
            </Row>
        </Container>
    );
}

export default Story;