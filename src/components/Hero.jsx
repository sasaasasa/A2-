import React from "react";
import { Container, Button } from "react-bootstrap";

export default function Hero({ onNavigate }) {
  return (
    <section className="hero position-relative d-flex align-items-center">
      {/* Background image */}
      <img
        className="w-100 h-100 position-absolute top-0 start-0"
        style={{ objectFit: "cover", opacity: 0.25 }}
        src="https://images.unsplash.com/photo-1520975968318-44e0b8e86b24?q=80&w=1600&auto=format&fit=crop"
        alt=""
        aria-hidden="true"
      />

      {/* Content */}
      <Container className="position-relative">
        <div className="hero-overlay text-center mx-auto py-5">
          <h1 className="display-5 fw-light mb-4">Modern. Minimal. Everyday.</h1>
          <Button
            variant="dark"
            size="lg"
            onClick={() => onNavigate("products")}
          >
            Shop New Arrivals
          </Button>
        </div>
      </Container>
    </section>
  );
}
