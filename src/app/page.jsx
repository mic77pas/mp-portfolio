import HeroStage from "../../_components/home/HeroStage";
import ProfileCard from "../../_components/home/ProfileCard";
import Experience from "../../_components/home/Experience";
import ProjectsPreview from "../../_components/home/ProjectsPreview";
import ScrollTopOnLoad from "../../_components/home/ScrollTopOnLoad";

export default function Home() {
  return (
    <div className="w-full flex flex-col items-center">
      <ScrollTopOnLoad />

      {/* The hero holds still while this content slides up over it, then
          stays above the About row as a banner (see HeroStage) */}
      <HeroStage>
        {/* full width; the side padding matches the sheet's top padding
            (HeroStage), so the About row sits evenly inside the sheet */}
        <div className="w-full px-5 md:px-6 pb-[60px] md:pb-[90px] flex flex-col gap-[52px]">
          <ProfileCard />
          <Experience />
          <ProjectsPreview />
        </div>
      </HeroStage>
    </div>
  );
}
