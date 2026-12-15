export const logifyPopup = (query: string) => {
  const url = `${import.meta.env.VITE_LOGIFY_ORIGIN}/auth?dk=${
    import.meta.env.VITE_LOGIFY_DOMAINKEY
  }&${query}`;

  window.open(
    url,
    '_blank',
    `toolbar=no,location=no,status=no,menubar=no,scrollbars=1,resizable=no,width=480,height=480`
  );
};
