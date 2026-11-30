import { useLayoutEffect, useRef, useState, type ButtonHTMLAttributes, type CSSProperties } from 'react';
import recipes from '../tokens/button.figma.json';
import './design-button.scss';

export type DesignButtonVariant = 'Primary' | 'Secondary' | 'Tertiary' | 'Link';
export type DesignButtonState = 'Default' | 'Hover' | 'Pressed' | 'Focus' | 'Disabled';
type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: DesignButtonVariant;
  size?: 'Small' | 'Medium' | 'Large';
  critical?: boolean;
  icon?: boolean;
  iconPosition?: 'left' | 'right';
  animateSize?: boolean;
  onlyIcon?: boolean;
  previewState?: DesignButtonState;
};

/** Amostra do DS: receitas independentes dos controles da interface do portal. */
export function DesignButton({variant = 'Primary', size = 'Medium', critical = false, icon = false, iconPosition = 'left', animateSize = false, onlyIcon = false, previewState, disabled, children = 'Salvar alterações', className = '', style, ...props}: Props) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [dimensions, setDimensions] = useState<{width: number; height: number} | null>(null);
  useLayoutEffect(() => {
    if (!animateSize) return;
    const button = buttonRef.current;
    const container = button?.parentElement;
    if (!button || !container) return;
    let disposed = false;
    const measure = () => {
      if (disposed || !button.isConnected) return;
      const containerStyle = getComputedStyle(container);
      const available = container.clientWidth - parseFloat(containerStyle.paddingLeft) - parseFloat(containerStyle.paddingRight);
      if (available <= 0) return;
      const sample = button.cloneNode(true) as HTMLButtonElement;
      sample.removeAttribute('id');
      sample.setAttribute('aria-hidden', 'true');
      sample.inert = true;
      Object.assign(sample.style, {
        position: 'absolute', visibility: 'hidden', pointerEvents: 'none',
        transition: 'none', animation: 'none', left: '0', top: '0',
        width: typeof style?.width === 'number' ? `${style.width}px` : style?.width || (onlyIcon ? 'var(--ingcore-button-height)' : 'max-content'),
        height: typeof style?.height === 'number' ? `${style.height}px` : style?.height || '',
        maxWidth: `${available}px`,
      });
      container.appendChild(sample);
      try {
        const rect = sample.getBoundingClientRect();
        setDimensions(previous => previous && Math.abs(previous.width - rect.width) < 0.25 && Math.abs(previous.height - rect.height) < 0.25 ? previous : {width: rect.width, height: rect.height});
      } finally { sample.remove(); }
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    void document.fonts.ready.then(measure);
    return () => { disposed = true; observer.disconnect(); };
  }, [animateSize, variant, size, icon, iconPosition, onlyIcon, children, style]);
  const find = (state: string) => recipes.find(recipe => recipe.name.startsWith(`Style=${variant}, `) && recipe.name.includes(`State=${state === 'Disabled' ? 'Default' : state},`) && recipe.name.includes(`Critical=${critical ? 'True' : 'False'},`) && recipe.name.includes(`Disabled=${state === 'Disabled' ? 'True' : 'False'},`) && recipe.name.includes(`Size=${variant === 'Link' ? 'Small' : 'Medium'},`))!;
  const variables: Record<string, string | number> = {};
  for (const state of ['Default', 'Hover', 'Pressed', 'Focus', 'Disabled']) {
    const recipe = find(state);
    for (const [property, value] of Object.entries({bg: recipe.bg, color: recipe.color, border: recipe.border})) variables[`--ingcore-button-${state.toLowerCase()}-${property}`] = value;
  }
  const base = find('Default');
  const height = variant === 'Link' ? base.height : {Small: 32, Medium: 40, Large: 48}[size];
  variables['--ingcore-button-height'] = `${height}px`;
  variables['--ingcore-button-padding'] = variant === 'Link' ? '0px' : `${{Small: 8, Medium: 12, Large: 16}[size]}px`;
  variables['--ingcore-button-radius'] = `${base.radius}px`;
  const isDisabled = disabled || previewState === 'Disabled';
  return <button {...props} ref={buttonRef} type={props.type ?? 'button'} disabled={isDisabled} className={`ds-button ${className}`.trim()}
    data-state={previewState} data-icon-only={onlyIcon || undefined} data-with-icon={icon && !onlyIcon || undefined} data-icon-position={iconPosition} data-animated={animateSize || undefined} data-variant={variant}
    style={{...variables, ...style, ...(animateSize && dimensions ? dimensions : {})} as CSSProperties}>
    <span className="ds-button-icon" data-visible={icon || onlyIcon || undefined} aria-hidden="true" style={{maskImage: `url(${import.meta.env.BASE_URL}assets/design-system-icons/2147-16688.svg)`}} />
    <span className="ds-button-label" aria-hidden={onlyIcon || undefined}>{children}</span>
  </button>;
}