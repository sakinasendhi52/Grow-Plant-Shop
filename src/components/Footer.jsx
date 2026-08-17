import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';

import { FaInstagram } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa6";
import { FaTwitter } from "react-icons/fa";

function Footer(){
    return(
        <footer className='text-white text-center'>
            <Navbar>
                <Container className="py-5">
                    <Nav className="mx-auto">
                        <Nav.Link href="#home" className='text-white px-4 link'>Home</Nav.Link>
                        <Nav.Link href="#shop" className='text-white px-4 link'>Shop</Nav.Link>
                        <Nav.Link href="#aboutUs" className='text-white px-4 link'>About Us</Nav.Link>
                        <Nav.Link href="#testimonials" className='text-white px-4 link'>Testimonials</Nav.Link>
                    </Nav>
                </Container>
            </Navbar>
            <h4 className='pt-3'>Subscribe to our newsletter</h4>
            <Form className='text-center pb-5'>
                <Form.Group className="mb-3 mx-auto d-flex" controlId="exampleForm.ControlInput1" style={{ maxWidth: '350px' }}>
                    <Form.Control type="email" placeholder="name@example.com" className='rounded-0'/>
                    <Button className='border-0 py-2 px-3 mx-2 rounded-0 fw-semibold' style={{backgroundColor:"rgb(0, 171, 132)",fontSize:"15px", fontWeight:"500"}}>SUBSCRIBE</Button>
                </Form.Group>
            </Form>
            <div className='pt-3 pb-5'>
                <FaInstagram size={20}/>
                <FaFacebook className='mx-4' size={20}/>
                <FaTwitter size={20}/>
            </div>
            <div style={{width:"100%",height:"1px", backgroundColor:"gray"}}></div>
            <p className='py-5 mb-0'>© 2026 Plant Shop. Powered by Plant Shop.</p>
        </footer>
    );
}

export default Footer;