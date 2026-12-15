import { _error } from './_log';

export const copyToClipboard = async (
  text: string,
  setCopied: (copied: boolean) => void
) => {
  try {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1000);
  } catch (err) {
    _error('Failed to copy:', err);
  }
};
