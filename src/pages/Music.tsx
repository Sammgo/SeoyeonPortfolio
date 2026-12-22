import SubPageLayout from "../components/SubPageLayout";
import useIsMobile from "../hooks/useIsMobile";
import { MobileMusic } from "../mobile/MobilePages";
import musicContentBg from "../assets/music-content-bg.png";
import appleMusicLogo from "../assets/apple-music-logo.png";
import spotifyLogo from "../assets/spotify-logo.png";
import youtubeMusicLogo from "../assets/youtube-music-logo.png";
import { musicLinks } from "../config/links";
import "./Music.css";

export default function Music() {
  const isMobile = useIsMobile();
  if (isMobile) return <MobileMusic />;

  return (
    <SubPageLayout page="music" title="Check My Music">
      <img
        src={musicContentBg}
        alt="You can find me on the music platforms!"
        className="panel-bg"
      />

      <a
        href={musicLinks.appleMusic}
        target="_blank"
        rel="noreferrer noopener"
        className="music__hotspot music__hotspot--apple"
        aria-label="Listen on Apple Music"
      >
        <img src={appleMusicLogo} alt="Apple Music" />
      </a>

      <a
        href={musicLinks.youtubeMusic}
        target="_blank"
        rel="noreferrer noopener"
        className="music__hotspot music__hotspot--youtube"
        aria-label="Listen on YouTube Music"
      >
        <img src={youtubeMusicLogo} alt="YouTube Music" />
      </a>

      <a
        href={musicLinks.spotify}
        target="_blank"
        rel="noreferrer noopener"
        className="music__hotspot music__hotspot--spotify"
        aria-label="Listen on Spotify"
      >
        <img src={spotifyLogo} alt="Spotify" />
      </a>
    </SubPageLayout>
  );
}
