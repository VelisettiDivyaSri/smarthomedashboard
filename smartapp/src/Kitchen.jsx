import { Link } from "react-router-dom";
import kitchenImg from "./kitchen.jpeg";

export default function Kitchen() {
  return (
    <div
      className="room-page"
      style={{ backgroundImage: `url(${kitchenImg})` }}
    >
      <div className="overlay">
        <Link to="/" className="back">← Back</Link>

        <h1>Kitchen</h1>

        <div className="device-grid">
          <div className="device">
            💡 Light
            <div className="btn-group">
              <button>ON</button>
              <button>OFF</button>
            </div>
          </div>

          <div className="device">
            🔥 Stove
            <div className="btn-group">
              <button>ON</button>
              <button>OFF</button>
            </div>
          </div>

          <div className="device">
            🧊 Refrigerator
            <div className="btn-group">
              <button>ON</button>
              <button>OFF</button>
            </div>
          </div>

          <div className="device">
            🍽️ Dishwasher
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