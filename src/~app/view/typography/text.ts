import { useFont } from '@font';

export const textTypography = useFont({
  latin: {
    font: ['poppins', 'normal', 300],
    css: {
      fontFamily: 'poppins, sans-serif',
      fontWeight: '300',
      fontSize: '20px',
    },
  },
});
