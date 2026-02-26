import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h1>Welcome to E-Commerce</h1>
      <p>Your one-stop shop for electronics and more.</p>

      <Link to="/products">
        <button style={btn}>Shop Now</button>
      </Link>
    </div>
  );
}

const btn = {
  marginTop: "20px",
  padding: "12px 25px",
  background: "#1d2671",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};
