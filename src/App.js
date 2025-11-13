import React, { useState } from "react";
import { products } from "./products";
import ProductList from "./components/ProductList";
import "./App.css";

// Mock AI Recommender – behaves like OpenAI API
const mockRecommend = (input, products) => {
  const lowerInput = input.toLowerCase();
  let filtered = products;

  if (lowerInput.includes("phone")) filtered = products.filter(p => p.category === "phone");
  if (lowerInput.includes("laptop")) filtered = products.filter(p => p.category === "laptop");
  if (lowerInput.includes("headphone")) filtered = products.filter(p => p.category === "headphones");

  const priceMatch = lowerInput.match(/\d+/);
  if (priceMatch) {
    const maxPrice = parseInt(priceMatch[0]);
    filtered = filtered.filter(p => p.price <= maxPrice);
  }

  return filtered.slice(0, 3);
};

function App() {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] = useState([]);

  const handleRecommend = async () => {
    if (!input.trim()) {
      alert("Enter your preference (e.g., 'phone under $700').");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      const recs = mockRecommend(input, products);
      setRecommendations(recs);
      setLoading(false);
    }, 1000); // fake API delay
  };

  return (
    <div className="App">
      <h1>🧠 AI Product Recommender (Demo)</h1>
      <div style={{ marginTop: 20 }}>
        <input
          style={{ padding: "10px", width: "300px" }}
          type="text"
          placeholder='e.g. "phone under $800"'
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          style={{ padding: "10px", marginLeft: "10px" }}
          onClick={handleRecommend}
          disabled={loading}
        >
          {loading ? "Thinking..." : "Recommend"}
        </button>
      </div>

      <ProductList title="All Products" products={products} />
      <ProductList title="Recommended Products" products={recommendations} />
    </div>
  );
}

export default App;
