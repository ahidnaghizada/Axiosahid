import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

export default function Product() {
  const [detail, setDetail] = useState(null);
  const { id } = useParams();

  useEffect(() => {
    axios.get(`https://fakestoreapi.com/products/${id}`).then((res) => setDetail(res.data));
  }, [id]);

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
      <div className="container p-4 mt-5 rounded">

        <div></div>
        {
          <div className="card h-100 bg-secondary text-light shadow-lg border-0">
            <h2 className="my-3">{detail?.title}</h2>
            {/* <h2>{detail?.category}</h2> */}
            <img
                  src={detail?.image}
                  className="card-img-top py-4"
                  alt={detail?.title}
                  style={{
                    height: "500px",
                    objectFit: "contain",
                    backgroundColor: "#1e1e1e",
                  }}
                />
            <p>
              Product rating: {detail?.rating.rate}, Product count:{" "}
              {detail?.rating.rate}
            </p>
            <h4>{detail?.description}</h4>
            <h1 style={{ color: "red" }}>Price: {detail?.price} $</h1>
          </div>
        }
        <div className="fixed-bottom bg-dark text-light p-3">Design by NoName &copy; 2025</div>
      </div>
    </div>
  );
}