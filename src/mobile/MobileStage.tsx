import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import homeIcon from "../assets/mobile/home-icon.png";
import { at } from "./layout";
import "./mobile.css";

/** The dark panel: 288 x 600 at (36, 84) on every page. */
export function MobilePanel({ src, alt = "" }: { src: string; alt?: string }) {
  return <img src={src} alt={alt} className="m-abs m-panel" style={at(36, 84, 288)} />;
}

export function MobileHomeButton() {
  return (
    <Link to="/" className="m-abs m-tap" style={at(14, 20, 59)} aria-label="Home">
      <img src={homeIcon} alt="Home" />
    </Link>
  );
}

export default function MobileStage({ children }: { children: ReactNode }) {
  return (
    <div className="m-page">
      <div className="m-stage">{children}</div>
    </div>
  );
}
