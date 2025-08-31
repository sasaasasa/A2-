import React from 'react';
import { Button } from 'react-bootstrap';

export default function QuantityControl({ value, onChange }) {
  return (
    <div className="quantity-control d-inline-flex align-items-center border">
      <Button variant="light" onClick={() => onChange(Math.max(1, value - 1))}>−</Button>
      <div className="px-3">{value}</div>
      <Button variant="light" onClick={() => onChange(value + 1)}>+</Button>
    </div>
  );
}
