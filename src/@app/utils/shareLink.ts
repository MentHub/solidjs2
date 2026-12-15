import { t } from '@config/i18n';
import Swal from 'sweetalert2';

export const shareLink = ({
  title,
  text,
  path,
}: {
  title: string;
  text: string;
  path: string;
}) => {
  if (navigator.share) {
    navigator.share({
      title,
      text,
      url: path,
    });
  } else if (__CAPACITOR__) {
    import('@capacitor/share').then(({ Share }) => {
      Share.share({ title, text, url: path });
    });
  } else {
    navigator.clipboard.writeText(path);
    Swal.fire({ icon: 'success', text: t('app.link_copied'), timer: 1000 });
  }
};
