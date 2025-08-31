import React, { useMemo, useState } from 'react';
import { Container, Button, Row, Col, Form } from 'react-bootstrap';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import CategoryStrip from './components/CategoryStrip.jsx';
import ProductGrid from './components/ProductGrid.jsx';
import SortFilterBar from './components/SortFilterBar.jsx';
import QuantityControl from './components/QuantityControl.jsx';
import { PRODUCTS } from './data/products.js';
import { CartProvider, useCart } from './context/CartContext.jsx';

/* Pages */
function HomePage({ onNavigate }) {
  const highlights = PRODUCTS.slice(0, 8);
  const cart = useCart();
  return (
    <>
      <Hero onNavigate={onNavigate} />
      <CategoryStrip onCategorySelect={(cat) => onNavigate('products', { initialCategory: cat })} />
      <Container className="my-5">
        <div className="text-center mb-5">
          <h2 className="text-uppercase fw-light" style={{ letterSpacing: '.2rem' }}>Featured Collection</h2>
          <p className="text-muted">Curated pieces for the modern wardrobe</p>
        </div>
        <ProductGrid products={highlights} onNavigate={onNavigate} onAdd={(p)=>cart.add(p)} />
      </Container>
    </>
  );
}

function ProductsPage({ initialCategory = '', initialQuery = '', onNavigate }) {
  const [q, setQ] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);
  const [sort, setSort] = useState('');
  const [page, setPage] = useState(1);
  const pageSize = 8;
  const cart = useCart();

  const filtered = useMemo(() => {
    let list = PRODUCTS;
    if (q) list = list.filter(p => p.title.toLowerCase().includes(q.toLowerCase()));
    if (category) list = list.filter(p => p.category === category);
    switch (sort) {
      case 'price-asc': list = [...list].sort((a,b)=>a.price-b.price); break;
      case 'price-desc': list = [...list].sort((a,b)=>b.price-a.price); break;
      case 'rating-desc': list = [...list].sort((a,b)=>b.rating-a.rating); break;
      default: break;
    }
    return list;
  }, [q, category, sort]);

  const start = (page-1)*pageSize;
  const visible = filtered.slice(start, start+pageSize);
  const hasMore = start + pageSize < filtered.length;

  return (
    <Container className="my-5">
      <div className="text-center mb-4">
        <h2 className="text-uppercase fw-light" style={{ letterSpacing: '.2rem' }}>
          {category ? category.charAt(0).toUpperCase()+category.slice(1) : 'All Products'}
        </h2>
        <p className="text-muted">{filtered.length} items found</p>
      </div>

      <SortFilterBar q={q} setQ={setQ} category={category} setCategory={setCategory} sort={sort} setSort={setSort} />

      <ProductGrid products={visible} onNavigate={onNavigate} onAdd={(p)=>cart.add(p)} />

      {filtered.length > pageSize && (
        <div className="d-flex justify-content-center gap-3 my-5">
          {page > 1 && <Button variant="outline-dark" onClick={()=>setPage(p=>Math.max(1,p-1))}>Previous</Button>}
          {hasMore && <Button variant="dark" onClick={()=>setPage(p=>p+1)}>Load More</Button>}
        </div>
      )}
    </Container>
  );
}

function ProductDetailsPage({ productId, onNavigate }) {
  const cart = useCart();
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) {
    return (
      <Container className="py-5 text-center">
        <h3>Product not found</h3>
        <Button variant="dark" onClick={()=>onNavigate('products')} className="mt-3">Back to Products</Button>
      </Container>
    );
  }
  return (
    <Container className="my-5">
      <Row className="g-5">
        <Col md={6}>
          <img src={product.image} alt={product.title} className="w-100 border" style={{aspectRatio:'3/4', objectFit:'cover', borderColor:'#e9ecef'}}/>
        </Col>
        <Col md={6}>
          <div className="sticky-top" style={{ top: 100 }}>
            <h1 className="h3 mb-2 fw-light">{product.title}</h1>
            <div className="text-muted mb-3">{'★'.repeat(Math.floor(product.rating))} {product.rating.toFixed(1)} • {product.category}</div>
            <div className="fs-4 fw-semibold mb-4">₹{product.price.toLocaleString('en-IN')}</div>
            <p className="mb-4 text-muted">Timeless piece crafted with attention to detail. Easy to pair, easy to love.</p>
            <div className="d-grid gap-3">
              <Button variant="dark" size="lg" onClick={()=>cart.add(product)}>ADD TO CART</Button>
              <Button variant="outline-dark" size="lg" onClick={()=>{cart.add(product); onNavigate('cart');}}>BUY NOW</Button>
            </div>
            <div className="mt-4 pt-4 border-top">
              <small className="text-muted">• Free shipping over ₹2,000<br/>• 30-day easy returns<br/>• Secure payment</small>
            </div>
          </div>
        </Col>
      </Row>
    </Container>
  );
}

function CartPage({ onNavigate }) {
  const cart = useCart();
  return (
    <Container className="my-5">
      <h2 className="mb-4 text-uppercase fw-light" style={{ letterSpacing: '.2rem' }}>Shopping Cart</h2>
      {cart.entries.length === 0 ? (
        <div className="text-center py-5">
          <h4 className="text-muted mb-2">Your cart is empty</h4>
          <Button variant="dark" size="lg" onClick={()=>onNavigate('products')}>Start Shopping</Button>
        </div>
      ) : (
        <Row className="g-4">
          <Col lg={8}>
            {cart.entries.map(({ item, qty }) => (
              <div key={item.id} className="d-flex gap-3 py-4 border-bottom">
                <img src={item.image} alt={item.title} style={{ width: 80, height: 100, objectFit:'cover' }} className="border" />
                <div className="flex-grow-1">
                  <h6 className="mb-1">{item.title}</h6>
                  <div className="text-muted small mb-2">★ {item.rating.toFixed(1)} • {item.category}</div>
                  <div className="fw-semibold mb-2">₹{item.price.toLocaleString('en-IN')}</div>
                  <div className="d-flex align-items-center gap-3">
                    <QuantityControl value={qty} onChange={(v)=>cart.setQty(item.id, v)} />
                    <Button variant="link" size="sm" className="text-muted p-0" onClick={()=>cart.remove(item.id)}>Remove</Button>
                  </div>
                </div>
                <div className="text-end fw-semibold">₹{(item.price*qty).toLocaleString('en-IN')}</div>
              </div>
            ))}
          </Col>
          <Col lg={4}>
            <div className="p-4 border bg-light">
              <h5 className="mb-4 text-uppercase fw-light" style={{ letterSpacing: '.1rem' }}>Order Summary</h5>
              <div className="d-flex justify-content-between mb-2"><span className="text-muted">Subtotal ({cart.count} items)</span><span>₹{cart.subtotal.toLocaleString('en-IN')}</span></div>
              <div className="d-flex justify-content-between mb-2"><span className="text-muted">Tax (5%)</span><span>₹{cart.tax.toLocaleString('en-IN')}</span></div>
              <div className="d-flex justify-content-between mb-2"><span className="text-muted">Shipping</span><span className="text-success">Free</span></div>
              <hr/>
              <div className="d-flex justify-content-between mb-4"><span className="fw-semibold">Total</span><span className="fw-bold fs-5">₹{cart.total.toLocaleString('en-IN')}</span></div>
              <div className="d-grid gap-2">
                <Button variant="dark" size="lg" onClick={()=>onNavigate('checkout')}>CHECKOUT</Button>
                <Button variant="outline-dark" onClick={()=>cart.clear()}>Clear Cart</Button>
              </div>
              <div className="mt-3 text-center"><small className="text-muted">Secure checkout with SSL</small></div>
            </div>
          </Col>
        </Row>
      )}
    </Container>
  );
}

function CheckoutPage({ onNavigate }) {
  const cart = useCart();
  const [formData, setFormData] = useState({ firstName:'', lastName:'', email:'', address:'', city:'', postalCode:'', cardNumber:'', expiry:'', cvv:'' });
  const handle = (k, v) => setFormData(p => ({ ...p, [k]: v }));
  const submit = (e) => {
    e.preventDefault();
    alert('✅ Order placed successfully!\n\nDemo checkout — no payment processed.\nThanks for testing NIVORA!');
    onNavigate('home');
  };
  if (cart.entries.length === 0) {
    return (
      <Container className="py-5 text-center">
        <h3>Your cart is empty</h3>
        <Button variant="dark" onClick={()=>onNavigate('products')} className="mt-3">Continue Shopping</Button>
      </Container>
    );
  }
  return (
    <Container className="my-5">
      <h2 className="mb-4 text-uppercase fw-light" style={{ letterSpacing: '.2rem' }}>Checkout</h2>
      <Row className="g-5">
        <Col md={7}>
          <Form onSubmit={submit}>
            <div className="p-4 border bg-light mb-4">
              <h5 className="mb-3 text-uppercase fw-light" style={{ letterSpacing: '.1rem' }}>Shipping Information</h5>
              <Row className="mb-3">
                <Col md={6}><Form.Control placeholder="First Name" value={formData.firstName} onChange={(e)=>handle('firstName', e.target.value)} required/></Col>
                <Col md={6}><Form.Control placeholder="Last Name" value={formData.lastName} onChange={(e)=>handle('lastName', e.target.value)} required/></Col>
              </Row>
              <Form.Control className="mb-3" placeholder="Email" type="email" value={formData.email} onChange={(e)=>handle('email', e.target.value)} required/>
              <Form.Control className="mb-3" placeholder="Street Address" value={formData.address} onChange={(e)=>handle('address', e.target.value)} required/>
              <Row className="mb-3">
                <Col md={8}><Form.Control placeholder="City" value={formData.city} onChange={(e)=>handle('city', e.target.value)} required/></Col>
                <Col md={4}><Form.Control placeholder="Postal Code" value={formData.postalCode} onChange={(e)=>handle('postalCode', e.target.value)} required/></Col>
              </Row>
            </div>
            <div className="p-4 border bg-light mb-4">
              <h5 className="mb-3 text-uppercase fw-light" style={{ letterSpacing: '.1rem' }}>Payment Information</h5>
              <Form.Control className="mb-3" placeholder="Card Number (1234 5678 9012 3456)" value={formData.cardNumber} onChange={(e)=>handle('cardNumber', e.target.value)} required/>
              <Row className="mb-3">
                <Col md={6}><Form.Control placeholder="MM/YY" value={formData.expiry} onChange={(e)=>handle('expiry', e.target.value)} required/></Col>
                <Col md={6}><Form.Control placeholder="CVV" value={formData.cvv} onChange={(e)=>handle('cvv', e.target.value)} required/></Col>
              </Row>
            </div>
            <Button type="submit" variant="dark" size="lg" className="w-100">PLACE ORDER • ₹{cart.total.toLocaleString('en-IN')}</Button>
          </Form>
        </Col>
        <Col md={5}>
          <div className="p-4 border bg-light">
            <h5 className="mb-4 text-uppercase fw-light" style={{ letterSpacing: '.1rem' }}>Order Summary</h5>
            {cart.entries.map(({ item, qty }) => (
              <div key={item.id} className="d-flex gap-3 mb-3 pb-3 border-bottom">
                <img src={item.image} alt={item.title} style={{ width: 60, height: 75, objectFit:'cover' }} className="border"/>
                <div className="flex-grow-1"><div className="fw-medium">{item.title}</div><div className="text-muted small">Qty: {qty}</div></div>
                <div className="fw-semibold">₹{(item.price*qty).toLocaleString('en-IN')}</div>
              </div>
            ))}
            <div className="pt-3">
              <div className="d-flex justify-content-between mb-2"><span className="text-muted">Subtotal</span><span>₹{cart.subtotal.toLocaleString('en-IN')}</span></div>
              <div className="d-flex justify-content-between mb-2"><span className="text-muted">Shipping</span><span className="text-success">Free</span></div>
              <div className="d-flex justify-content-between mb-2"><span className="text-muted">Tax (5%)</span><span>₹{cart.tax.toLocaleString('en-IN')}</span></div>
              <hr/>
              <div className="d-flex justify-content-between"><span className="fw-bold">Total</span><span className="fw-bold fs-5">₹{cart.total.toLocaleString('en-IN')}</span></div>
            </div>
          </div>
        </Col>
      </Row>
    </Container>
  );
}

/* Main App */
function Shell() {
  const [currentPage, setCurrentPage] = useState('home');
  const [pageProps, setPageProps] = useState({});

  const navigate = (page, props = {}) => {
    setCurrentPage(page);
    setPageProps(props);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <HomePage onNavigate={navigate} />;
      case 'products': return <ProductsPage {...pageProps} onNavigate={navigate} />;
      case 'women': return <ProductsPage initialCategory="women" onNavigate={navigate} />;
      case 'men': return <ProductsPage initialCategory="men" onNavigate={navigate} />;
      case 'kids': return <ProductsPage initialCategory="kids" onNavigate={navigate} />;
      case 'accessories': return <ProductsPage initialCategory="accessories" onNavigate={navigate} />;
      case 'product-details': return <ProductDetailsPage productId={pageProps.productId} onNavigate={navigate} />;
      case 'cart': return <CartPage onNavigate={navigate} />;
      case 'checkout': return <CheckoutPage onNavigate={navigate} />;
      default: return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <Header onNavigate={navigate} />
      <main className="flex-grow-1">{renderPage()}</main>
      <footer className="text-center border-top mt-5 text-muted py-4 bg-light">
        <Container>
          <Row>
            <Col md={4} className="mb-3">
              <h6 className="text-uppercase fw-light" style={{ letterSpacing: '.1rem' }}>Company</h6>
              <div className="small"><div>About Us</div><div>Careers</div><div>Press</div></div>
            </Col>
            <Col md={4} className="mb-3">
              <h6 className="text-uppercase fw-light" style={{ letterSpacing: '.1rem' }}>Support</h6>
              <div className="small"><div>Contact</div><div>Size Guide</div><div>Returns</div></div>
            </Col>
            <Col md={4} className="mb-3">
              <h6 className="text-uppercase fw-light" style={{ letterSpacing: '.1rem' }}>Follow</h6>
              <div className="small"><div>Instagram</div><div>Twitter</div><div>Facebook</div></div>
            </Col>
          </Row>
          <hr className="my-4" />
          <p className="mb-0">© {new Date().getFullYear()} NIVORA — Modern Fashion Reimagined</p>
        </Container>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <Shell />
    </CartProvider>
  );
}
