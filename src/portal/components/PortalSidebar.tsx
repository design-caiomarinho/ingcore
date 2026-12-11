import { useScrollFade } from '../hooks/useScrollFade';
import { pageUrl } from '../paths';
import { BrandLogo } from './BrandLogo';
import { NavButton, NavLink } from './NavButton';

const groups = [
  { title: 'Introdução', items: [{ label: 'Primeiros passos', current: true }] },
  { title: 'Fundamentos', items: [{ label: 'Cores' }, { label: 'Tipografia' }, { label: 'Espaçamentos' }, { label: 'Ícones' }, { label: 'Arredondamento' }, { label: 'Bordas' }, { label: 'Elevação e sombras' }, { label: 'Transparência' }] },
  { title: 'COMPONENTS', items: [{ label: 'Badge' }, { label: 'Button' }, { label: 'Checkbox' }, { label: 'Input' }, { label: 'Select' }, { label: 'Switch' }, { label: 'Tabs' }] },
  { title: 'Padrões', items: [{ label: 'Formulários' }] },
  { title: 'Recursos', items: [{ label: 'Biblioteca Figma' }] },
];
const routes: Record<string, string> = { 'Primeiros passos': '/home', Cores: '/cores', Tipografia: '/tipografia', Espaçamentos: '/espacamento', Ícones: '/icones', Arredondamento: '/arredondamento', Bordas: '/bordas', 'Elevação e sombras': '/elevacao', Transparência: '/transparencia', Button: '/button', Input: '/input', Select: '/select', Checkbox: '/checkbox', Switch: '/switch', Tabs: '/tabs', Badge: '/badge' };

export function PortalNavigation({ currentItem = 'Primeiros passos' }: { currentItem?: string }) {
  return <nav aria-label="Navegação principal">{groups.map(group => <div className="nav-group" key={group.title}>
      <h2>{group.title}</h2><ul>{group.items.map(item => <li key={item.label}>
        {item.label === 'Biblioteca Figma'
          ? <NavLink href="https://www.figma.com/design/rDna8D13lVQpYDLx4Yjbzf/IngCore---Design-System" target="_blank" rel="noopener noreferrer">{item.label}</NavLink>
          : routes[item.label]
          ? <NavLink href={pageUrl(routes[item.label])} selected={item.label === currentItem}>{item.label}</NavLink>
          : <NavButton disabled title="Em breve" aria-label={`${item.label} — em breve`}>{item.label}</NavButton>}
      </li>)}</ul>
    </div>)}</nav>;
}

export function PortalSidebar({ currentItem }: { currentItem?: string }) {
  const fade = useScrollFade();
  return <aside className="sidebar">
    <div className="sidebar-scroll" ref={fade.scrollRef} onScroll={fade.onScroll}
      style={fade.style}>
      <div className="sidebar-content" ref={fade.contentRef}>
        <BrandLogo />
        <PortalNavigation currentItem={currentItem} />
      </div>
    </div>
  </aside>;
}
