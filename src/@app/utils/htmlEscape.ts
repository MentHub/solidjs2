export const htmlEscape = function (str: string) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
};

export const htmlEscapeUrl = function (str: string) {
  return htmlEscape(str).replace(
    /(https?:\/\/([-\w\.]+)+(:\d+)?(\/([\w\/_\.]*(\?\S+)?)?)?)/gi,
    "<a href='$1' target='_blank'>$1</a>"
  );
};
