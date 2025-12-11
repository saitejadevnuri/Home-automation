import { useNavigate } from "react-router-dom";
import "./Home.css";
import houseImage from "../assets/home.png";

export default function Home() {
  const nav = useNavigate();
  return (
    <div className="home-page">
      <img className="bg-image" src={houseImage} alt="house" />
      <div className="home-card">
        <h1 className="home-title">HomeServicePro</h1>
        <p className="home-sub">Trusted local professionals for renovation & repair</p>

        <div className="home-actions">
          <button className="cta btn-primary" onClick={() => nav("/signup")}>Get Started</button>
          <button className="cta btn-outline" onClick={() => nav("/login")}>Login</button>
        </div>

        <ul className="feature-list">
          <li>Instant worker assignment</li>
          <li>Verified professionals</li>
          <li>Locking and Tracking</li>
        </ul>
      </div>
    </div>
  );
}
