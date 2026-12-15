import { useFont } from '@font';

export const headingSmallTypography = useFont({
  latin: {
    font: ['poppins', 'normal', 700],
    css: {
      fontFamily: 'poppins, sans-serif',
      fontWeight: '700',
      fontSize: '1.3rem',
      lineHeight: '1.6',
    },
  },
});
