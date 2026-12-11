import { useState, type ReactNode } from 'react';
import { DesignSelect, selectCompositions, selectStates, type SelectComposition, type SelectState } from '../../design-system/components/DesignSelect';
import { ComponentCode } from '../components/ComponentCode';
import { DocumentationPage } from '../components/DocumentationPage';
import { InputField } from '../components/InputField';
import { PreviewFrame } from '../components/PreviewFrame';
import { SelectField } from '../components/SelectField';
import '../styles/inputs-page.scss';
import '../styles/select-page.scss';

const sections = [
  {label: 'Visão geral', target: 'visao-geral'}, {label: 'Explore o componente', target: 'explorar'},
  {label: 'Variações', target: 'variacoes'}, {label: 'Estados', target: 'estados'},
  {label: 'Orientações de uso', target: 'orientacoes'}, {label: 'Acessibilidade', target: 'acessibilidade'},
];
const descriptions: Record<SelectComposition, string> = {
  Default: 'Apresenta o placeholder antes da escolha.',
  Text: 'Mostra a opção escolhida em texto.',
  'Channel Tag': 'Identifica o canal com uma tag e um ícone.',
  'User Tag': 'Identifica a pessoa com nome e inicial.',
  'Default Tag': 'Destaca a opção escolhida em uma tag.',
};
const stateDescriptions: Record<SelectState, string> = {
  Default: 'Campo disponível para seleção.', Hover: 'Ponteiro sobre o campo.',
  Focus: 'Foco durante a navegação por teclado.', Critical: 'Seleção que precisa de correção.',
  Disabled: 'Campo indisponível para seleção.',
};
const optionSets: Record<SelectComposition, string[]> = {
  Default: ['Suporte', 'Financeiro', 'Comercial'],
  Text: ['Suporte', 'Financeiro', 'Comercial'],
  'Channel Tag': ['Telefone', 'WhatsApp', 'E-mail'],
  'User Tag': ['Ana Costa', 'Bruno Lima', 'Camila Rocha'],
  'Default Tag': ['Novo', 'Em andamento', 'Concluído'],
};

function Section({index, children}: {index: number; children: ReactNode}) {
  const {label, target} = sections[index];
  return <section className="section-panel" id={target} aria-labelledby={target + '-title'}>
    <header className="section-header"><h2 id={target + '-title'}>{label}</h2></header>
    <div className="section-content">{children}</div>
  </section>;
}

function Toggle({label, enabled, onChange}: {label: string; enabled: boolean; onChange: (enabled: boolean) => void}) {
  return <SelectField label={label} value={enabled ? 'True' : 'False'} options={['True', 'False']} onChange={value => onChange(value === 'True')} />;
}

function SelectExplorer() {
  const [composition, setComposition] = useState<SelectComposition>('Default');
  const [state, setState] = useState<SelectState>('Default');
  const [label, setLabel] = useState('Categoria');
  const [placeholder, setPlaceholder] = useState('Selecione uma opção');
  const [hint, setHint] = useState('Escolha uma opção da lista.');
  const [showLabel, setShowLabel] = useState(true);
  const [showHint, setShowHint] = useState(false);
  const [leftIcon, setLeftIcon] = useState(true);
  const [searchable, setSearchable] = useState(false);
  const [value, setValue] = useState('');
  const options = optionSets[composition];
  const effectiveComposition = composition === 'Default' && value ? 'Text' : composition;
  const changeComposition = (next: SelectComposition) => {
    setComposition(next);
    setValue(next === 'Default' ? '' : optionSets[next][0]);
  };
  const props = [
    `label={${JSON.stringify(label || 'Categoria')}}`,
    !showLabel && 'showLabel={false}',
    `placeholder={${JSON.stringify(placeholder)}}`,
    showHint && hint && `hint={${JSON.stringify(hint)}}`,
    !leftIcon && 'leftIcon={false}',
    searchable && 'searchable',
    effectiveComposition !== 'Default' && `composition="${effectiveComposition}"`,
    state === 'Critical' && 'invalid',
    state === 'Disabled' && 'disabled',
    `options={${JSON.stringify(options)}}`,
    'value={value}',
    'onChange={setValue}',
  ].filter(Boolean).join('\n      ');
  const example = `import { useState } from 'react';\nimport { Select } from '@/components/ingcore/Select';\n\nexport function Example() {\n  const [value, setValue] = useState(${JSON.stringify(value)});\n\n  return (\n    <Select\n      ${props}\n    />\n  );\n}`;

  return <div className="input-explorer">
    <InputField label="Placeholder" value={placeholder} maxLength={80} onChange={event => setPlaceholder(event.target.value)} />
    <div className="input-settings">
      <Toggle label="Exibir label" enabled={showLabel} onChange={setShowLabel} />
      <InputField label="Label do campo" value={label} disabled={!showLabel} maxLength={60} onChange={event => setLabel(event.target.value)} />
      <SelectField label="Composição" value={composition} options={selectCompositions} onChange={next => changeComposition(next as SelectComposition)} />
      <Toggle label="Exibir texto de apoio" enabled={showHint} onChange={setShowHint} />
      <InputField label="Texto de apoio" value={hint} disabled={!showHint} maxLength={120} onChange={event => setHint(event.target.value)} />
      <SelectField label="Estado" value={state} options={selectStates} onChange={next => setState(next as SelectState)} />
      <Toggle label="Ícone à esquerda" enabled={leftIcon} onChange={setLeftIcon} />
      <Toggle label="Busca (Combo Box)" enabled={searchable} onChange={setSearchable} />
    </div>
    <PreviewFrame className="input-preview"><div className="input-example">
      <DesignSelect label={label || 'Categoria'} showLabel={showLabel} hint={showHint ? hint : undefined}
        placeholder={placeholder} leftIcon={leftIcon} searchable={searchable} composition={effectiveComposition}
        previewState={state} options={options} value={value} onChange={setValue} />
    </div></PreviewFrame>
    <ComponentCode component="Select" command="npx ingcore@latest add select" example={example} />
  </div>;
}

function Sample({composition = 'Default', state = 'Default'}: {composition?: SelectComposition; state?: SelectState}) {
  const options = optionSets[composition];
  const [value, setValue] = useState(composition === 'Default' ? '' : options[0]);
  return <PreviewFrame className="input-sample">
    <DesignSelect label="Opção" placeholder="Selecione" value={value} options={options} onChange={setValue}
      composition={composition} previewState={state} />
  </PreviewFrame>;
}

export function Selects() {
  return <DocumentationPage title="Select" category="COMPONENTS" currentItem="Select" className="inputs-page selects-page" sections={sections}
    description="Permite escolher uma opção em uma lista. Conheça as composições e os estados do Dropdown do Design System.">
    <Section index={0}>
      <p>Use Select quando as opções já são conhecidas e o usuário precisa escolher uma delas. O campo mostra a escolha atual e abre a lista para consulta ou alteração.</p>
      <div className="input-two-columns">
        <article className="input-card"><h3>Identifique a escolha</h3><p>Use um rótulo que indique qual decisão deve ser tomada.</p></article>
        <article className="input-card"><h3>Mostre a seleção</h3><p>Apresente a opção escolhida como texto ou tag, conforme o contexto.</p></article>
      </div>
    </Section>
    <Section index={1}><p>Configure o Dropdown e teste a seleção na prévia. Ative Combo Box para filtrar as opções pelo texto digitado.</p><SelectExplorer /></Section>
    <Section index={2}>
      <p>Compare o campo vazio e as formas de apresentar uma opção selecionada.</p>
      <div className="input-states">{selectCompositions.map(composition => <article className="input-card" key={composition}>
        <Sample composition={composition} /><h3>{composition}</h3><p>{descriptions[composition]}</p>
      </article>)}</div>
    </Section>
    <Section index={3}>
      <p>Os estados indicam quando o campo está disponível, recebe foco ou precisa de correção.</p>
      <div className="input-states">{selectStates.map(state => <article className="input-card" key={state}>
        <Sample state={state} /><h3>{state}</h3><p>{stateDescriptions[state]}</p>
      </article>)}</div>
    </Section>
    <Section index={4}><div className="input-two-columns">
      <article className="input-card"><h3>Escreva opções distintas</h3><p>Use nomes curtos que permitam reconhecer e comparar as alternativas.</p></article>
      <article className="input-card"><h3>Facilite listas longas</h3><p>Ofereça busca quando localizar a opção exigir percorrer muitos itens.</p></article>
    </div></Section>
    <Section index={5}><div className="input-two-columns">
      <article className="input-card"><h3>Navegação por teclado</h3><p>Use Tab para focar, as setas para percorrer as opções, Enter para selecionar e Escape para fechar.</p></article>
      <article className="input-card"><h3>Nome e mensagens acessíveis</h3><p>Associe o rótulo e o texto de apoio ao campo. Ao indicar um erro, explique como corrigir a seleção.</p></article>
    </div></Section>
  </DocumentationPage>;
}
