import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';



function Header(){
    return(
        <>
         <Navbar style={{ backgroundColor: "#0075a8" }} data-bs-theme="dark">

        <Container>
          <Navbar.Brand><img
    src="download.png"
    alt="logo"
    width="100"
    height="40"
  /></Navbar.Brand >
          <Nav className="me-auto" style={{color:"#66b032"}}>
            <Nav.Link href="#home" style={{color:"#66b032"}}>Home</Nav.Link>
            <Nav.Link href="#features"style={{color:"#66b032"}}>Features</Nav.Link>
            <Nav.Link href="#pricing"style={{color:"#66b032"}}>Pricing</Nav.Link>
          </Nav>
        </Container>
      </Navbar>
        </>
    )
}

export default Header;