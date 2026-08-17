import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import person1 from '../assets/images/testimonials/person-1.png';
import person2 from '../assets/images/testimonials/person-2.png';
import person3 from '../assets/images/testimonials/person-3.png';
import person4 from '../assets/images/testimonials/person-4.png';

function Testimonials(){
    return(
        <section className='testimonial'>
            <Container className="text-center">
                <span style={{color:"rgb(0, 171, 132)", fontSize:"18px", fontWeight:"700", paddingBottom:"27px"}}>Testimonial</span>
                <h3 className='py-1' style={{fontSize:"48px", fontWeight:"700"}}>What Our Client Say</h3>
                <Row className='d-flex justify-content-around' style={{textAlign:"center"}}>
                    <Col md={5} className='testimonial-card'>
                        <p className='text-start' style={{fontSize:"20.8px", fontWeight:"400", lineHeight:"39px"}}>
                            I've never kept a plant alive longer than a month, but everything I've bought here is still thriving a year later. Their care tips actually work!
                        </p>
                        <div className='text-start pt-2'>
                            <img src={person1} alt="Person" width="40px" className='rounded-5'/>
                            <span className="fw-semibold fs-5">&nbsp;&nbsp;&nbsp;Sarah Mitchell</span>
                        </div>
                    </Col>
                    <Col md={5} className='testimonial-card'>
                        <p className='text-start' style={{fontSize:"20.8px", fontWeight:"400", lineHeight:"39px"}}>
                            The quality is unmatched. Every plant arrived healthy, well-packaged, and exactly as pictured. My apartment finally feels alive.
                        </p>
                        <div className='text-start pt-2'>
                            <img src={person2} alt="Person" width="40px" className='rounded-5'/>
                            <span className="fw-semibold fs-5">&nbsp;&nbsp;&nbsp;James Turner</span>
                        </div>
                    </Col>
                    <Col md={5} className='testimonial-card'>
                        <p className='text-start' style={{fontSize:"20.8px", fontWeight:"400", lineHeight:"39px"}}>
                            Ordered a fiddle leaf fig for my living room, and it's thriving beautifully. The team even followed up to check how it was settling in.
                        </p>
                        <div className='text-start pt-2'>
                            <img src={person3} alt="Person" width="40px" className='rounded-5'/>
                            <span className="fw-semibold fs-5">&nbsp;&nbsp;&nbsp;Daniel Brooks</span>
                        </div>
                    </Col>
                    <Col md={5} className='testimonial-card'>
                        <p className='text-start' style={{fontSize:"20.8px", fontWeight:"400", lineHeight:"39px"}}>
                            Best plant shop I've found online. Fast shipping, great prices, and the staff clearly know what they're talking about when you have questions.
                        </p>
                        <div className='text-start pt-2'>
                            <img src={person4} alt="Person" width="40px" className='rounded-5'/>
                            <span className="fw-semibold fs-5">&nbsp;&nbsp;&nbsp;David Reyes</span>
                        </div>
                    </Col>
                </Row>
            </Container>
        </section>
    );
}

export default Testimonials;