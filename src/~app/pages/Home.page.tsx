import { SkeletonBasic } from '@app/view/theme/SkeletonBasic';
import { Component, Loading } from '@config/solidjs';
import { HomepageCategories } from '~app/view/blocks/homepage/category/HomepageCategories';
import { HomepageHero } from '~app/view/blocks/homepage/heroBanner/HomepageHero';
import { HomepageExploreCTA } from '~app/view/blocks/homepage/HomepageExploreCTA';
import { HomepageWhyUs } from '~app/view/blocks/homepage/HomepageWhyUs';
import { HomepageHowItWorks } from '~app/view/blocks/homepage/howitworks/HomepageHowItWorks';
import heroImg from '~app/view/media/image-removebg-preview.png';

export const HomePage: Component = () => {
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
