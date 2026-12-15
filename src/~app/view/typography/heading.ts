import { useFont } from '@font';

export const headingTypography = useFont({
  latin: {
    font: ['poppins', 'normal', 500],
    css: {
      fontFamily: 'poppins, sans-serif',
      fontWeight: '500',
      fontSize: '1.9rem',
      lineHeight: '1.3',
    },
  },
});
