import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';

import plant1 from '../assets/images/featured-products/plant-1.jpg'
import plant2 from '../assets/images/featured-products/plant-2.jpg'
import plant3 from '../assets/images/featured-products/plant-3.jpg'
import plant4 from '../assets/images/featured-products/plant-4.jpg'

function FeaturedProducts(){
    return(
        <Container fluid className='p-5' style={{backgroundColor:"#F4F4F4"}}>
            <div className="d-flex justify-content-between pt-5">
                <h2 className='d-inline-block' style={{fontSize:"48px", fontWeight:"700"}}>Featured Products</h2>
                <Button className='border-0 py-1 px-3 fw-semibold rounded-0' style={{backgroundColor:"rgb(0, 171, 132)",fontSize:"16px", height:"50px", fontFamily:"Rubik, sans-serif"}}>View All Plants</Button>
            </div>
            <Row className='py-5'>
                <Col style={{textAlign:"center"}}>
                    <img src={plant1} alt="Plant" width="100%" className='img-hover'/>
                    <span className='d-block pt-3 fw-semibold' style={{marginBottom:"8px", fontSize:"20px", fontWeight:"500"}}>Lemon Bonsai</span> 
                    <span className='d-block  fw-semibold' style={{fontSize:"16px", fontWeight:"400", color:"rgb(90, 90, 90)"}}>$99.00</span>
                </Col>
                <Col style={{textAlign:"center"}}>
                    <img src={plant2} alt="Plant" width="100%" className='img-hover'/>
                    <span className='d-block pt-3 fw-semibold' style={{marginBottom:"8px", fontSize:"20px", fontWeight:"500"}}>Rubber Indoor Plant</span> 
                    <span className='d-block  fw-semibold' style={{fontSize:"16px", fontWeight:"400", color:"rgb(90, 90, 90)"}}>$45.00</span>
                </Col>
                <Col style={{textAlign:"center"}}>
                    <img src={plant3} alt="Plant" width="100%" className='img-hover'/>
                    <span className='d-block pt-3 fw-semibold' style={{marginBottom:"8px", fontSize:"20px", fontWeight:"500"}}>Boncellensis Secullant</span> 
                    <span className='d-block  fw-semibold' style={{fontSize:"16px", fontWeight:"400", color:"rgb(90, 90, 90)"}}>$22.00</span>
                </Col>
                <Col style={{textAlign:"center"}}>
                    <img src={plant4} alt="Plant" width="100%" className='img-hover'/>
                    <span className='d-block pt-3 fw-semibold' style={{marginBottom:"8px", fontSize:"20px", fontWeight:"500"}}>Old Lady Cactus</span> 
                    <span className='d-block  fw-semibold' style={{fontSize:"16px", fontWeight:"400", color:"rgb(90, 90, 90)"}}>$28.00</span>
                </Col>
            </Row>
        </Container>
    );
}

export default FeaturedProducts;