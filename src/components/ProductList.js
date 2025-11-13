import React from "react";

const ProductList = ({ title, products }) => (
  <div style={{ marginTop: "20px", textAlign: "left", maxWidth: 800, margin: "20px auto" }}>
    <h3>{title}</h3>
    {products.length > 0 ? (
      <ul>
        {products.map((p) => (
          <li key={p.id} style={{ padding: "6px 0" }}>
            <strong>{p.name}</strong> — ₹{p.price} ({p.category})
          </li>
        ))}
      </ul>
    ) : (
      <p>No products found.</p>
    )}
  </div>
);

export default ProductList;
