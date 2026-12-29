import { useId } from 'react';
import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from 'react';
import { cx } from './cx';
import { Icon } from './Icon';

interface FieldProps {
  label: string;
  /** Help text shown under the label and linked to the control. */
  hint?: string;
  /** Error text. When set, the control is marked invalid and linked to the message. */
  error?: string;
  /** Text shown after the label for optional fields (for example "(facultatif)"). Fields are required by default. */
  optionalText?: string;
}

interface Ids {
  control: string;
  hint?: string;
  error?: string;
}

function useFieldIds({ hint, error }: FieldProps): Ids {
  const base = useId();
  return {
    control: `${base}-control`,
    hint: hint ? `${base}-hint` : undefined,
    error: error ? `${base}-error` : undefined,
  };
}

function describedBy(ids: Ids) {
  return [ids.hint, ids.error].filter(Boolean).join(' ') || undefined;
}

function FieldShell({
  ids,
  label,
  hint,
  error,
  optionalText,
  children,
}: FieldProps & { ids: Ids; children: ReactNode }) {
  return (
    <div className={cx('field', error && 'field--invalid')}>
      <label className="field__label" htmlFor={ids.control}>
        {label}
        {optionalText ? <span className="field__optional"> {optionalText}</span> : null}
      </label>
      {hint ? (
        <p className="field__hint" id={ids.hint}>
          {hint}
        </p>
      ) : null}
      {children}
      {error ? (
        <p className="field__error" id={ids.error}>
          <Icon name="alert" />
          <span>{error}</span>
        </p>
      ) : null}
    </div>
  );
}

export function TextField({
  label,
  hint,
  error,
  optionalText,
  className,
  required = !optionalText,
  ...rest
}: FieldProps & InputHTMLAttributes<HTMLInputElement>) {
  const ids = useFieldIds({ label, hint, error });
  return (
    <FieldShell ids={ids} label={label} hint={hint} error={error} optionalText={optionalText}>
      <input
        id={ids.control}
        className={cx('control', className)}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(ids)}
        {...rest}
      />
    </FieldShell>
  );
}

export function TextAreaField({
  label,
  hint,
  error,
  optionalText,
  className,
  required = !optionalText,
  rows = 5,
  ...rest
}: FieldProps & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const ids = useFieldIds({ label, hint, error });
  return (
    <FieldShell ids={ids} label={label} hint={hint} error={error} optionalText={optionalText}>
      <textarea
        id={ids.control}
        className={cx('control', className)}
        rows={rows}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(ids)}
        {...rest}
      />
    </FieldShell>
  );
}

export function SelectField({
  label,
  hint,
  error,
  optionalText,
  className,
  required = !optionalText,
  children,
  ...rest
}: FieldProps & SelectHTMLAttributes<HTMLSelectElement>) {
  const ids = useFieldIds({ label, hint, error });
  return (
    <FieldShell ids={ids} label={label} hint={hint} error={error} optionalText={optionalText}>
      <select
        id={ids.control}
        className={cx('control', 'control--select', className)}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(ids)}
        {...rest}
      >
        {children}
      </select>
    </FieldShell>
  );
}

export function CheckboxField({
  label,
  hint,
  error,
  className,
  ...rest
}: Omit<FieldProps, 'optionalText'> & Omit<InputHTMLAttributes<HTMLInputElement>, 'type'>) {
  const ids = useFieldIds({ label, hint, error });
  return (
    <div className={cx('field', error && 'field--invalid')}>
      <div className="choice">
        <input
          id={ids.control}
          type="checkbox"
          className={cx('choice__input', className)}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(ids)}
          {...rest}
        />
        <label className="choice__label" htmlFor={ids.control}>
          {label}
        </label>
      </div>
      {hint ? (
        <p className="field__hint choice__hint" id={ids.hint}>
          {hint}
        </p>
      ) : null}
      {error ? (
        <p className="field__error" id={ids.error}>
          <Icon name="alert" />
          <span>{error}</span>
        </p>
      ) : null}
    </div>
  );
}

export function RadioGroup({
  legend,
  name,
  options,
  hint,
  error,
  defaultValue,
}: {
  legend: string;
  name: string;
  options: Array<{ value: string; label: string }>;
  hint?: string;
  error?: string;
  defaultValue?: string;
}) {
  const base = useId();
  const hintId = hint ? `${base}-hint` : undefined;
  const errorId = error ? `${base}-error` : undefined;
  return (
    <fieldset
      className={cx('field', 'fieldset', error && 'field--invalid')}
      aria-describedby={[hintId, errorId].filter(Boolean).join(' ') || undefined}
    >
      <legend className="field__label">{legend}</legend>
      {hint ? (
        <p className="field__hint" id={hintId}>
          {hint}
        </p>
      ) : null}
      {options.map((option) => {
        const id = `${base}-${option.value}`;
        return (
          <div className="choice" key={option.value}>
            <input
              id={id}
              type="radio"
              className="choice__input"
              name={name}
              value={option.value}
              defaultChecked={option.value === defaultValue}
              required
            />
            <label className="choice__label" htmlFor={id}>
              {option.label}
            </label>
          </div>
        );
      })}
      {error ? (
        <p className="field__error" id={errorId}>
          <Icon name="alert" />
          <span>{error}</span>
        </p>
      ) : null}
    </fieldset>
  );
}
