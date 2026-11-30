type ExampleOptions = { text: string; variant: string; size: string; disabled: boolean; icon: string };
export function buttonUsageCode({text, variant, size, disabled, icon}: ExampleOptions) {
  const onlyIcon = icon === 'Somente ícone';
  const label = text || 'Button';
  const children = /[<>{}&\r\n]/.test(label) ? '{' + JSON.stringify(label) + '}' : label;
  const attributes = [`variant="${variant}"`, `size="${size}"`];
  if (disabled) attributes.push('disabled');
  if (icon === 'Ícone à esquerda') attributes.push('icon');
  if (icon === 'Ícone à direita') attributes.push('icon', 'iconPosition="right"');
  if (onlyIcon) attributes.push('onlyIcon', `aria-label={${JSON.stringify(text.trim() || 'Adicionar item')}}`);
  return `import { Button } from '@/components/ingcore/Button';\n\n<Button ${attributes.join(' ')}${onlyIcon ? ' />' : `>\n  ${children}\n</Button>`}\n`;
}