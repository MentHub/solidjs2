import { useFont } from '@font';

export const headingSmallerTypography = useFont({
  latin: {
    font: ['poppins', 'normal', 500],
    css: {
      fontFamily: 'poppins, sans-serif',
      fontWeight: '500',
      fontSize: '1.3rem',
      lineHeight: '1.3',
    },
  },
});
