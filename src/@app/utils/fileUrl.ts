const cdn = import.meta.env.VITE_FILES_CDN;

export const fileUrl = (path?: string | null) => {
  if (!path) return '';
  if (path.startsWith('http')) return path;

  return `${cdn}/${path.replace(/^\/+/, '')}`;
};
