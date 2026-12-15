import { Component, css } from '@config/solidjs';
import { FormError } from './FormError';

export const AutoGrowTextarea: Component<{
  label: string;
  value: string;
  onChange: (e: any) => void;
  placeholder?: string;
  maxLength?: number;
  rows?: number;
  error?: string;
}> = (props) => {
  const currentLength = () => props.value?.length || 0;

  return (
    <autogrowtextarea class='form-field'>
      <label>{props.label}</label>
      <growarea
        data-replicated-value={`${props.value} " "`}
        class={css({
          display: 'grid',
          '&:after': {
            content: 'attr(data-replicated-value) " "',
            whiteSpace: 'pre-wrap',
            visibility: 'hidden',
          },
          '& > textarea': {
            resize: 'none',
            overflow: 'hidden',
          },
          '& > textarea, &:after': {
            font: 'inherit',
            gridArea: '1 / 1 / 2 / 2',
          },
        })}
      >
        <textarea
          placeholder={props.placeholder}
          rows={props.rows || 1}
          maxlength={props.maxLength}
          onInput={(e) => {
            e.currentTarget.parentElement!.dataset.replicatedValue =
              e.currentTarget.value;
            props.onChange(e);
          }}
        >
          {props.value}
        </textarea>
      </growarea>
      <errorsection
        class={css({
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          counter: { fontSize: '12px', color: '#000', fontWeight: 300 },
        })}
      >
        <FormError error={props.error} />

        {props.maxLength && (
          <counter>
            {currentLength()} / {props.maxLength}
          </counter>
        )}
      </errorsection>
    </autogrowtextarea>
  );
};
