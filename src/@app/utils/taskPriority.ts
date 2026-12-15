export const getTaskPriority = (type: string) => {
  switch (type) {
    case 'accountSetup':
      return 1;
    case 'refer':
      return 2;
    case 'card':
      return 3;
    default:
      return 4;
  }
};
