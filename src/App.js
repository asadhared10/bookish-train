import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import {
  Navbar,
  Nav,
  Container,
  Card,
  Button,
  Row,
  Col,
} from "react-bootstrap";

function App() {
  return (
    <React.Fragment>
      <div className="App">
        {/* Navbar */}
        <Navbar bg="dark" variant="dark" expand="lg" className="mb-4">
          <Container>
            <Navbar.Brand href="#home">React Bootstrap App</Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="me-auto">
                <Nav.Link href="#home">Home</Nav.Link>
                <Nav.Link href="#features">Features</Nav.Link>
                <Nav.Link href="#pricing">Pricing</Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        {/* Main Content */}
        <Container>
          {/* Heading */}
          <div className="text-center my-4">
            <h1 className="display-4 fw-bold">Welcome to React Bootstrap</h1>
            <p className="lead text-muted">
              Built with React Fragments, React-Bootstrap, and custom cards.
            </p>
          </div>

          {/* 3 Cards */}
          <Row className="g-4 mb-5">
            {/* Card 1 */}
            <Col md={4}>
              <Card className="h-100 shadow-sm">
                <Card.Img
                  variant="top"
                  src="https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=500&auto=format&fit=crop&q=60"
                  alt="React Basics"
                />
                <Card.Body className="d-flex flex-column">
                  <Card.Title>React Basics</Card.Title>
                  <Card.Text>
                    Learn components, JSX syntax, state management, and props.
                  </Card.Text>
                  <Button variant="primary" className="mt-auto">
                    Learn More
                  </Button>
                </Card.Body>
              </Card>
            </Col>

            {/* Card 2 */}
            <Col md={4}>
              <Card className="h-100 shadow-sm">
                <Card.Img
                  variant="top"
                  src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500&auto=format&fit=crop&q=60"
                  alt="Bootstrap UI"
                />
                <Card.Body className="d-flex flex-column">
                  <Card.Title>Bootstrap UI</Card.Title>
                  <Card.Text>
                    Build modern, responsive layouts using pre-built
                    React-Bootstrap components.
                  </Card.Text>
                  <Button variant="success" className="mt-auto">
                    Explore UI
                  </Button>
                </Card.Body>
              </Card>
            </Col>

            {/* Card 3 */}
            <Col md={4}>
              <Card className="h-100 shadow-sm">
                <Card.Img
                  variant="top"
                  src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&auto=format&fit=crop&q=60"
                  alt="Deployment"
                />
                <Card.Body className="d-flex flex-column">
                  <Card.Title>Git & Deployment</Card.Title>
                  <Card.Text>
                    Track changes with Git and deploy your code directly to
                    GitHub.
                  </Card.Text>
                  <Button variant="dark" className="mt-auto">
                    Get Started
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    </React.Fragment>
  );
}

export default App;
