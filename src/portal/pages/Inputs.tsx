import { useState, type CSSProperties, type ReactNode } from 'react';
import { DocumentationPage } from '../components/DocumentationPage';
import { PreviewFrame } from '../components/PreviewFrame';
import { InputField } from '../components/InputField';
import { SelectField } from '../components/SelectField';
import { ComponentCode } from '../components/ComponentCode';
import { CodeTag } from '../components/CodeTag';
import { DesignInput } from '../../design-system/components/DesignInput';
import { radiusSemantic } from '../../design-system/tokens/radius';
import '../styles/inputs-page.scss';

const sections = [
  {label: 'Visão geral', target: 'visao-geral'}, {label: 'Explore o componente', target: 'explorar'},
  {label: 'Variações', target: 'variacoes'}, {label: 'Estados', target: 'estados'},
  {label: 'Orientações de uso', target: 'orientacoes'}, {label: 'Acessibilidade', target: 'acessibilidade'},
];
const states = [
  {name: 'Default', description: 'Campo disponível para edição.'},
  {name: 'Hover', description: 'Ponteiro sobre o campo.'},
  {name: 'Pressed', description: 'Campo acionado pelo usuário.'},
  {name: 'Typing', description: 'Campo durante o preenchimento.'},
  {name: 'Focus', description: 'Foco durante o uso do teclado.'},
  {name: 'Critical', description: 'Valor que precisa de correção.'},
  {name: 'Disabled', description: 'Campo indisponível para edição.'},
] as const;
type InputState = typeof states[number]['name'];
const compositions = ['Sem ícone', 'Ícone à esquerda', 'Ícone à direita', 'Ícones nos dois lados'];
function Section({id, title, children}: {id: string; title: string; children: ReactNode}) {
  return <section className="section-panel" id={id} aria-labelledby={`${id}-title`}><header className="section-header"><h2 id={`${id}-title`}>{title}</h2></header><div className="section-content">{children}</div></section>;
}

function InputExplorer() {
  const [label, setLabel] = useState('Nome');
  const [placeholder, setPlaceholder] = useState('Digite seu nome');
  const [hint, setHint] = useState('Informe como você prefere ser chamado.');
  const [value, setValue] = useState('');
  const [showLabel, setShowLabel] = useState(true);
  const [showHint, setShowHint] = useState(true);
  const [state, setState] = useState<InputState>('Default');
  const [composition, setComposition] = useState('Sem ícone');
  const [type, setType] = useState('Texto');
  const inputType = type === 'E-mail' ? 'email' : type === 'Senha' ? 'password' : 'text';
  const props = [
    showLabel && label && `  label={${JSON.stringify(label)}}`,
    `  type="${inputType}"`,
    placeholder && `  placeholder={${JSON.stringify(placeholder)}}`,
    showHint && hint && `  hint={${JSON.stringify(hint)}}`,
    showHint && '  showHint',
    !showLabel && '  showLabel={false}',
    !showLabel && `  aria-label={${JSON.stringify(label || 'Input')}}`,
    state === 'Critical' && '  invalid',
    state === 'Disabled' && '  disabled',
    (composition === 'Ícone à esquerda' || composition === 'Ícones nos dois lados') && '  leftIcon',
    (composition === 'Ícone à direita' || composition === 'Ícones nos dois lados') && '  rightIcon',
    '  value={value}',
    '  onChange={(event) => setValue(event.target.value)}',
  ].filter(Boolean).join('\n');
  const example = `import { useState } from 'react';\nimport { Input } from '@/components/ingcore/Input';\n\nexport function Example() {\n  const [value, setValue] = useState(${JSON.stringify(value)});\n\n  return (\n    <Input\n${props.split('\n').map(line => '    ' + line).join('\n')}\n    />\n  );\n}`;
  return <div className="input-explorer">
    <InputField label="Placeholder" value={placeholder} maxLength={80} onChange={event => setPlaceholder(event.target.value)} />
    <div className="input-settings">
      <SelectField label="Exibir label" value={showLabel ? 'True' : 'False'} options={['True', 'False']} onChange={item => setShowLabel(item === 'True')} />
      <InputField label="Label do campo" value={label} disabled={!showLabel} maxLength={60} onChange={event => setLabel(event.target.value)} />
      <SelectField label="Exibir texto de apoio" value={showHint ? 'True' : 'False'} options={['True', 'False']} onChange={item => setShowHint(item === 'True')} />
      <InputField label="Texto de apoio" value={hint} disabled={!showHint} maxLength={120} onChange={event => setHint(event.target.value)} />
      <SelectField label="Tipo" value={type} options={['Texto', 'E-mail', 'Senha']} onChange={setType} />
      <SelectField label="Estado" value={state} options={states.map(item => item.name)} onChange={item => setState(item as InputState)} />
      <SelectField label="Ícone" value={composition} options={compositions} onChange={setComposition} />
    </div>
    <PreviewFrame className="input-preview"><div className="input-example" data-preview={state.toLowerCase()}>
      <DesignInput label={label} showLabel={showLabel} showHint={showHint} previewState={state} aria-label={label || 'Prévia do Input'} type={inputType} placeholder={placeholder} hint={hint} value={value}
        onChange={event => setValue(event.target.value)} disabled={state === 'Disabled'} invalid={state === 'Critical'}
        leftIcon={composition === 'Ícone à esquerda' || composition === 'Ícones nos dois lados'}
        rightIcon={composition === 'Ícone à direita' || composition === 'Ícones nos dois lados'} />
    </div></PreviewFrame>
    <ComponentCode component="Input" command="npx ingcore@latest add input" example={example} />
  </div>;
}
export function Inputs() {
  return <DocumentationPage title="Input" category="COMPONENTS" currentItem="Input" className="inputs-page" sections={sections}
    description="Permite inserir e editar informações na interface. Consulte as composições, os estados e as orientações para criar campos claros e consistentes.">
    <Section id="visao-geral" title="Visão geral">
      <p>Use Input para coletar uma informação por vez, como nome, e-mail ou senha. O rótulo identifica o dado esperado e o texto de apoio oferece as orientações necessárias para preencher o campo.</p>
      <div className="input-two-columns">
        <article className="input-card"><h3>Identificar a informação</h3><p>Use um rótulo claro para indicar o dado esperado. Mantenha essa identificação visível durante o preenchimento.</p></article>
        <article className="input-card"><h3>Orientar o preenchimento</h3><p>Use o texto de apoio para explicar o formato esperado. Mantenha as instruções próximas do campo correspondente.</p></article>
      </div>
      <div className="input-text"><h3>Rótulo, campo e orientação</h3><p>O placeholder apresenta um exemplo enquanto o campo está vazio. Como desaparece ao digitar, ele complementa o rótulo e não deve ser a única orientação.</p></div>
      <ol className="input-anatomy" style={{'--anatomy-radius': `${radiusSemantic.find(token => token.name === 'sm')!.value}px`} as CSSProperties}>
        {[{title:'Rótulo', text:'Identifica o dado esperado.'}, {title:'Área de edição', text:'Recebe o valor informado.'}, {title:'Texto de apoio', text:'Orienta o preenchimento.'}].map((item, index) => <li className="input-card" key={item.title}><span className="anatomy-number">{index + 1}</span><h3>{item.title}</h3><p>{item.text}</p></li>)}
      </ol>
    </Section>
    <Section id="explorar" title="Explore o componente"><p>Edite os textos, escolha uma composição e compare os estados na mesma prévia. Digite no campo para experimentar o preenchimento.</p><InputExplorer /></Section>
    <Section id="variacoes" title="Variações">
      <p>Combine o campo com rótulo, texto de apoio e ícones conforme a informação solicitada. Preserve a identificação do campo em todas as composições.</p>
      <div className="input-two-columns">
        <article className="input-card"><PreviewFrame className="input-sample"><DesignInput label="Nome" placeholder="Digite seu nome" /></PreviewFrame><h3>Campo de texto</h3><p>Identifica e recebe a informação.</p></article>
        <article className="input-card"><PreviewFrame className="input-sample"><DesignInput label="Nome" placeholder="Digite seu nome" hint="Informe seu nome completo." showHint /></PreviewFrame><h3>Texto de apoio</h3><p>Explica o preenchimento esperado.</p></article>
        <article className="input-card"><PreviewFrame className="input-sample"><DesignInput label="Nome" placeholder="Digite seu nome" leftIcon /></PreviewFrame><h3>Ícone à esquerda</h3><p>Ajuda a identificar a informação.</p></article>
        <article className="input-card"><PreviewFrame className="input-sample"><DesignInput label="Nome" placeholder="Digite seu nome" rightIcon /></PreviewFrame><h3>Ícone à direita</h3><p>Complementa a composição do campo.</p></article>
      </div>
    </Section>
    <Section id="estados" title="Estados">
      <p>Os estados indicam disponibilidade, interação e necessidade de correção. O indicador de foco aparece ao navegar pelo teclado.</p>
      <div className="input-states">{states.map(item => <article className="input-card" key={item.name}><PreviewFrame className="input-sample"><div className="input-example" data-preview={item.name.toLowerCase()}><DesignInput previewState={item.name} label="Nome" placeholder="Digite seu nome" disabled={item.name === 'Disabled'} invalid={item.name === 'Critical'} /></div></PreviewFrame><h3>{item.name}</h3><p>{item.description}</p></article>)}</div>
    </Section>
    <Section id="orientacoes" title="Orientações de uso"><div className="input-two-columns">
      <article className="input-card"><h3>Escreva rótulos claros</h3><p>Nomeie o dado solicitado com poucas palavras. Evite instruções longas no rótulo e use o texto de apoio para complementar.</p></article>
      <article className="input-card"><h3>Use exemplos úteis</h3><p>Mostre um exemplo de formato no placeholder. Mantenha no texto de apoio as instruções que precisam continuar visíveis.</p></article>
      <article className="input-card"><h3>Explique como corrigir</h3><p>Informe o que precisa ser ajustado e como prosseguir. Combine a borda crítica com uma mensagem específica junto ao campo.</p></article>
      <article className="input-card"><h3>Preserve o valor informado</h3><p>Mantenha o conteúdo quando houver uma correção. Evite apagar o que foi digitado e exigir que a pessoa recomece.</p></article>
    </div></Section>
    <Section id="acessibilidade" title="Acessibilidade"><div className="input-two-columns">
      <article className="input-card"><h3>Identificação do campo</h3><p>Associe o rótulo ao campo com <CodeTag>htmlFor</CodeTag> e <CodeTag>id</CodeTag>. Um ícone ou placeholder não substitui o nome acessível.</p></article>
      <article className="input-card"><h3>Orientação e erro</h3><p>Relacione o texto de apoio com <CodeTag>aria-describedby</CodeTag> e indique valores inválidos com <CodeTag>aria-invalid</CodeTag>, além da mudança visual.</p></article>
      <article className="input-card"><h3>Navegação por teclado</h3><p>Permita alcançar e editar o campo com o teclado. Mantenha o foco visível e preserve a ordem de navegação do formulário.</p></article>
      <article className="input-card"><h3>Tipo de informação</h3><p>Escolha o tipo do campo conforme o dado esperado. Para e-mail e senha, use os tipos correspondentes e configure o preenchimento automático no projeto.</p></article>
    </div></Section>
  </DocumentationPage>;
}
