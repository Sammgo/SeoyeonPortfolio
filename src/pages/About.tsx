import SubPageLayout from "../components/SubPageLayout";
import useIsMobile from "../hooks/useIsMobile";
import { MobileAbout } from "../mobile/MobilePages";
import aboutContent from "../assets/about-content.png";

export default function About() {
  const isMobile = useIsMobile();
  if (isMobile) return <MobileAbout />;

  return (
    <SubPageLayout page="about" title="About me">
      <img
        src={aboutContent}
        alt="Hi! I'm Yullin. I'm a singer-songwriter based in London, currently studying performance and songwriting at BIMM. I'm originally from South Korea. My music blends dreamy indie sounds with soft jazz and R&B influences, creating a warm, cosy, and emotional vibe. I focus on melodies, grooves, and storytelling."
        className="panel-bg"
      />
    </SubPageLayout>
  );
}
