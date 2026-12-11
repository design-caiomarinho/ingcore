import { useState, type ReactNode } from 'react';
import { DesignSwitch, switchSizes, switchStates, type SwitchSize, type SwitchState } from '../../design-system/components/DesignSwitch';
import { ComponentCode } from '../components/ComponentCode';
import { DocumentationPage } from '../components/DocumentationPage';
import { PreviewFrame } from '../components/PreviewFrame';
import { SelectField } from '../components/SelectField';
import '../styles/inputs-page.scss';
import '../styles/switch-page.scss';

const sections = [
  {label: 'Visão geral', target: 'visao-geral'}, {label: 'Explore o componente', target: 'explorar'},
  {label: 'Variações', target: 'variacoes'}, {label: 'Estados', target: 'estados'},
  {label: 'Orientações de uso', target: 'orientacoes'}, {label: 'Acessibilidade', target: 'acessibilidade'},
];
const descriptions: Record<SwitchState, string> = {
  Default: 'Configuração disponível.', Hover: 'Ponteiro sobre o controle.',
  Pressed: 'Controle durante o clique.', Focus: 'Foco durante o uso do teclado.', Disabled: 'Configuração indisponível.',
};
const dimensions: Record<SwitchSize, string> = {Small: '32 × 20 px', Medium: '40 × 24 px', Large: '48 × 28 px'};
function Section({index, children}: {index: number; children: ReactNode}) {
  const {label, target} = sections[index];
  return <section className="section-panel" id={target} aria-labelledby={target + '-title'}>
    <header className="section-header"><h2 id={target + '-title'}>{label}</h2></header>
    <div className="section-content">{children}</div>
  </section>;
}
function SwitchExplorer() {
  const [checked, setChecked] = useState(false);
  const [size, setSize] = useState<SwitchSize>('Small');
  const [state, setState] = useState<SwitchState>('Default');
  const props = ['aria-label="Receber notificações"', 'size="' + size + '"', state === 'Disabled' && 'disabled',
    'checked={checked}', 'onCheckedChange={setChecked}'].filter(Boolean).join('\n      ');
  const example = "import { useState } from 'react';\nimport { Switch } from '@/components/ingcore/Switch';\n\nexport function Example() {\n  const [checked, setChecked] = useState(" + checked + ");\n\n  return (\n    <Switch\n      " + props + "\n    />\n  );\n}";
  return <div className="input-explorer">
    <div className="input-settings">
      <SelectField label="Tamanho" value={size} options={switchSizes} onChange={value => setSize(value as SwitchSize)} />
      <SelectField label="Ativado" value={checked ? 'True' : 'False'} options={['True', 'False']} onChange={value => setChecked(value === 'True')} />
      <SelectField label="Estado" value={state} options={switchStates} onChange={value => setState(value as SwitchState)} />
    </div>
    <PreviewFrame className="input-preview"><div className="switch-example">
      <DesignSwitch aria-label="Receber notificações" size={size} previewState={state} checked={checked} onCheckedChange={setChecked} />
    </div></PreviewFrame>
    <ComponentCode component="Switch" command="npx ingcore@latest add switch" example={example} />
  </div>;
}
function Sample({size = 'Small', state = 'Default'}: {size?: SwitchSize; state?: SwitchState}) {
  return <PreviewFrame className="input-sample"><div className="switch-samples">
    <DesignSwitch aria-label="Configuração desligada" size={size} previewState={state} />
    <DesignSwitch aria-label="Configuração ligada" size={size} previewState={state} defaultChecked />
  </div></PreviewFrame>;
}
export function Switches() {
  return <DocumentationPage title="Switch" category="COMPONENTS" currentItem="Switch" className="inputs-page switch-page" sections={sections}
    description="Permite ativar ou desativar uma configuração. Consulte os tamanhos, as propriedades e os estados do componente do Design System.">
    <Section index={0}>
      <p>Use Switch para alternar uma configuração entre ligado e desligado. A alteração deve ter efeito imediato, sem depender de um botão de confirmação.</p>
      <div className="input-two-columns">
        <article className="input-card"><h3>Alternar uma configuração</h3><p>Apresente uma opção que pode ser ligada ou desligada.</p></article>
        <article className="input-card"><h3>Comunicar o estado atual</h3><p>Mostre a configuração atual pela posição do controle.</p></article>
      </div>
    </Section>
    <Section index={1}><p>Altere o tamanho, a seleção e o estado. Clique na prévia ou use Espaço com o foco no controle para ligar e desligar.</p><SwitchExplorer /></Section>
    <Section index={2}>
      <p>O componente possui três tamanhos no Design System. Compare cada um nas versões desligada e ligada.</p>
      <div className="switch-variations">{switchSizes.map(size => <article className="input-card" key={size}>
        <Sample size={size} /><h3>{size}</h3><p>{dimensions[size]}</p>
      </article>)}</div>
    </Section>
    <Section index={3}>
      <p>Compare os estados nas versões desligada e ligada. O foco acompanha a navegação por teclado e o estado Disabled impede alterações.</p>
      <div className="input-states">{switchStates.map(state => <article className="input-card" key={state}>
        <Sample state={state} /><h3>{state}</h3><p>{descriptions[state]}</p>
      </article>)}</div>
    </Section>
    <Section index={4}><div className="input-two-columns">
      <article className="input-card"><h3>Nomeie a configuração</h3><p>Use um texto estável que explique o que será ativado ou desativado.</p></article>
      <article className="input-card"><h3>Aplique a mudança imediatamente</h3><p>Use Checkbox quando a escolha depender de uma confirmação posterior.</p></article>
    </div></Section>
    <Section index={5}><div className="input-two-columns">
      <article className="input-card"><h3>Nome e estado acessíveis</h3><p>Forneça um nome acessível e comunique se a configuração está ligada ou desligada.</p></article>
      <article className="input-card"><h3>Navegação por teclado</h3><p>Use Tab para alcançar o controle e Espaço para alternar seu estado.</p></article>
    </div></Section>
  </DocumentationPage>;
}
