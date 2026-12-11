import { useState, type ReactNode } from 'react';
import { DesignBadge, badgeChannels, badgeStatuses, badgeSizes, badgeChannelStates, badgeStatusStates, type BadgeCategory, type BadgeVariant, type BadgeSize, type BadgeState } from '../../design-system/components/DesignBadge';
import { ComponentCode } from '../components/ComponentCode';
import { DocumentationPage } from '../components/DocumentationPage';
import { SelectField } from '../components/SelectField';
import { PreviewFrame } from '../components/PreviewFrame';
import { TablePagination } from '../components/TablePagination';
import '../styles/inputs-page.scss';
import '../styles/badge-page.scss';

const sections = [
  {label: 'Visão geral', target: 'visao-geral'}, {label: 'Explore o componente', target: 'explorar'},
  {label: 'Variações', target: 'variacoes'}, {label: 'Estados', target: 'estados'},
  {label: 'Orientações de uso', target: 'orientacoes'}, {label: 'Acessibilidade', target: 'acessibilidade'},
];
const descriptions: Record<BadgeState, string> = {
  Default: 'Apresentação inicial do símbolo.', Enabled: 'Canal apresentado em destaque.',
  Focus: 'Foco durante o uso do teclado.', Disabled: 'Componente indisponível.',
};
function Section({index, children}: {index: number; children: ReactNode}) {
  const {label, target} = sections[index];
  return <section className="section-panel" id={target} aria-labelledby={target + '-title'}>
    <header className="section-header"><h2 id={target + '-title'}>{label}</h2></header>
    <div className="section-content">{children}</div>
  </section>;
}
function BadgeExplorer() {
  const [category, setCategory] = useState<BadgeCategory>('Channel');
  const [variant, setVariant] = useState<BadgeVariant>('Telefone');
  const [size, setSize] = useState<BadgeSize>('Medium');
  const [state, setState] = useState<BadgeState>('Default');
  const example = ["import { Badge } from '@/components/ingcore/Badge';", '', '<Badge',
    '  category="' + category + '"', '  variant="' + variant + '"', '  size="' + size + '"',
    ...(state === 'Enabled' ? ['  previewState="Enabled"'] : []), ...(state === 'Disabled' ? ['  disabled'] : []), '/>'].join('\n');
  return <div className="input-explorer">
    <div className="input-settings">
      <SelectField label="Categoria" value={category === 'Channel' ? 'Canais' : 'Status'} options={['Canais', 'Status']} onChange={value => {
        setCategory(value === 'Canais' ? 'Channel' : 'Status'); setVariant(value === 'Canais' ? 'Telefone' : 'Scaled'); setState('Default');
      }} />
      <SelectField label={category === 'Channel' ? 'Canal' : 'Status'} value={variant} options={category === 'Channel' ? badgeChannels : badgeStatuses} onChange={value => setVariant(value as BadgeVariant)} />
      <SelectField label="Tamanho" value={size} options={badgeSizes} onChange={value => setSize(value as BadgeSize)} />
      <SelectField label="Estado" value={state} options={category === 'Channel' ? badgeChannelStates : badgeStatusStates} onChange={value => setState(value as BadgeState)} />
    </div>
    <PreviewFrame className="input-preview"><DesignBadge category={category} variant={variant} size={size} previewState={state}
      onClick={category === 'Channel' ? () => setState(value => value === 'Enabled' || value === 'Focus' ? 'Default' : 'Enabled') : undefined} /></PreviewFrame>
    <ComponentCode component="Badge" command="npx ingcore@latest add badge" example={example} />
  </div>;
}
function Sample({category = 'Channel', variant = 'Telefone', state = 'Default', mediumOnly = false}: {category?: BadgeCategory; variant?: BadgeVariant; state?: BadgeState; mediumOnly?: boolean}) {
  const [current, setCurrent] = useState<BadgeState>(state);
  return <PreviewFrame className="input-sample"><div className="badge-samples">{(mediumOnly ? ['Medium'] as const : badgeSizes).map(size => <DesignBadge key={size}
    category={category} variant={variant} size={size} previewState={current}
    onClick={category === 'Channel' ? () => setCurrent(value => value === 'Enabled' || value === 'Focus' ? 'Default' : 'Enabled') : undefined} />)}</div></PreviewFrame>;
}
export function Badges() {
  const [channelPage, setChannelPage] = useState(1);
  const channelPageSize = 6;
  return <DocumentationPage title="Badge" category="COMPONENTS" currentItem="Badge" className="inputs-page badge-page" sections={sections}
    description="Identifique canais e status com os símbolos do IngCore. Consulte as variantes, os tamanhos e as propriedades do componente do Design System.">
    <Section index={0}>
      <p>O Badge do Design System representa canais de comunicação e status. O símbolo e a cor ajudam a reconhecer o contexto sem ocupar uma área extensa da interface.</p>
      <div className="input-two-columns">
        <article className="input-card"><h3>Identificar um canal</h3><p>Indique a origem ou o meio de comunicação.</p></article>
        <article className="input-card"><h3>Comunicar um status</h3><p>Indique a situação atual de um atendimento.</p></article>
      </div>
    </Section>
    <Section index={1}><p>Altere a categoria, a variante, o tamanho e o estado. Na categoria Canais, clique na prévia para alternar entre Default e Enabled.</p><BadgeExplorer /></Section>
    <Section index={2}>
      <div className="input-text"><h3>Canais</h3><p>Compare os canais nas versões Small, de 16 × 16 px, e Medium, de 32 × 32 px.</p></div>
      <div className="badge-grid">{badgeChannels.slice((channelPage - 1) * channelPageSize, channelPage * channelPageSize).map(variant => <article className="input-card" key={variant}>
        <Sample variant={variant} state="Enabled" /><h3>{variant}</h3><p>Canal de comunicação.</p>
      </article>)}</div>
      <TablePagination total={badgeChannels.length} page={channelPage} pageSize={channelPageSize} onPageChange={setChannelPage} label="Páginas de canais" summaryLabel="Canais por página:" />
      <div className="input-text"><h3>Status</h3><p>Os cinco símbolos de status mantêm as referências de cor e as proporções definidas no Design System.</p></div>
      <div className="badge-grid">{badgeStatuses.map(variant => <article className="input-card" key={variant}>
        <Sample category="Status" variant={variant} /><h3>{variant}</h3><p>Status do atendimento.</p>
      </article>)}</div>
    </Section>
    <Section index={3}>
      <p>Os canais possuem os estados Default, Enabled, Focus e Disabled. Em Status, as variantes já exibem sua cor em Default e possuem Focus e Disabled.</p>
      <div className="input-states">{badgeChannelStates.map(state => <article className="input-card" key={state}>
        <Sample state={state} mediumOnly /><h3>{state}</h3><p>{descriptions[state]}</p>
      </article>)}</div>
    </Section>
    <Section index={4}><div className="input-two-columns">
      <article className="input-card"><h3>Preserve o significado</h3><p>Use o símbolo do canal ou do status correspondente ao contexto.</p></article>
      <article className="input-card"><h3>Mantenha a referência visual</h3><p>Use as cores e as proporções documentadas para cada variante.</p></article>
    </div></Section>
    <Section index={5}><div className="input-two-columns">
      <article className="input-card"><h3>Nome acessível</h3><p>Identifique o canal ou o status com um nome que descreva seu significado.</p></article>
      <article className="input-card"><h3>Foco e disponibilidade</h3><p>Preserve o foco por teclado e impeça a interação no estado Disabled.</p></article>
    </div></Section>
  </DocumentationPage>;
}
