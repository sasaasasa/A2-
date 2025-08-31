import React from 'react';
import { Card, Button } from 'react-bootstrap';

export default function ProductCard({ item, onView, onAdd }) {
  return (
    <Card className="product-card h-100">
      <Card.Img variant="top" src={item.image} alt={item.title} />
      <Card.Body className="d-flex flex-column">
        <div className="small text-muted mb-1">{item.category.toUpperCase()}</div>
        <Card.Title className="h6">{item.title}</Card.Title>
        <div className="mt-auto d-flex justify-content-between align-items-center">
          <div className="fw-semibold">₹{item.price.toLocaleString('en-IN')}</div>
          <div className="small text-muted">★ {item.rating.toFixed(1)}</div>
        </div>
        <div className="d-grid gap-2 mt-3">
          <Button variant="outline-dark" onClick={onView}>View</Button>
          <Button variant="dark" onClick={onAdd}>Add to Cart</Button>
        </div>
      </Card.Body>
    </Card>
  );
}
