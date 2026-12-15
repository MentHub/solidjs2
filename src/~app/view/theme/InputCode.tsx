import { t } from '@config/i18n';
import { Component, css, For } from '@config/solidjs';

export const InputCode: Component<{
  label: string;
  error?: string;
  value?: string;
  onChange: (value: string) => void;
}> = (props) => {
  const inputRefs: HTMLInputElement[] = [];

  const getCharArray = () => {
    const value = props.value || '';
    const chars = value.replace('-', '').split('');
    return Array(8)
      .fill('')
      .map((_, i) => chars[i] || '');
  };

  const updateValue = (chars: string[]) => {
    const cleanChars = chars.filter((c) => c !== '');
    let newValue = cleanChars.join('');
    if (newValue.length > 4) {
      newValue = newValue.slice(0, 4) + '-' + newValue.slice(4);
    }
    props.onChange(newValue);
  };

  const handleInput = (index: number, e: InputEvent) => {
    const target = e.currentTarget as HTMLInputElement;
    const inputValue = target.value.toUpperCase().replace(/[^A-Z0-9]/g, '');

    const chars = getCharArray();

    if (inputValue.length > 1) {
      const pastedChars = inputValue.split('').slice(0, 8 - index);
      pastedChars.forEach((char, i) => {
        if (index + i < 8) {
          chars[index + i] = char;
        }
      });
      updateValue(chars);

      const nextIndex = Math.min(index + pastedChars.length, 7);
      setTimeout(() => inputRefs[nextIndex]?.focus(), 0);
    } else {
      chars[index] = inputValue;
      updateValue(chars);

      if (inputValue && index < 7) {
        setTimeout(() => inputRefs[index + 1]?.focus(), 0);
      }
    }
  };

  const handleKeyDown = (index: number, e: KeyboardEvent) => {
    if (e.key === 'Backspace') {
      const chars = getCharArray();
      if (!chars[index] && index > 0) {
        chars[index - 1] = '';
        updateValue(chars);
        setTimeout(() => inputRefs[index - 1]?.focus(), 0);
      } else {
        chars[index] = '';
        updateValue(chars);
      }
    } else if (e.key === 'ArrowLeft' && index > 0) {
      inputRefs[index - 1]?.focus();
    } else if (e.key === 'ArrowRight' && index < 7) {
      inputRefs[index + 1]?.focus();
    }
  };

  const handlePaste = (e: ClipboardEvent) => {
    e.preventDefault();
    const pasteData = e.clipboardData?.getData('text') || '';
    const cleanData = pasteData
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, '')
      .slice(0, 8);

    if (cleanData) {
      const chars = cleanData.split('');
      const fullChars = Array(8)
        .fill('')
        .map((_, i) => chars[i] || '');
      updateValue(fullChars);

      const nextIndex = Math.min(cleanData.length, 7);
      setTimeout(() => inputRefs[nextIndex]?.focus(), 0);
    }
  };

  return (
    <div class='form-field'>
      <label>
        {props.label}
        <br />
      </label>

      <div
        class={css({
          display: 'flex',
          alignItems: 'center',
          gap: '5px',
        })}
        onPaste={handlePaste}
      >
        <For each={Array(8).fill(0)}>
          {(_, i) => (
            <>
              <input
                ref={(el) => (inputRefs[i()] = el)}
                type='text'
                value={getCharArray()[i()]}
                onInput={(e) => handleInput(i(), e)}
                onKeyDown={(e) => handleKeyDown(i(), e)}
                maxlength='1'
                autocomplete='off'
                spellcheck='false'
                class={css({
                  width: '30px',
                  height: '40px',
                  textAlign: 'center',
                  fontSize: '20px',
                  fontWeight: 'bold',
                  fontFamily: 'monospace',
                  borderRadius: '4px',
                  transition: 'all 0.2s ease',
                  border: '1px solid #004B8C7A !important',
                  background: '#F7FBFF7A !important',
                })}
              />
              {i() === 3 && (
                <span
                  class={css({
                    fontSize: '20px',
                    fontWeight: 'bold',
                    color: '#666',
                    margin: '0 5px',
                  })}
                >
                  -
                </span>
              )}
            </>
          )}
        </For>
      </div>

      {props.error && <error>{t(props.error)}</error>}
    </div>
  );
};
