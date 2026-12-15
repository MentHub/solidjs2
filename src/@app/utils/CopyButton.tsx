import { Component, createSignal } from '@config/solidjs';
import { copyToClipboard } from './copyToClipboard';

export const CopyButton: Component<{ text: string }> = (props) => {
  const [copied, setCopied] = createSignal(false);

  return (
    <copybutton
      class='click'
      onClick={() => copyToClipboard(props.text, setCopied)}
    >
      {copied() ? <i class='fa fa-check' /> : <i class='fa fa-copy' />}
    </copybutton>
  );
};
