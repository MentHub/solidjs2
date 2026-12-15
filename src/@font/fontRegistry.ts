import { FontRegistry } from '@font/types';

export const fontRegistry = ((name, font) => {
  fontRegistry[name] = font;
  return name;
}) as FontRegistry;
