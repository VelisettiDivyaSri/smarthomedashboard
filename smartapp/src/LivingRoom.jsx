import { Link } from "react-router-dom";
import livingroomImg from "./livingroom.jpeg";

export default function LivingRoom() {
  return (
    <div
      className="room-page"
      style={{ backgroundImage: `url(${livingroomImg})` }}
    >
      <div className="overlay">
        <Link to="/" className="back">← Back</Link>

        <h1> Living Room</h1>

        <div className="device-grid">
          <div className="device">
            💡 Light
            <div className="btn-group">
              <button>ON</button>
              <button>OFF</button>
            </div>
          </div>

          <div className="device">
            📺 TV
            <div className="btn-group">
              <button>ON</button>
              <button>OFF</button>
            </div>
          </div>

          <div className="device">
            ❄️ Air conditioner
            <div className="btn-group">
              <button>ON</button>
              <button>OFF</button>
            </div>
          </div>

          <div className="device">
            🎵 Speaker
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