import { Link } from "react-router-dom";
import useIsMobile from "../hooks/useIsMobile";
import { MobileHome } from "../mobile/MobilePages";
import titleNotes from "../assets/title-notes.png";
import titleHome from "../assets/title-home.png";
import roomBackground from "../assets/room-background.png";
import deskContact from "../assets/desk-contact.png";
import bedMusic from "../assets/bed-music.png";
import shelfAbout from "../assets/shelf-about.png";
import lace from "../assets/lace.png";
import "./Home.css";

export default function Home() {
  const isMobile = useIsMobile();
  if (isMobile) return <MobileHome />;

  return (
    <div className="home">
      <div className="stage">
        <img src={titleNotes} alt="" className="home__notes" />
        <h1 className="home__title">
          <img src={titleHome} alt="Yullin's Music Room" />
        </h1>

        <div className="home__room" role="group" aria-label="Site navigation">
          <img src={roomBackground} alt="" className="home__room-bg" />

          <Link
            to="/contact"
            className="home__hotspot home__hotspot--desk"
            aria-label="Contact me"
          >
            <img src={deskContact} alt="Contact me" />
          </Link>

          <Link
            to="/music"
            className="home__hotspot home__hotspot--bed"
            aria-label="Check my music"
          >
            <img src={bedMusic} alt="Check my music" />
          </Link>

          <Link
            to="/about"
            className="home__hotspot home__hotspot--shelf"
            aria-label="About me"
          >
            <img src={shelfAbout} alt="About me" />
          </Link>
        </div>

        <img src={lace} alt="" className="home__lace" />
      </div>
    </div>
  );
}
