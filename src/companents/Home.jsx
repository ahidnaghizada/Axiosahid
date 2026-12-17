import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Home() {
  const [data, setData] = useState([]);
  const nav = useNavigate();

  useEffect(() => {
    axios.get("https://fakestoreapi.com/products").then((res) => setData(res.data));
  }, []);

  return (
    <div>
      <nav className="navbar navbar-expand-lg bg-dark navbar-dark">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">
            MyShop
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav">
              <li className="nav-item">
                <a className="nav-link active" aria-current="page" href="#">
                  Home
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">
                  Features
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">
                  Pricing
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link disabled" aria-disabled="true">
                  Disabled
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 row-cols-xl-5 g-4 m-3">
        {data.map((product, i) => (
          <div className="col" onClick={() => nav(`product/${product.id}`)}
              key={i}
              style={{ cursor: 'pointer' }}>
            <div className="card">
              <img src={product.image} className="card-img-top p-4" style={{backgroundColor: '#1e1e1e'}}/>
              <div className="card-body" style={{backgroundColor: '#b0bacdff'}}>
                <h4 className="card-title">{product.title}</h4>
                <h2 className="card-text bg-warning p-1">Price: {product.price} $</h2>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="bg-dark text-white p-3">Design by NoName &copy; 2025</div>
    </div>
  );
}