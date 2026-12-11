import { useState, type ReactNode } from 'react';
import { DesignTab, DesignTabs, tabsStates, type TabsState, type TabsVariant, type TabsComposition } from '../../design-system/components/DesignTabs';
import { ComponentCode } from '../components/ComponentCode';
import { DocumentationPage } from '../components/DocumentationPage';
import { SelectField } from '../components/SelectField';
import { PreviewFrame } from '../components/PreviewFrame';
import '../styles/inputs-page.scss';
import '../styles/tabs-page.scss';

const sections = [
  {label: 'Visão geral', target: 'visao-geral'}, {label: 'Explore o componente', target: 'explorar'},
  {label: 'Variações', target: 'variacoes'}, {label: 'Estados', target: 'estados'},
  {label: 'Orientações de uso', target: 'orientacoes'}, {label: 'Acessibilidade', target: 'acessibilidade'},
];
const compositions: TabsComposition[] = ['Texto', 'Ícone e texto', 'Somente ícone'];
const descriptions: Record<TabsState, string> = {
  Default: 'Aba disponível para seleção.', Hover: 'Ponteiro sobre a aba.', Pressed: 'Aba durante o clique.',
  Focus: 'Foco durante o uso do teclado.', Disabled: 'Aba indisponível para seleção.',
};
function Section({index, children}: {index: number; children: ReactNode}) {
  const {label, target} = sections[index];
  return <section className="section-panel" id={target} aria-labelledby={target + '-title'}>
    <header className="section-header"><h2 id={target + '-title'}>{label}</h2></header>
    <div className="section-content">{children}</div>
  </section>;
}
function TabsExplorer() {
  const [variant, setVariant] = useState<TabsVariant>('Container');
  const [composition, setComposition] = useState<TabsComposition>('Texto');
  const [count, setCount] = useState(5);
  const [value, setValue] = useState('1');
  const [disabledTab, setDisabledTab] = useState('Nenhuma');
  const [state, setState] = useState<TabsState>('Default');
  const values = Array.from({length: count}, (_, index) => String(index + 1));
  const active = values.find(item => item === value && item !== disabledTab) ?? values.find(item => item !== disabledTab)!;
  const items = values.map(item => ({value: item, label: 'Aba ' + item,
    disabled: item === disabledTab}));
  const exampleItems = items.map(item => ({value: item.value, label: item.label,
    ...(item.disabled ? {disabled: true} : {})}));
  const example = [
    "import { useState } from 'react';", "import { Tabs } from '@/components/ingcore/Tabs';", '',
    'const items = ' + JSON.stringify(exampleItems, null, 2) + ';', '',
    'export function Example() {', "  const [value, setValue] = useState('" + active + "');", '',
    '  return (', '    <Tabs', '      aria-label="Seções do conteúdo"',
    '      variant="' + variant + '"', '      composition="' + composition + '"',
    '      items={items}', '      value={value}', '      onValueChange={setValue}',
    ...(state === 'Disabled' ? ['      disabled'] : []), '    />', '  );', '}',
  ].join('\n');
  return <div className="input-explorer">
    <div className="input-settings">
      <SelectField label="Tipo" value={variant} options={['Container', 'Plain']} onChange={item => setVariant(item as TabsVariant)} />
      <SelectField label="Composição" value={composition} options={compositions} onChange={item => setComposition(item as TabsComposition)} />
      <SelectField label="Quantidade de abas" value={String(count)} options={['2', '3', '4', '5']} onChange={item => {setCount(Number(item)); if (Number(disabledTab) > Number(item)) setDisabledTab('Nenhuma');}} />
      <SelectField label="Aba desativada" value={disabledTab} options={['Nenhuma', ...values]} onChange={setDisabledTab} />
      <SelectField label="Estado" value={state} options={tabsStates} onChange={item => setState(item as TabsState)} />
    </div>
    <PreviewFrame className="input-preview"><div className="tabs-example">
      <DesignTabs aria-label="Prévia de Tabs" items={items} value={active} onValueChange={setValue}
        variant={variant} composition={composition} previewState={state} />
    </div></PreviewFrame>
    <ComponentCode component="Tabs" command="npx ingcore@latest add tabs" example={example} />
  </div>;
}
function GroupSample({variant = 'Container', composition = 'Texto'}: {variant?: TabsVariant; composition?: TabsComposition}) {
  const [value, setValue] = useState('1');
  const items = ['1', '2', '3'].map(value => ({value, label: 'Aba ' + value}));
  return <PreviewFrame className="input-sample"><DesignTabs aria-label={'Exemplo ' + variant + ' ' + composition}
    items={items} value={value} onValueChange={setValue} variant={variant} composition={composition} /></PreviewFrame>;
}
function StateSample({state = 'Default', initiallySelected = false}: {state?: TabsState; initiallySelected?: boolean}) {
  const [selected, setSelected] = useState(initiallySelected);
  return <PreviewFrame className="input-sample"><div role="tablist" aria-label={'Estado ' + state}>
    <DesignTab selected={selected} composition="Ícone e texto" previewState={state} onClick={() => setSelected(true)}>Label</DesignTab>
  </div></PreviewFrame>;
}
export function Tabs() {
  return <DocumentationPage title="Tabs" category="COMPONENTS" currentItem="Tabs" className="inputs-page tabs-page" sections={sections}
    description="Organize conteúdos relacionados em abas. Consulte as composições, os estados e a navegação do componente do Design System.">
    <Section index={0}>
      <p>Use Tabs para alternar entre conteúdos relacionados no mesmo contexto. Uma aba fica selecionada por vez e apresenta seu painel correspondente.</p>
      <div className="input-two-columns">
        <article className="input-card"><h3>Agrupar conteúdos relacionados</h3><p>Reúna conteúdos que pertencem ao mesmo contexto.</p></article>
        <article className="input-card"><h3>Indicar a seleção atual</h3><p>Destaque a aba que apresenta o conteúdo em exibição.</p></article>
      </div>
    </Section>
    <Section index={1}><p>Altere o tipo, a composição e o estado. Selecione uma aba na prévia para acompanhar a seleção e o movimento do indicador.</p><TabsExplorer /></Section>
    <Section index={2}>
      <p>Container é o tipo padrão; Plain apresenta as abas sem contorno externo. As células podem apresentar texto, ícone e texto ou somente ícone.</p>
      <div className="input-two-columns">
        <article className="input-card"><GroupSample /><h3>Container</h3><p>Reúne as abas dentro de um contorno.</p></article>
        <article className="input-card"><GroupSample variant="Plain" /><h3>Plain</h3><p>Apresenta as abas sem contorno externo.</p></article>
        <article className="input-card"><GroupSample composition="Ícone e texto" /><h3>Ícone e texto</h3><p>Acrescenta um símbolo ao texto da aba.</p></article>
        <article className="input-card"><GroupSample composition="Somente ícone" /><h3>Somente ícone</h3><p>Preserva o nome acessível sem texto visível.</p></article>
      </div>
    </Section>
    <Section index={3}>
      <p>Os estados comunicam seleção, disponibilidade e retorno de interação. O foco acompanha a navegação por teclado.</p>
      <div className="input-states">
        {tabsStates.filter(state => state !== 'Disabled').map(state => <article className="input-card" key={state}>
          <StateSample state={state} /><h3>{state}</h3><p>{descriptions[state]}</p>
        </article>)}
        <article className="input-card"><StateSample initiallySelected /><h3>Selected</h3><p>Conteúdo da aba em exibição.</p></article>
        <article className="input-card"><StateSample state="Disabled" /><h3>Disabled</h3><p>{descriptions.Disabled}</p></article>
      </div>
    </Section>
    <Section index={4}><div className="input-two-columns">
      <article className="input-card"><h3>Use rótulos claros</h3><p>Nomeie cada aba pelo conteúdo que ela apresenta.</p></article>
      <article className="input-card"><h3>Mantenha o mesmo contexto</h3><p>Use links para navegar entre páginas diferentes.</p></article>
    </div></Section>
    <Section index={5}><div className="input-two-columns">
      <article className="input-card"><h3>Navegação por teclado</h3><p>Use as setas para alternar abas e Home ou End para ir à primeira ou à última disponível.</p></article>
      <article className="input-card"><h3>Nome e conteúdo associados</h3><p>Associe cada aba ao seu painel e forneça um nome acessível quando houver somente ícone.</p></article>
    </div></Section>
  </DocumentationPage>;
}
