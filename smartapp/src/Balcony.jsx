import { Link } from "react-router-dom";
import balconyImg from "./balcony.jpeg";

export default function Balcony() {
  return (
    <div
      className="room-page"
      style={{ backgroundImage: `url(${balconyImg})` }}
    >
      <div className="overlay">
        <Link to="/" className="back">← Back</Link>

        <h1> Balcony</h1>

        <div className="device-grid">

          <div className="device">
            💡 Light
            <div className="btn-group">
              <button>ON</button>
              <button>OFF</button>
            </div>
          </div>

          <div className="device">
            📷 Camera
            <div className="btn-group">
              <button>ON</button>
              <button>OFF</button>
            </div>
          </div>

          <div className="device">
            🌱 Water Pump
            <div className="btn-group">
              <button>ON</button>
              <button>OFF</button>
            </div>
          </div>

          <div className="device">
            🚪 Smart Gate
            <div className="btn-group">
              <button>ON</button>
              <button>OFF</button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}