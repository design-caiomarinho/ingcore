import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react';
import { assetUrl } from '../paths';
import '../styles/input.scss';
import '../styles/select.scss';

type Props = {
  label: string; value: string; options: readonly string[]; onChange: (value: string) => void;
  placeholder?: string; showLabel?: boolean; hint?: string; leading?: ReactNode; hintIcon?: ReactNode;
  chevron?: string; disabled?: boolean; invalid?: boolean; searchable?: boolean;
  renderValue?: (value: string) => ReactNode; className?: string; style?: CSSProperties;
};

/** Shared selection and keyboard behavior for portal controls and DS previews. */
export function SelectField({
  label, value, options, onChange, placeholder, showLabel = true, hint, leading, hintIcon,
  chevron = 'select-chevron.svg', disabled = false, invalid = false, searchable = false, renderValue, className = '', style,
}: Props) {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [query, setQuery] = useState('');
  const expanded = open && !disabled;
  const matches = searchable && expanded
    ? options.filter(option => option.toLocaleLowerCase().includes(query.toLocaleLowerCase()))
    : options;
  const activeIndex = Math.min(active, matches.length - 1);
  const selectedIndex = Math.max(0, options.indexOf(value));
  const close = () => { setOpen(false); setQuery(''); };
  const openList = () => { setActive(selectedIndex); setOpen(true); };
  useEffect(() => { if (disabled) { setOpen(false); setQuery(''); } }, [disabled]);
  useEffect(() => {
    if (!expanded) return;
    const outside = (event: PointerEvent) => { if (!root.current?.contains(event.target as Node)) close(); };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [expanded]);
  useEffect(() => {
    if (expanded) root.current?.querySelector('[data-active]')?.scrollIntoView({block: 'nearest'});
  }, [activeIndex, expanded]);

  const choose = (index: number) => {
    const option = matches[index];
    if (option !== undefined) { onChange(option); close(); }
  };
  const handleKey = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'Tab') { close(); return; }
    if (event.key === 'Escape' && expanded) { event.preventDefault(); close(); return; }
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!expanded) openList();
      else if (matches.length) setActive((activeIndex + (event.key === 'ArrowDown' ? 1 : -1) + matches.length) % matches.length);
    } else if (!searchable && (event.key === 'Home' || event.key === 'End')) {
      event.preventDefault(); setActive(event.key === 'Home' ? 0 : matches.length - 1); setOpen(true);
    } else if (event.key === 'Enter' || (!searchable && event.key === ' ')) {
      event.preventDefault(); if (expanded) choose(activeIndex); else openList();
    }
  };
  const combobox = {
    id, role: 'combobox', 'aria-label': !showLabel ? label : undefined,
    'aria-labelledby': showLabel ? id + '-label' : undefined, 'aria-controls': id + '-list',
    'aria-expanded': expanded, 'aria-haspopup': 'listbox' as const, 'aria-invalid': invalid || undefined,
    'aria-describedby': hint ? id + '-hint' : undefined,
    'aria-activedescendant': expanded && activeIndex >= 0 ? id + '-option-' + activeIndex : undefined,
    onKeyDown: handleKey, disabled,
  };
  const arrow = <span className="input-icon select-chevron" data-open={expanded || undefined} aria-hidden="true"><img src={assetUrl(chevron)} alt="" /></span>;
  const rendered = value && renderValue?.(value);
  return <div className={`input-field select-field ${className}`.trim()} ref={root} style={style} data-disabled={disabled || undefined} data-invalid={invalid || undefined}
    onBlur={event => { if (!root.current?.contains(event.relatedTarget as Node | null)) close(); }}>
    {showLabel && <label className="input-label" id={id + '-label'} htmlFor={id}>{label}</label>}
    {searchable ? <label className="input-control select-trigger" htmlFor={id} data-open={expanded || undefined}>
      {leading}
      <span className="input-content">
        {!expanded && rendered}
        <input {...combobox} className="select-search" aria-autocomplete="list" value={expanded ? query : rendered ? '' : value}
          placeholder={expanded ? 'Buscar opção' : rendered ? '' : placeholder} onClick={openList}
          onChange={event => { setQuery(event.target.value); setActive(0); setOpen(true); }} />
      </span>{arrow}
    </label> : <button {...combobox} type="button" className="input-control select-trigger" onClick={() => expanded ? close() : openList()}>
      {leading}<span className="input-content"><span className="select-value" data-placeholder={!value || undefined}>{rendered || value || placeholder}</span></span>{arrow}
    </button>}
    <div className="select-list" id={id + '-list'} role="listbox" aria-label={!showLabel ? label : undefined} aria-labelledby={showLabel ? id + '-label' : undefined}
      data-open={expanded || undefined} aria-hidden={!expanded} inert={!expanded}>
      {matches.map((option, index) => <div key={option} role="option" id={id + '-option-' + index} aria-selected={option === value} className="select-option"
        data-active={expanded && activeIndex === index || undefined} onPointerMove={() => setActive(index)} onPointerDown={event => event.preventDefault()} onClick={() => choose(index)}><span>{option}</span></div>)}
      {!matches.length && <div className="select-empty" role="status">Nenhum resultado encontrado</div>}
    </div>
    {hint && <div className="input-hint" id={id + '-hint'}><span className="input-hint-icon" aria-hidden="true">{hintIcon ?? <img src={assetUrl('input-info.svg')} alt="" />}</span><p>{hint}</p></div>}
  </div>;
}
