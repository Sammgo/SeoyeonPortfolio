import SubPageLayout from "../components/SubPageLayout";
import useIsMobile from "../hooks/useIsMobile";
import { MobileContact } from "../mobile/MobilePages";
import contactContent from "../assets/contact-content.png";
import { contactLinks } from "../config/links";
import "./Contact.css";

export default function Contact() {
  const isMobile = useIsMobile();
  if (isMobile) return <MobileContact />;

  return (
    <SubPageLayout page="contact" title="Contact me">
      <img
        src={contactContent}
        alt="Instagram: swintery_. Email: yullinsy@gmail.com. TikTok: @yullinseoyeon."
        className="panel-bg"
      />

      {/* Invisible tap targets over the baked-in text, so visitors can
          actually open Instagram / email / TikTok with one tap. */}
      <a
        href={contactLinks.instagram}
        target="_blank"
        rel="noreferrer noopener"
        className="contact__hotspot contact__hotspot--instagram"
        aria-label="Open Instagram: swintery_"
      />
      <a
        href={`mailto:${contactLinks.email}`}
        className="contact__hotspot contact__hotspot--email"
        aria-label={`Email ${contactLinks.email}`}
      />
      <a
        href={contactLinks.tiktok}
        target="_blank"
        rel="noreferrer noopener"
        className="contact__hotspot contact__hotspot--tiktok"
        aria-label="Open TikTok: @yullinseoyeon"
      />
    </SubPageLayout>
  );
}
