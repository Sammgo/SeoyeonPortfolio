import type { ReactNode } from "react";
import HomeButton from "./HomeButton";
import titleAbout from "../assets/title-about.png";
import titleContact from "../assets/title-contact.png";
import titleMusic from "../assets/title-music.png";
import "./SubPageLayout.css";

type Page = "about" | "contact" | "music";

const TITLE_IMAGES: Record<Page, string> = {
  about: titleAbout,
  contact: titleContact,
  music: titleMusic,
};

interface SubPageLayoutProps {
  page: Page;
  title: string; // used as the image's alt text
  children: ReactNode;
}

export default function SubPageLayout({ page, title, children }: SubPageLayoutProps) {
  return (
    <div className="subpage">
      <div className="stage">
        <HomeButton />
        <h1 className={`subpage__title subpage__title--${page}`}>
          <img src={TITLE_IMAGES[page]} alt={title} />
        </h1>
        <div className={`subpage__panel subpage__panel--${page}`}>{children}</div>
      </div>
    </div>
  );
}
