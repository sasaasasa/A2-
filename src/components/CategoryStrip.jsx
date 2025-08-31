import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const CATS = ['women', 'men', 'kids', 'accessories'];

export default function CategoryStrip({ onCategorySelect }) {
  return (
    <div className="category-strip py-3">
      <Container>
        <Row xs={2} md={4} className="g-2 text-center">
          {CATS.map(c => (
            <Col key={c}>
              <div className="cat py-3" onClick={() => onCategorySelect(c)}>
                {c.toUpperCase()}
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
}
