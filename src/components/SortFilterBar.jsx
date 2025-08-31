import React from 'react';
import { Row, Col, Form } from 'react-bootstrap';

export default function SortFilterBar({ q, setQ, category, setCategory, sort, setSort }) {
  return (
    <div className="mb-4">
      <Row className="g-3">
        <Col md={4}>
          <Form.Control placeholder="Search products"
                        value={q}
                        onChange={(e) => setQ(e.target.value)} />
        </Col>
        <Col md={4}>
          <Form.Select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="">All Categories</option>
            <option value="women">Women</option>
            <option value="men">Men</option>
            <option value="kids">Kids</option>
            <option value="accessories">Accessories</option>
          </Form.Select>
        </Col>
        <Col md={4}>
          <Form.Select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="">Sort by</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating-desc">Rating</option>
          </Form.Select>
        </Col>
      </Row>
    </div>
  );
}
