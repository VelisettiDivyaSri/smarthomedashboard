import { Link } from "react-router-dom";
import bedroomImg from "./bedroom.jpeg";

export default function Bedroom() {
  return (
    <div
      className="room-page"
      style={{ backgroundImage: `url(${bedroomImg})` }}
    >
      <div className="overlay">
        <Link to="/" className="back">← Back</Link>

        <h1>Bedroom</h1>

        <div className="device-grid">
          <div className="device">
            💡 Light
            <div className="btn-group">
              <button>ON</button>
              <button>OFF</button>
            </div>
          </div>

          <div className="device">
            ❄️ AC
            <div className="btn-group">
              <button>ON</button>
              <button>OFF</button>
            </div>
          </div>

          <div className="device">
            🪟 Curtain
            <div className="btn-group">
              <button>ON</button>
              <button>OFF</button>
            </div>
          </div>

          <div className="device">
            🔔 Alarm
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