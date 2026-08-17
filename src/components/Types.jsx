import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { IoIosArrowRoundForward } from "react-icons/io";

import plant1 from '../assets/images/types/type-1.jpg'
import plant2 from '../assets/images/types/type-2.jpg'
import plant3 from '../assets/images/types/type-3.jpg'
import plant4 from '../assets/images/types/type-4.jpg'

function Types(){
    return(
        <Container fluid style={{backgroundColor:"#FFFFFF"}}>
            <Row className='pt-2 pb-5'>
                <Col style={{textAlign:"center"}}>
                    <img src={plant1} alt="Plant" width="300px" className='img-hover'/>
                    <div className='py-4'><span className='fw-semibold fs-4 pt-2'>Cactus</span><IoIosArrowRoundForward size={35} style={{paddingBottom:"5px"}}/></div> 
                </Col>
                <Col style={{textAlign:"center"}}>
                    <img src={plant2} alt="Plant" width="300px" className='img-hover'/>
                    <div className='py-4'><span className='fw-semibold fs-4 pt-2'>Bonsai</span><IoIosArrowRoundForward size={35} style={{paddingBottom:"5px"}}/></div> 
                </Col>
                <Col style={{textAlign:"center"}}>
                    <img src={plant3} alt="Plant" width="300px" className='img-hover'/>
                    <div className='py-4'><span className='fw-semibold fs-4 pt-2'>Succulent</span><IoIosArrowRoundForward size={35} style={{paddingBottom:"5px"}}/></div>
                </Col>
                <Col style={{textAlign:"center"}}>
                    <img src={plant4} alt="Plant" width="300px" className='img-hover'/>
                    <div className='py-4'><span className='fw-semibold fs-4 pt-2'>Indoor Plants</span><IoIosArrowRoundForward size={35} style={{paddingBottom:"5px"}}/></div>
                </Col>
            </Row>
        </Container>
    );
}

export default Types;