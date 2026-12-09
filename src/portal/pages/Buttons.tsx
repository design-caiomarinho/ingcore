import { useState, type CSSProperties, type ReactNode } from 'react';
import { DocumentationPage } from '../components/DocumentationPage';
import { PreviewFrame } from '../components/PreviewFrame';
import { SelectField } from '../components/SelectField';
import { radiusSemantic } from '../../design-system/tokens/radius';
import { InputField } from '../components/InputField';
import { ComponentCode } from '../components/ComponentCode';
import { buttonUsageCode } from '../../design-system/components/button-code';
import { DesignButton, type DesignButtonState, type DesignButtonVariant } from '../../design-system/components/DesignButton';
import '../styles/buttons-page.scss';

const sections = [
  {label: 'Visão geral', target: 'visao-geral'}, {label: 'Explore o componente', target: 'explorar'},
  {label: 'Variações', target: 'variacoes'}, {label: 'Estados', target: 'estados'},
  {label: 'Orientações de uso', target: 'orientacoes'}, {label: 'Acessibilidade', target: 'acessibilidade'},
];
function Section({id, title, children}: {id: string; title: string; children: ReactNode}) {
  return <section className="section-panel" id={id} aria-labelledby={`${id}-title`}><header className="section-header"><h2 id={`${id}-title`}>{title}</h2></header><div className="section-content">{children}</div></section>;
}
const variants: {name: DesignButtonVariant; description: string}[] = [
  {name: 'Primary', description: 'Destaca a ação principal do contexto.'},
  {name: 'Secondary', description: 'Apresenta ações de apoio com contorno.'},
  {name: 'Tertiary', description: 'Apresenta ações de apoio sem contorno.'},
  {name: 'Link', description: 'Apresenta a ação no formato de texto.'},
];
const states: {name: DesignButtonState; description: string}[] = [
  {name: 'Default', description: 'Ação disponível.'},
  {name: 'Hover', description: 'Ponteiro sobre o botão.'},
  {name: 'Pressed', description: 'Botão pressionado.'},
  {name: 'Focus', description: 'Foco por teclado.'},
  {name: 'Disabled', description: 'Ação indisponível.'},
];
function ButtonExplorer() {
  const [text, setText] = useState('Salvar alterações');
  const [variant, setVariant] = useState<DesignButtonVariant>('Primary');
  const [size, setSize] = useState<'Small' | 'Medium' | 'Large'>('Medium');
  const [state, setState] = useState<DesignButtonState>('Default');
  const [icon, setIcon] = useState('Sem ícone');
  return <div className="button-explorer">
    <div className="button-settings">
      <InputField label="Texto do botão" value={text} maxLength={80} onChange={event => setText(event.target.value)} />
      <SelectField label="Variante" value={variant} options={variants.map(item => item.name)} onChange={value => {setVariant(value as DesignButtonVariant); if (value === 'Link') {setSize('Small'); if (icon === 'Somente ícone') setIcon('Sem ícone');}}} />
      <SelectField label="Tamanho" value={size} options={variant === 'Link' ? ['Small'] : ['Small', 'Medium', 'Large']} onChange={value => setSize(value as typeof size)} />
      <SelectField label="Estado" value={state} options={states.map(item => item.name)} onChange={value => setState(value as DesignButtonState)} />
      <SelectField label="Ícone" value={icon} options={variant === 'Link' ? ['Sem ícone', 'Ícone à esquerda', 'Ícone à direita'] : ['Sem ícone', 'Ícone à esquerda', 'Ícone à direita', 'Somente ícone']} onChange={setIcon} />
    </div>
    <div className="button-preview"><div className="button-canvas"><DesignButton animateSize variant={variant} size={size} previewState={state === 'Default' ? undefined : state} icon={icon === 'Ícone à esquerda' || icon === 'Ícone à direita'} iconPosition={icon === 'Ícone à direita' ? 'right' : 'left'} onlyIcon={icon === 'Somente ícone'} aria-label={icon === 'Somente ícone' ? text.trim() || 'Adicionar item' : undefined}>{text || 'Button'}</DesignButton></div></div>
    <ComponentCode example={buttonUsageCode({text, variant, size, disabled: state === 'Disabled', icon})} />
  </div>;
}
export function Buttons() {
  return <DocumentationPage title="Button" category="COMPONENTS" currentItem="Button" className="buttons-page" sections={sections} description="Permite executar uma ação na interface. Consulte as composições, os estados e as orientações para apresentar ações de forma clara e consistente.">
    <Section id="visao-geral" title="Visão geral">
      <p>Use Button para apresentar uma ação que o usuário pode executar, como adicionar um item, salvar uma alteração ou enviar um formulário. O rótulo deve comunicar o resultado esperado antes da interação.</p>
      <div className="button-two-columns"><article className="button-card"><h3>Executar uma ação</h3><p>Apresente uma intenção específica e vinculada à tarefa. O contexto deve ajudar a compreender o que acontece depois de acionar o botão.</p></article><article className="button-card"><h3>Organizar as escolhas</h3><p>Organize as ações conforme sua importância. A hierarquia deve ajudar a identificar a ação principal e as alternativas disponíveis.</p></article></div>
      <div className="button-text"><h3>Ações e navegação</h3><p>Botões executam ações. Links levam a destinos ou conteúdos. Escolha o elemento pelo comportamento esperado e mantenha essa intenção clara no texto apresentado.</p></div>
      <ol className="button-anatomy" style={{'--anatomy-radius': `${radiusSemantic.find(token => token.name === 'sm')!.value}px`} as CSSProperties}>{[{title:'Área do botão', text:'Define a área de interação.'}, {title:'Rótulo', text:'Descreve a ação esperada.'}, {title:'Ícone opcional', text:'Ajuda a reconhecer a ação.'}].map((item, index) => <li className="button-card" key={item.title}><span className="anatomy-number">{index + 1}</span><h3>{item.title}</h3><p>{item.text}</p></li>)}</ol>
    </Section>
    <Section id="explorar" title="Explore o componente">
      <p>Compare as composições e os estados na mesma prévia. O botão demonstra os retornos de interação, sem executar uma ação real.</p>
      <ButtonExplorer />
    </Section>
    <Section id="variacoes" title="Variações">
      <p>A composição visual estabelece o destaque da ação. Compare as variantes e mantenha a hierarquia adequada ao contexto.</p>
      <div className="button-variants">{variants.map(item => <article className="button-card" key={item.name}><PreviewFrame className="button-sample"><DesignButton variant={item.name}>Salvar alterações</DesignButton></PreviewFrame><h3>{item.name}</h3><p>{item.description}</p></article>)}</div>
      <div className="button-two-columns"><article className="button-card"><h3>Ícone opcional</h3><p>Acrescente um ícone quando ele ajudar a identificar a ação.</p><PreviewFrame><div className="button-inline-samples"><DesignButton icon>Adicionar item</DesignButton><DesignButton onlyIcon aria-label="Adicionar item" /></div></PreviewFrame></article><article className="button-card"><h3>Ação crítica</h3><p>O tratamento crítico sinaliza ações que exigem atenção.</p><PreviewFrame><DesignButton critical>Remover item</DesignButton></PreviewFrame></article></div>
    </Section>
    <Section id="estados" title="Estados">
      <p>Os estados comunicam a disponibilidade e o retorno de interação. O foco é apresentado durante a navegação por teclado.</p>
      <div className="button-states">{states.map(item => <article className="button-card" key={item.name}><PreviewFrame className="button-sample"><DesignButton previewState={item.name}>Salvar</DesignButton></PreviewFrame><h3>{item.name}</h3><p>{item.description}</p></article>)}</div>
    </Section>
    <Section id="orientacoes" title="Orientações de uso"><div className="button-two-columns"><article className="button-card"><h3>Escreva a ação com clareza</h3><p>Use verbos específicos, como “Salvar alterações” e “Adicionar item”. O texto deve antecipar o resultado esperado.</p></article><article className="button-card"><h3>Preserve a hierarquia</h3><p>Destaque a ação principal e diferencie as alternativas. Evite dar o mesmo peso visual a todas as ações.</p></article><article className="button-card"><h3>Use ícones com significado</h3><p>O ícone deve complementar o rótulo. Quando for usado sozinho, a ação precisa continuar identificável.</p></article><article className="button-card"><h3>Explique a indisponibilidade</h3><p>Quando uma ação estiver desativada, ofereça no contexto as informações necessárias para o usuário prosseguir.</p></article></div></Section>
    <Section id="acessibilidade" title="Acessibilidade"><div className="button-two-columns"><article className="button-card"><h3>Navegação por teclado</h3><p>O botão deve receber foco com Tab e responder a Enter ou Espaço. Mantenha o indicador de foco visível.</p></article><article className="button-card"><h3>Nome acessível</h3><p>O rótulo identifica a ação. Em botões apenas com ícone, forneça um nome acessível que descreva sua função.</p></article></div></Section>
  </DocumentationPage>;
}
