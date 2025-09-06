import React, { useState } from 'react';

function ProductCard() {
  const [count, setCount] = useState(0);

  const handleIncrement = () => setCount(prev => prev + 1);
  const handleDecrement = () => setCount(prev => (prev > 0 ? prev - 1 : 0)); // Prevent negative

  return (
    <div style={styles.card}>
      <h3>Product Name</h3>
      <p>Description of the product.</p>

      <div style={styles.counter}>
        <button onClick={handleDecrement} style={styles.button}>-</button>
        <span style={styles.count}>{count}</span>
        <button onClick={handleIncrement} style={styles.button}>+</button>
      </div>
    </div>
  );
}

// Optional inline styles
const styles = {
  card: {
    border: '1px solid #ccc',
    borderRadius: '8px',
    padding: '16px',
    maxWidth: '250px',
    textAlign: 'center',
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
  },
  counter: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: '12px',
    gap: '10px',
  },
  button: {
    padding: '8px 12px',
    fontSize: '18px',
    cursor: 'pointer',
  },
  count: {
    fontSize: '18px',
    width: '30px',
    textAlign: 'center',
  },
};

export default ProductCard;
