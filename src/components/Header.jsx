import React from "react";
import { Navbar, Container, Nav, Badge } from "react-bootstrap";
import { useCart } from "../context/CartContext.jsx";

export default function Header({ onNavigate }) {
  const cart = useCart();

  return (
    <Navbar
      bg="light"
      expand="lg"
      className="border-bottom sticky-top"
      style={{ top: 0, zIndex: 1020 }}
    >
      <Container>
        {/* Brand */}
        <Navbar.Brand
          onClick={() => onNavigate("home")}
          style={{ cursor: "pointer", fontWeight: 600, letterSpacing: ".15rem" }}
        >
          NIVORA
        </Navbar.Brand>

        {/* Mobile toggle */}
        <Navbar.Toggle aria-controls="main-nav" />

        <Navbar.Collapse id="main-nav">
          {/* Main nav */}
          <Nav className="me-auto">
            <Nav.Link onClick={() => onNavigate("products")}>All</Nav.Link>
            <Nav.Link onClick={() => onNavigate("women")}>Women</Nav.Link>
            <Nav.Link onClick={() => onNavigate("men")}>Men</Nav.Link>
            <Nav.Link onClick={() => onNavigate("kids")}>Kids</Nav.Link>
            <Nav.Link onClick={() => onNavigate("accessories")}>Accessories</Nav.Link>
          </Nav>

          {/* Cart link */}
          <Nav>
            <Nav.Link
              onClick={() => onNavigate("cart")}
              className="position-relative"
            >
              Cart
              {cart.count > 0 && (
                <Badge
                  bg="dark"
                  pill
                  className="position-absolute top-0 start-100 translate-middle"
                >
                  {cart.count}
                </Badge>
              )}
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
