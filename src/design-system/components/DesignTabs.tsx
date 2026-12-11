import { forwardRef, useId, useLayoutEffect, useRef, useState, type ButtonHTMLAttributes, type CSSProperties, type ReactNode } from 'react';
import { colorRows } from '../tokens/explorer-colors';
import { typographyRecipes } from '../tokens/typography';
import { radiusSemantic } from '../tokens/radius';
import { spacingSemantic } from '../tokens/spacing';
import { assetUrl } from '../../portal/paths';
import './design-tabs.scss';

export const tabsStates = ['Default', 'Hover', 'Pressed', 'Focus', 'Disabled'] as const;
export type TabsState = typeof tabsStates[number];
export type TabsVariant = 'Container' | 'Plain';
export type TabsComposition = 'Texto' | 'Ícone e texto' | 'Somente ícone';
export type DesignTabItem = { value: string; label: string; disabled?: boolean; content?: ReactNode };
const label = typographyRecipes.find(token => token.id === 'label/sm')!;
const color = (path: string) => colorRows.find(row => row.layer === 'semantic' && row.path === path)!.light.cssValue;
const radius = (name: string) => radiusSemantic.find(token => token.name === name)!.value + 'px';
const space = (name: string) => spacingSemantic.find(token => token.name === name)!.value + 'px';
const recipe = {
  '--tabs-family': label.family, '--tabs-size': label.size + 'px', '--tabs-weight': label.weight,
  '--tabs-line': Number.parseFloat(label.height) / 100, '--tabs-tracking': Number.parseFloat(label.letterSpacing) / 100 + 'em',
  '--tabs-brand': color('content/brand'), '--tabs-on-brand': color('content/on-brand'),
  '--tabs-selected': color('action/primary/default'), '--tabs-default': color('action/secondary/default'),
  '--tabs-hover': color('action/secondary/hover'), '--tabs-pressed': color('action/secondary/pressed'),
  '--tabs-disabled': color('action/disabled'), '--tabs-disabled-content': color('content/on-disabled'),
  '--tabs-border': color('border/default'), '--tabs-focus': color('border/brand'),
  '--tabs-radius': radius('sm'), '--tabs-container-radius': radius('md'), '--tabs-xs': space('xs'), '--tabs-sm': space('sm'),
} as CSSProperties;

type TabProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'role' | 'aria-selected'> & {
  selected?: boolean; composition?: TabsComposition; previewState?: TabsState;
};
export const DesignTab = forwardRef<HTMLButtonElement, TabProps>(function DesignTab({
  selected = false, composition = 'Texto', previewState = 'Default', disabled = false,
  children, className = '', style, ...props
}, ref) {
  const isDisabled = disabled || previewState === 'Disabled';
  return <button {...props} ref={ref} type="button" role="tab" aria-selected={selected} disabled={isDisabled}
    data-state={previewState} data-icon-only={composition === 'Somente ícone' || undefined}
    className={('ds-tab ' + className).trim()} style={{...recipe, ...style}}>
    {composition !== 'Texto' && <span className="ds-tab-icon" aria-hidden="true">
      {['default', 'selected', 'disabled'].map(state => <img key={state} data-icon-state={state}
        src={assetUrl('ds-tab-add-' + state + '.svg')} alt="" />)}
    </span>}
    {composition !== 'Somente ícone' && <span>{children}</span>}
  </button>;
});

type Props = {
  items: DesignTabItem[]; value: string; onValueChange: (value: string) => void; variant?: TabsVariant;
  composition?: TabsComposition; previewState?: TabsState; disabled?: boolean; 'aria-label': string;
};
/** Grupo do DS, separado das abas de navegação usadas pela interface do portal. */
export function DesignTabs({items, value, onValueChange, variant = 'Container', composition = 'Texto', previewState = 'Default', disabled: disabledProp = false, 'aria-label': ariaLabel}: Props) {
  const id = useId();
  const list = useRef<HTMLDivElement>(null);
  const disabled = disabledProp || previewState === 'Disabled';
  const active = items.find(item => item.value === value && !item.disabled) ?? items.find(item => !item.disabled);
  const [indicator, setIndicator] = useState<{left: number; width: number; height: number} | null>(null);
  useLayoutEffect(() => {
    const root = list.current;
    if (!root) return;
    const measure = () => {
      const selected = root.querySelector<HTMLButtonElement>('[role="tab"][aria-selected="true"]:not(:disabled)');
      const next = selected ? {left: selected.offsetLeft, width: selected.offsetWidth, height: selected.offsetHeight} : null;
      setIndicator(old => old?.left === next?.left && old?.width === next?.width && old?.height === next?.height ? old : next);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    root.querySelectorAll('[role="tab"]').forEach(tab => observer.observe(tab));
    return () => observer.disconnect();
  }, [items, active?.value, composition, variant, disabled]);
  return <div className="ds-tabs" data-variant={variant} style={recipe}>
    <div className="ds-tabs-scroll"><div className="ds-tabs-list" role="tablist" aria-label={ariaLabel} ref={list}>
      {indicator && <span className="ds-tabs-indicator" aria-hidden="true" style={{width: indicator.width, height: indicator.height, transform: 'translateX(' + indicator.left + 'px)'}} />}
      {items.map((item, index) => <DesignTab key={item.value} id={id + '-tab-' + index}
        aria-label={item.label} aria-controls={item.content !== undefined ? id + '-panel-' + index : undefined}
        tabIndex={item.value === active?.value && !disabled ? 0 : -1} selected={item.value === active?.value}
        composition={composition} disabled={disabled || item.disabled} previewState={previewState}
        onClick={() => onValueChange(item.value)}
        onKeyDown={event => {
          if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return;
          event.preventDefault();
          const enabled = items.filter(tab => !tab.disabled);
          const current = enabled.findIndex(tab => tab.value === item.value);
          const next = event.key === 'Home' ? enabled[0] : event.key === 'End' ? enabled[enabled.length - 1]
            : enabled[(current + (event.key === 'ArrowRight' ? 1 : -1) + enabled.length) % enabled.length];
          if (!next) return;
          onValueChange(next.value);
          const nextIndex = items.findIndex(tab => tab.value === next.value);
          list.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[nextIndex]?.focus();
        }}>{item.label}</DesignTab>)}
    </div></div>
    {items.map((item, index) => item.content !== undefined && <div key={item.value} id={id + '-panel-' + index}
      className="ds-tabs-panel" role="tabpanel" aria-labelledby={id + '-tab-' + index}
      hidden={item.value !== active?.value} tabIndex={disabled ? -1 : 0}>{item.content}</div>)}
  </div>;
}
