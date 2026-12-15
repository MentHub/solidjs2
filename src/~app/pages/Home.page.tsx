import { SkeletonBasic } from '@app/view/theme/SkeletonBasic';
import { Component, Loading } from '@config/solidjs';
import { useFont } from '@font';
import { HomepageCategories } from '~app/view/blocks/homepage/category/HomepageCategories';
import { HomepageHero } from '~app/view/blocks/homepage/heroBanner/HomepageHero';
import { HomepageExploreCTA } from '~app/view/blocks/homepage/HomepageExploreCTA';
import { HomepageWhyUs } from '~app/view/blocks/homepage/HomepageWhyUs';
import { HomepageHowItWorks } from '~app/view/blocks/homepage/howitworks/HomepageHowItWorks';
import heroImg from '~app/view/media/image-removebg-preview.png';

export const HomePage: Component = () => {
  // Fredoka One for the hand-drawn headings (`hand`), on this page only. In the
  // body, not at module level: each server render then carries the @font-face
  useFont({ latin: { font: ['fredoka-one', 'normal', 400] } });

  return (
    <Loading fallback={<SkeletonBasic />}>
      <homepage>
        <HomepageHero imageSrc={heroImg} />
        <HomepageCategories />

        <HomepageHowItWorks />
        <HomepageWhyUs />
        <HomepageExploreCTA />
      </homepage>
    </Loading>
  );
};
