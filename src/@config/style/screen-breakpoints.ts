const [_mobile, tablet, desktop] = [360, 768, 1200];

export const screen = {
  mobile: `@media (max-width: ${tablet - 0.1}px)`, // 0 - 767
  maxTablet: `@media (max-width: ${desktop - 0.1}px)`, // 0 - 1199
  tablet: `@media (min-width: ${tablet}px) and (max-width: ${desktop - 0.1}px)`, // 768 - 1199
  minTablet: `@media (min-width: ${tablet}px)`, // 768 - infinity
  desktop: `@media (min-width: ${desktop}px)`, // 1200 - infinity
};
