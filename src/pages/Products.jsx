import { useState } from "react";
import Navbar from "../components/Navbar";
import "../styles/Products.css";

export default function Products() {
  const [cart, setCart] = useState(0);
  const [category, setCategory] = useState("electronics");

  const electronics = [
  { name: "Laptop", price: 55000, img: "laptop.jpeg" },
  { name: "iPhone", price: 65000, img: "iphone.jpeg" },
  { name: "Air Conditioner", price: 42000, img: "ac.jpeg" },
  { name: "Refrigerator", price: 38000, img: "fridge.jpeg" },
  { name: "Washing Machine", price: 32000, img: "washingmachine.jpeg" },
  { name: "Television", price: 45000, img: "tv.jpeg" },
  { name: "Headphones", price: 3000, img: "headphones.jpeg" },
  { name: "AirPods", price: 12000, img: "airpods.jpeg" },
  { name: "Fan", price: 2500, img: "fan.jpeg" },
  { name: "Iron Box", price: 1800, img: "iron.jpeg" },
  { name: "Mixer Grinder", price: 6500, img: "mixer.jpeg" },
  { name: "Microwave Oven", price: 15000, img: "oven.jpeg" },
];


  return (
    <>
      <Navbar cart={cart} />

      <div className="products-bg">
        <h2>Shop by Category</h2>

        {/* CATEGORY BAR */}
        <div className="category-bar">
          <button
            className={category === "electronics" ? "active" : ""}
            onClick={() => setCategory("electronics")}
          >
            Electronics
          </button>
          <button onClick={() => setCategory("jewellery")}>Jewellery</button>
          <button onClick={() => setCategory("fashion")}>Fashion</button>
        </div>

        {/* ELECTRONICS PRODUCTS */}
        {category === "electronics" && (
          <div className="products-grid">
            {electronics.map((item, index) => (
              <div className="product-card" key={index}>
                <img src={`/images/${item.img}`} alt={item.name} />
                <h3>{item.name}</h3>
                <p>₹{item.price}</p>
                <button onClick={() => setCart(cart + 1)}>
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        )}

        {/* PLACEHOLDERS */}
        {category !== "electronics" && (
          <div className="coming-soon">
            <h3>🚧 Coming Soon</h3>
            <p>This category will be available shortly.</p>
          </div>
        )}
      </div>
    </>
  );
}
