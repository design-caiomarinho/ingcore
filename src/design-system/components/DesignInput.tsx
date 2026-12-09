import { forwardRef, useId, type CSSProperties, type InputHTMLAttributes, type ReactNode } from 'react';
import { colorRows } from '../tokens/explorer-colors';
import { typographyRecipes } from '../tokens/typography';
import { radiusSemantic } from '../tokens/radius';
import { spacingSemantic } from '../tokens/spacing';
import { strokeSemantic } from '../tokens/stroke';
import { assetUrl } from '../../portal/paths';
import './design-input.scss';

export type DesignInputState = 'Default' | 'Hover' | 'Pressed' | 'Typing' | 'Focus' | 'Critical' | 'Disabled';
export type DesignInputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string; showLabel?: boolean; hint?: string; showHint?: boolean;
  leftIcon?: boolean; rightIcon?: boolean; invalid?: boolean; previewState?: DesignInputState;
  selectLeftIcon?: ReactNode; selectRightIcon?: ReactNode; selectHintIcon?: ReactNode;
};
const color = (path: string) => {
  const token = colorRows.find(token => token.layer === 'semantic' && token.path === path);
  if (!token) throw new Error(`Cor do Input ausente no DS: ${path}`);
  return token.light.cssValue;
};
const space = (name: string) => `${spacingSemantic.find(token => token.name === name)!.value}px`;
const radius = (name: string) => `${radiusSemantic.find(token => token.name === name)!.value}px`;
const body = typographyRecipes.find(token => token.id === 'body/md/regular')!;
const valueType = typographyRecipes.find(token => token.id === 'body/lg/medium')!;
const hintType = typographyRecipes.find(token => token.id === 'body/sm/regular')!;
const recipe = {
  '--ds-input-family': body.family, '--ds-input-size': `${body.size}px`, '--ds-input-weight': body.weight,
  '--ds-input-line': Number.parseFloat(body.height) / 100, '--ds-input-tracking': `${Number.parseFloat(body.letterSpacing) / 100}em`,
  '--ds-input-value-weight': valueType.weight, '--ds-input-value-size': valueType.size + 'px',
  '--ds-input-hint-size': `${hintType.size}px`, '--ds-input-hint-weight': hintType.weight,
  '--ds-input-hint-line': Number.parseFloat(hintType.height) / 100,
  '--ds-input-content': color('content/primary'), '--ds-input-placeholder': color('content/tertiary'),
  '--ds-input-on-disabled': color('content/on-disabled'), '--ds-input-critical-content': color('content/critical'),
  '--ds-input-surface': color('surface/default'), '--ds-input-disabled': color('action/disabled'),
  '--ds-input-border': color('border/default'), '--ds-input-brand': color('border/brand'),
  '--ds-input-critical': color('border/critical'), '--ds-input-disabled-border': color('border/disabled'),
  '--ds-input-gap': space('xs'), '--ds-input-icon-gap': space('sm'), '--ds-input-slot-gap': space('md'),
  '--ds-input-padding': space('lg'), '--ds-input-radius': radius('sm'), '--ds-input-focus-radius': radius('md'),
  '--ds-input-stroke': `${strokeSemantic.find(token => token.name === 'subtle')!.value}px`,
} as CSSProperties;

/** Input documentado: receitas e assets do DS, independentes dos controles do portal. */
export const DesignInput = forwardRef<HTMLInputElement, DesignInputProps>(function DesignInput({
  id, label, showLabel = true, hint, showHint = false, leftIcon = false, rightIcon = false,
  selectLeftIcon, selectRightIcon, selectHintIcon, invalid = false, disabled = false, previewState,
  className = '', style, 'aria-describedby': describedBy, 'aria-invalid': ariaInvalid, ...props
}, ref) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const hintId = `${inputId}-hint`;
  const isDisabled = disabled || previewState === 'Disabled';
  const isInvalid = invalid || previewState === 'Critical' || ariaInvalid === true || ariaInvalid === 'true';
  const hasLabel = showLabel && !!label;
  const hasHint = showHint && !!hint;
  const icon = (side: 'left' | 'right') => <span className={`ds-input-icon ds-input-icon-${side}`} aria-hidden="true">
    {side === 'left' && selectLeftIcon || side === 'right' && selectRightIcon || <>
      <img className="ds-input-icon-default" src={assetUrl('ds-input-component.svg')} alt="" />
      <img className="ds-input-icon-active" src={assetUrl(`ds-input-component-${isDisabled ? 'disabled' : isInvalid && side === 'right' ? 'critical' : 'active'}.svg`)} alt="" />
    </>}
  </span>;
  return <div className={`ds-input ${className}`.trim()} style={{...recipe, ...style}} data-state={previewState} data-disabled={isDisabled || undefined} data-invalid={isInvalid || undefined}>
    {hasLabel && <label className="ds-input-label" htmlFor={inputId}>{label}</label>}
    <div className="ds-input-control">
      <div className="ds-input-content">{leftIcon && icon('left')}
        <input {...props} ref={ref} id={inputId} disabled={isDisabled} aria-label={props['aria-label'] ?? (!hasLabel ? label || 'Input' : undefined)}
          aria-invalid={isInvalid || undefined} aria-describedby={[describedBy, hasHint ? hintId : undefined].filter(Boolean).join(' ') || undefined} />
      </div>
      {rightIcon && icon('right')}
    </div>
    {hasHint && <div className="ds-input-hint" id={hintId}><span className="ds-input-hint-icon" aria-hidden="true">{selectHintIcon ?? <img src={assetUrl(`ds-input-info${isDisabled ? '-disabled' : isInvalid ? '-critical' : ''}.svg`)} alt="" />}</span><p>{hint}</p></div>}
  </div>;
});
