import { forwardRef, useId, type CSSProperties, type InputHTMLAttributes } from 'react';
import { colorRows } from '../tokens/explorer-colors';
import { typographyRecipes } from '../tokens/typography';
import { radiusSemantic } from '../tokens/radius';
import { spacingSemantic } from '../tokens/spacing';
import { assetUrl } from '../../portal/paths';
import './design-checkbox.scss';

export const checkboxStates = ['Default', 'Hover', 'Pressed', 'Focus', 'Disabled'] as const;
export type CheckboxState = typeof checkboxStates[number];
export type CheckboxType = 'Checkbox' | 'Radio';
type Props = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & {
  label: string; showLabel?: boolean; variant?: CheckboxType; previewState?: CheckboxState;
};
const body = typographyRecipes.find(token => token.id === 'body/md/regular')!;
const color = (path: string) => colorRows.find(row => row.layer === 'semantic' && row.path === path)!.light.cssValue;
const recipe = {
  '--checkbox-font': body.family, '--checkbox-size': body.size + 'px', '--checkbox-weight': body.weight,
  '--checkbox-line': parseFloat(body.height) / 100,
  '--checkbox-radius': radiusSemantic.find(token => token.name === 'xs')!.value + 'px',
  '--checkbox-gap': spacingSemantic.find(token => token.name === 'sm')!.value + 'px',
  '--checkbox-border': color('border/default'), '--checkbox-brand': color('border/brand'),
  '--checkbox-text': color('content/primary'), '--checkbox-disabled-text': color('content/on-disabled'),
  '--checkbox-disabled': color('action/disabled'), '--checkbox-empty': color('action/secondary/default'),
  '--checkbox-empty-hover': color('action/secondary/hover'), '--checkbox-empty-pressed': color('action/secondary/pressed'),
  '--checkbox-filled': color('action/primary/default'), '--checkbox-filled-hover': color('action/primary/hover'),
  '--checkbox-filled-pressed': color('action/primary/pressed'),
} as CSSProperties;

/** Checkbox documentado com propriedades e receitas do Design System. */
export const DesignCheckbox = forwardRef<HTMLInputElement, Props>(function DesignCheckbox({
  label, showLabel = true, variant = 'Checkbox', previewState = 'Default', disabled = false, id, style, className = '', ...props
}, ref) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const isDisabled = disabled || previewState === 'Disabled';
  return <label className={`ds-checkbox ${className}`.trim()} htmlFor={inputId} style={{...recipe, ...style}}
    data-state={previewState} data-disabled={isDisabled || undefined} data-variant={variant}>
    <span className="ds-checkbox-control">
      <input {...props} ref={ref} id={inputId} type={variant === 'Radio' ? 'radio' : 'checkbox'}
        disabled={isDisabled} aria-label={!showLabel ? label : props['aria-label']} />
      <span className="ds-checkbox-box" aria-hidden="true">
        <img src={assetUrl(isDisabled ? 'ds-checkbox-tick-disabled.svg' : 'ds-checkbox-tick.svg')} alt="" />
      </span>
    </span>
    {showLabel && <span className="ds-checkbox-label">{label}</span>}
  </label>;
});
