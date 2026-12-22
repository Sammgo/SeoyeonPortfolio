import { Link } from "react-router-dom";
import homeIcon from "../assets/home-icon.png";
import "./HomeButton.css";

export default function HomeButton() {
  return (
    <Link to="/" className="home-button" aria-label="Home">
      <img src={homeIcon} alt="Home" />
    </Link>
  );
}
