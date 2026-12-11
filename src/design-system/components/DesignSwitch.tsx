import { forwardRef, useState, type CSSProperties, type ButtonHTMLAttributes } from 'react';
import { colorRows } from '../tokens/explorer-colors';
import { radiusSemantic } from '../tokens/radius';
import { elevationSemantic, elevationShadow } from '../tokens/elevation';
import './design-switch.scss';

export const switchStates = ['Default', 'Hover', 'Pressed', 'Focus', 'Disabled'] as const;
export const switchSizes = ['Small', 'Medium', 'Large'] as const;
export type SwitchState = typeof switchStates[number];
export type SwitchSize = typeof switchSizes[number];
type Props = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'defaultChecked'> & {
  checked?: boolean; defaultChecked?: boolean; onCheckedChange?: (checked: boolean) => void;
  size?: SwitchSize; previewState?: SwitchState;
};

const color = (path: string) => colorRows.find(row => row.layer === 'semantic' && row.path === path)!.light.cssValue;
const recipe = {
  '--switch-radius': radiusSemantic.find(token => token.name === 'full')!.value + 'px',
  '--switch-off': color('action/primary/subtle/default'), '--switch-off-hover': color('action/primary/subtle/hover'),
  '--switch-off-pressed': color('action/primary/subtle/pressed'), '--switch-on': color('action/primary/default'),
  '--switch-on-hover': color('action/primary/hover'), '--switch-on-pressed': color('action/primary/pressed'),
  '--switch-thumb': color('surface/default'), '--switch-disabled': color('action/disabled'),
  '--switch-disabled-thumb': color('content/on-disabled'), '--switch-focus': color('border/brand'),
  '--switch-shadow': elevationShadow(elevationSemantic.find(token => token.name === 'strong')!),
} as CSSProperties;

/** Switch com trilho e controle independentes para movimento contínuo nos dois sentidos. */
export const DesignSwitch = forwardRef<HTMLButtonElement, Props>(function DesignSwitch({
  checked, defaultChecked = false, onCheckedChange, size = 'Small', previewState = 'Default',
  disabled = false, className = '', style, onClick, ...props
}, ref) {
  const [internalChecked, setInternalChecked] = useState(defaultChecked);
  const selected = checked ?? internalChecked;
  const isDisabled = disabled || previewState === 'Disabled';
  return <button {...props} ref={ref} type="button" role="switch" aria-checked={selected}
    disabled={isDisabled} style={{...recipe, ...style}} className={('ds-switch ' + className).trim()} data-size={size}
    data-state={isDisabled ? 'Disabled' : previewState} data-checked={selected}
    onClick={event => {
      onClick?.(event);
      if (event.defaultPrevented) return;
      if (checked === undefined) setInternalChecked(!selected);
      onCheckedChange?.(!selected);
    }}>
    <span className="ds-switch-track" aria-hidden="true"><span className="ds-switch-thumb" /></span>
  </button>;
});
