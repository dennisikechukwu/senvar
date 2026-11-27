import { Approach } from "@/components/sections/approach";
import { ClosingCta } from "@/components/sections/closing-cta";
import { Faq } from "@/components/sections/faq";
import { Hero } from "@/components/sections/hero";
import { Problems } from "@/components/sections/problems";
import { Services } from "@/components/sections/services";

/** Dark and light sections alternate; each light run shares one atmosphere. */
export default function HomePage() {
  return (
    <>
      <Hero />
      <div className="atmosphere">
        <Problems />
        <Services />
      </div>
      <Approach />
      <div className="atmosphere">
        <Faq />
      </div>
      <ClosingCta />
    </>
  );
}
