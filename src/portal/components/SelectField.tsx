import { useEffect, useId, useRef, useState } from 'react';
import { assetUrl } from '../paths';
import '../styles/input.scss';
import '../styles/select.scss';

type Props = { label: string; value: string; options: readonly string[]; onChange: (value: string) => void };
/** Select de escolha única; mantém o mesmo contorno e foco do InputField. */
export function SelectField({label, value, options, onChange}: Props) {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const selectedIndex = Math.max(0, options.indexOf(value));
  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => { if (!root.current?.contains(event.target as Node)) setOpen(false); };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [open]);
  useEffect(() => { if (open) root.current?.querySelector('[data-active]')?.scrollIntoView({block: 'nearest'}); }, [active, open]);
  const choose = (index: number) => { onChange(options[index]); setOpen(false); trigger.current?.focus(); };
  return <div className="input-field select-field" ref={root}>
    <label className="input-label" id={`${id}-label`} htmlFor={id}>{label}</label>
    <button ref={trigger} id={id} type="button" className="input-control select-trigger" role="combobox" aria-labelledby={`${id}-label`} aria-controls={`${id}-list`} aria-expanded={open} aria-haspopup="listbox" aria-activedescendant={open ? `${id}-option-${active}` : undefined}
      onClick={() => {setActive(selectedIndex); setOpen(previous => !previous);}}
      onBlur={event => {if (!root.current?.contains(event.relatedTarget as Node | null)) setOpen(false);}}
      onKeyDown={event => {
        if (event.key === 'Tab') {setOpen(false); return;}
        if (event.key === 'Escape') {event.preventDefault(); setOpen(false); return;}
        if (['ArrowDown', 'ArrowUp'].includes(event.key)) {
          event.preventDefault();
          if (!open) {setActive(selectedIndex); setOpen(true);} else setActive(previous => (previous + (event.key === 'ArrowDown' ? 1 : -1) + options.length) % options.length);
        } else if (event.key === 'Home' || event.key === 'End') {
          event.preventDefault(); setActive(event.key === 'Home' ? 0 : options.length - 1); setOpen(true);
        } else if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault(); if (open) choose(active); else {setActive(selectedIndex); setOpen(true);}
        }
      }}>
      <span className="input-content"><span className="select-value">{value}</span></span>
      <span className="input-icon select-chevron" data-open={open || undefined} aria-hidden="true"><img src={assetUrl('select-chevron.svg')} alt="" /></span>
    </button>
    <div className="select-list" id={`${id}-list`} role="listbox" aria-labelledby={`${id}-label`} data-open={open || undefined} aria-hidden={!open} inert={!open}>
      {options.map((option, index) => <div key={option} role="option" id={`${id}-option-${index}`} aria-selected={option === value} className="select-option" data-active={open && active === index || undefined} onPointerMove={() => setActive(index)} onPointerDown={event => event.preventDefault()} onClick={() => choose(index)}><span>{option}</span></div>)}
    </div>
  </div>;
}
