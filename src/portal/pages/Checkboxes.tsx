import { useState, type ReactNode } from 'react';
import { DesignCheckbox, checkboxStates, type CheckboxState, type CheckboxType } from '../../design-system/components/DesignCheckbox';
import { ComponentCode } from '../components/ComponentCode';
import { DocumentationPage } from '../components/DocumentationPage';
import { InputField } from '../components/InputField';
import { PreviewFrame } from '../components/PreviewFrame';
import { SelectField } from '../components/SelectField';
import '../styles/inputs-page.scss';
import '../styles/checkbox-page.scss';

const sections = [
  {label: 'Visão geral', target: 'visao-geral'}, {label: 'Explore o componente', target: 'explorar'},
  {label: 'Variações', target: 'variacoes'}, {label: 'Estados', target: 'estados'},
  {label: 'Orientações de uso', target: 'orientacoes'}, {label: 'Acessibilidade', target: 'acessibilidade'},
];
const descriptions: Record<CheckboxState, string> = {
  Default: 'Opção disponível para seleção.', Hover: 'Ponteiro sobre a opção.',
  Pressed: 'Opção durante o acionamento.', Focus: 'Foco durante o uso do teclado.',
  Disabled: 'Opção indisponível para seleção.',
};
function Section({index, children}: {index: number; children: ReactNode}) {
  const {label, target} = sections[index];
  return <section className="section-panel" id={target} aria-labelledby={target + '-title'}>
    <header className="section-header"><h2 id={target + '-title'}>{label}</h2></header>
    <div className="section-content">{children}</div>
  </section>;
}
function CheckboxExplorer() {
  const [label, setLabel] = useState('Receber notificações');
  const [showLabel, setShowLabel] = useState(true);
  const [checked, setChecked] = useState(false);
  const [variant, setVariant] = useState<CheckboxType>('Checkbox');
  const [state, setState] = useState<CheckboxState>('Default');
  const props = [
    `label={${JSON.stringify(label || 'Opção')}}`,
    !showLabel && 'showLabel={false}',
    variant === 'Radio' && 'variant="Radio"',
    variant === 'Radio' && 'onClick={() => { if (checked) setChecked(false); }}',
    state === 'Disabled' && 'disabled',
    'checked={checked}',
    'onChange={(event) => setChecked(event.target.checked)}',
  ].filter(Boolean).join('\n      ');
  const example = `import { useState } from 'react';\nimport { Checkbox } from '@/components/ingcore/Checkbox';\n\nexport function Example() {\n  const [checked, setChecked] = useState(${checked});\n\n  return (\n    <Checkbox\n      ${props}\n    />\n  );\n}`;
  return <div className="input-explorer">
    <div className="input-settings">
      <SelectField label="Exibir texto" value={showLabel ? 'True' : 'False'} options={['True', 'False']} onChange={value => setShowLabel(value === 'True')} />
      <InputField label="Texto da opção" value={label} disabled={!showLabel} maxLength={120} onChange={event => setLabel(event.target.value)} />
      <SelectField label="Tipo" value={variant} options={['Checkbox', 'Radio']} onChange={value => setVariant(value as CheckboxType)} />
      <SelectField label="Selecionado" value={checked ? 'True' : 'False'} options={['True', 'False']} onChange={value => setChecked(value === 'True')} />
      <SelectField label="Estado" value={state} options={checkboxStates} onChange={value => setState(value as CheckboxState)} />
    </div>
    <PreviewFrame className="input-preview"><div className="checkbox-example">
      <DesignCheckbox label={label || 'Opção'} showLabel={showLabel} variant={variant} previewState={state}
        checked={checked} onChange={event => setChecked(event.target.checked)}
        onClick={() => { if (variant === 'Radio' && checked) setChecked(false); }} />
    </div></PreviewFrame>
    <ComponentCode component="Checkbox" command="npx ingcore@latest add checkbox" example={example} />
  </div>;
}
function Sample({variant = 'Checkbox', selected = false, state = 'Default', showLabel = true}: {
  variant?: CheckboxType; selected?: boolean; state?: CheckboxState; showLabel?: boolean;
}) {
  const [checked, setChecked] = useState(selected);
  return <PreviewFrame className="input-sample">
    <DesignCheckbox label="Receber notificações" variant={variant} showLabel={showLabel} previewState={state}
      checked={checked} onChange={event => setChecked(event.target.checked)}
        onClick={() => { if (variant === 'Radio' && checked) setChecked(false); }} />
  </PreviewFrame>;
}
export function Checkboxes() {
  return <DocumentationPage title="Checkbox" category="COMPONENTS" currentItem="Checkbox" className="inputs-page checkbox-page" sections={sections}
    description="Permite marcar opções e expressar escolhas na interface. Consulte as propriedades e os estados do componente do Design System.">
    <Section index={0}>
      <p>Use Checkbox para permitir escolhas independentes. A pessoa pode marcar ou desmarcar cada opção sem alterar as demais.</p>
      <div className="input-two-columns">
        <article className="input-card"><h3>Escolhas independentes</h3><p>Permita selecionar uma ou mais opções conforme a necessidade.</p></article>
        <article className="input-card"><h3>Texto claro</h3><p>Descreva o significado da opção antes de ela ser selecionada.</p></article>
      </div>
    </Section>
    <Section index={1}><p>Altere o texto, o tipo e o estado. Clique na prévia ou use Espaço com o foco no componente para experimentar a seleção.</p><CheckboxExplorer /></Section>
    <Section index={2}>
      <p>O componente do Figma oferece Checkbox e Radio, com seleção e exibição do texto configuráveis. Radio representa uma escolha única dentro de um grupo.</p>
      <div className="input-two-columns">
        <article className="input-card"><Sample /><h3>Checkbox</h3><p>Marca e desmarca uma opção independente.</p></article>
        <article className="input-card"><Sample selected /><h3>Selecionado</h3><p>Indica que a opção está marcada.</p></article>
        <article className="input-card"><Sample variant="Radio" /><h3>Radio</h3><p>Representa uma alternativa de escolha única.</p></article>
        <article className="input-card"><Sample showLabel={false} /><h3>Texto oculto</h3><p>Preserva o nome acessível quando o texto está oculto.</p></article>
      </div>
    </Section>
    <Section index={3}>
      <p>Compare os estados com a opção desmarcada e marcada. O foco aparece durante a navegação por teclado.</p>
      <div className="input-states">{checkboxStates.map(state => <article className="input-card" key={state}>
        <PreviewFrame className="input-sample"><div className="checkbox-state-samples">
          <DesignCheckbox label="Opção desmarcada" previewState={state} defaultChecked={false} />
          <DesignCheckbox label="Opção marcada" previewState={state} defaultChecked />
        </div></PreviewFrame>
        <h3>{state}</h3><p>{descriptions[state]}</p>
      </article>)}</div>
    </Section>
    <Section index={4}><div className="input-two-columns">
      <article className="input-card"><h3>Explique a opção</h3><p>Use textos diretos que permitam entender o efeito de marcar a opção.</p></article>
      <article className="input-card"><h3>Respeite o tipo de escolha</h3><p>Agrupe alternativas exclusivas com Radio e mantenha Checkbox para seleções independentes.</p></article>
    </div></Section>
    <Section index={5}><div className="input-two-columns">
      <article className="input-card"><h3>Nome acessível</h3><p>Associe o texto ao controle. Quando o texto estiver oculto, forneça um nome que descreva a opção.</p></article>
      <article className="input-card"><h3>Navegação por teclado</h3><p>Use Tab para alcançar o controle e Espaço para selecioná-lo. Em grupos Radio, compartilhe o mesmo nome e permita a navegação por setas.</p></article>
    </div></Section>
  </DocumentationPage>;
}
