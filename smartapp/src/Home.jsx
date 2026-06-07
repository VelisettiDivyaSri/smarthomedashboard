import { Link } from "react-router-dom";

import livingroom from "./livingroom.jpeg";
import bedroom from "./bedroom.jpeg";
import kitchen from "./kitchen.jpeg";
import balcony from "./balcony.jpeg";

export default function Home() {
  return (
    <div className="container">
      <h1 className="title"> Smart Home</h1>
      <h2>control all rooms from one dashboard!</h2>

      <div className="rooms">

        <Link to="/livingroom" className="room-card">
          <img src={livingroom} alt="Living Room" />
          <h2>Living Room</h2>
        </Link>

        <Link to="/bedroom" className="room-card">
          <img src={bedroom} alt="Bedroom" />
          <h2>Bedroom</h2>
        </Link>

        <Link to="/kitchen" className="room-card">
          <img src={kitchen} alt="Kitchen" />
          <h2>Kitchen</h2>
        </Link>

        <Link to="/balcony" className="room-card">
          <img src={balcony} alt="Balcony" />
          <h2>Balcony</h2>
        </Link>

      </div>
    </div>
  );
}