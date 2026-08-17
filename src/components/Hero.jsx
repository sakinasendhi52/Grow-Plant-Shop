import Carousel from 'react-bootstrap/Carousel';
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';

import bg1 from '../assets/images/hero/bg-1.png';
import bg2 from '../assets/images/hero/bg-2.jpg';
import bg3 from '../assets/images/hero/bg-3.jpg';

function Hero() {
  return (
    <div className="position-relative">
      <Carousel controls={false} indicators={false} className="hero-carousel" fade>
        <Carousel.Item>
          <img className="d-block w-100" src={bg1} alt="First slide" height="750px" />
        </Carousel.Item>
        <Carousel.Item>
          <img className="d-block w-100" src={bg2} alt="Second slide" height="750px" />
        </Carousel.Item>
        <Carousel.Item>
          <img className="d-block w-100" src={bg3} alt="Third slide" height="750px" />
        </Carousel.Item>
      </Carousel>

      <Container className="position-absolute z-3 text-center text-white px-4" style={{ top: '30%', left: '6%' }}>
        <p style={{ fontSize:"22px", fontWeight:"700" }}>The Boutique Store For Plants!</p>
        <h1 className='mx-auto' style={{ fontSize:"96px", fontWeight:"500", width:"800px" }}>Everything Is Better With Plants</h1>
        <Button className='border-0 py-2 px-4 my-4 rounded-0 fw-semibold' style={{backgroundColor:"rgb(0, 171, 132)",fontSize:"15px", fontWeight:"500"}}>Shop Now</Button>
      </Container>
    </div>
  );
}

export default Hero;