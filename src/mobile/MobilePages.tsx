import { Link } from "react-router-dom";
import MobileStage, { MobileHomeButton, MobilePanel } from "./MobileStage";
import { at } from "./layout";
import { contactLinks, musicLinks } from "../config/links";

import titleHome from "../assets/mobile/title-home.png";
import panelHome from "../assets/mobile/panel-home.webp";
import shelfAbout from "../assets/mobile/shelf-about.png";
import deskContact from "../assets/mobile/desk-contact.png";
import bedMusic from "../assets/mobile/bed-music.png";

import titleAbout from "../assets/mobile/title-about.png";
import panelAbout from "../assets/mobile/panel-about.webp";

import titleContact from "../assets/mobile/title-contact.png";
import panelContact from "../assets/mobile/panel-contact.webp";

import titleMusic from "../assets/mobile/title-music.png";
import panelMusic from "../assets/mobile/panel-music.webp";
import appleMusic from "../assets/mobile/apple-music.png";
import spotify from "../assets/mobile/spotify.png";
import youtubeMusic from "../assets/mobile/youtube-music.png";

const external = { target: "_blank", rel: "noreferrer noopener" } as const;

export function MobileHome() {
  return (
    <MobileStage>
      <h1 className="m-abs" style={at(80, 14, 201)}>
        <img src={titleHome} alt="Yullin's Music Room" />
      </h1>
      <nav aria-label="Site navigation">
        <MobilePanel src={panelHome} />
        <Link to="/about" className="m-abs m-tap" style={at(61, 171, 97)} aria-label="About me">
          <img src={shelfAbout} alt="About me" />
        </Link>
        <Link to="/contact" className="m-abs m-tap" style={at(203, 299, 98)} aria-label="Contact me">
          <img src={deskContact} alt="Contact me" />
        </Link>
        <Link to="/music" className="m-abs m-tap" style={at(62, 494, 126)} aria-label="Check my music">
          <img src={bedMusic} alt="Check my music" />
        </Link>
      </nav>
    </MobileStage>
  );
}

export function MobileAbout() {
  return (
    <MobileStage>
      <MobileHomeButton />
      <h1 className="m-abs" style={at(127, 38, 105)}>
        <img src={titleAbout} alt="About me" />
      </h1>
      <MobilePanel
        src={panelAbout}
        alt="Hi! I'm Yullin. I'm a singer-songwriter based in London, currently studying performance and songwriting at BIMM. I'm originally from South Korea. My music blends dreamy indie sounds with soft jazz and R&B influences, creating a warm, cosy, and emotional vibe. I focus on melodies, grooves, and storytelling."
      />
    </MobileStage>
  );
}

export function MobileContact() {
  return (
    <MobileStage>
      <MobileHomeButton />
      <h1 className="m-abs" style={at(116, 38, 128)}>
        <img src={titleContact} alt="Contact me" />
      </h1>
      <MobilePanel
        src={panelContact}
        alt="Instagram: swintery_. Email: yullinsy@gmail.com. TikTok: @yullinseoyeon."
      />
      <a
        href={contactLinks.instagram}
        {...external}
        className="m-abs m-hotspot"
        style={at(91, 438, 162, 28)}
        aria-label="Open Instagram: swintery_"
      />
      <a
        href={`mailto:${contactLinks.email}`}
        className="m-abs m-hotspot"
        style={at(91, 477, 178, 29)}
        aria-label={`Email ${contactLinks.email}`}
      />
      <a
        href={contactLinks.tiktok}
        {...external}
        className="m-abs m-hotspot"
        style={at(90, 516, 161, 28)}
        aria-label="Open TikTok: @yullinseoyeon"
      />
    </MobileStage>
  );
}

export function MobileMusic() {
  return (
    <MobileStage>
      <MobileHomeButton />
      <h1 className="m-abs" style={at(91, 38, 178)}>
        <img src={titleMusic} alt="Check My Music" />
      </h1>
      <MobilePanel src={panelMusic} alt="You can find me on the music platforms!" />
      <a href={musicLinks.appleMusic} {...external} className="m-abs m-tap" style={at(57, 151, 139)} aria-label="Listen on Apple Music">
        <img src={appleMusic} alt="Apple Music" />
      </a>
      <a href={musicLinks.spotify} {...external} className="m-abs m-tap" style={at(127, 316, 166)} aria-label="Listen on Spotify">
        <img src={spotify} alt="Spotify" />
      </a>
      <a href={musicLinks.youtubeMusic} {...external} className="m-abs m-tap" style={at(118, 489, 191)} aria-label="Listen on YouTube Music">
        <img src={youtubeMusic} alt="YouTube Music" />
      </a>
    </MobileStage>
  );
}
