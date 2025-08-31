import React from 'react';
import { Row, Col } from 'react-bootstrap';
import ProductCard from './ProductCard.jsx';

export default function ProductGrid({ products, onNavigate, onAdd }) {
  return (
    <Row xs={1} sm={2} md={3} lg={4} className="g-4">
      {products.map(p => (
        <Col key={p.id}>
          <ProductCard 
            item={p} 
            onView={() => onNavigate('product-details', { productId: p.id })} 
            onAdd={() => onAdd ? onAdd(p) : null}
          />
        </Col>
      ))}
    </Row>
  );
}
