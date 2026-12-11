import { forwardRef, type ButtonHTMLAttributes, type CSSProperties } from 'react';
import assets from '../tokens/badge.figma.json';
import { colorRows } from '../tokens/explorer-colors';
import { radiusSemantic } from '../tokens/radius';
import { assetUrl } from '../../portal/paths';
import './design-badge.scss';

export const badgeChannels = ['Telefone', 'WhatsApp', 'E-mail', 'Telegram', 'Instagram', 'Twitter', 'Facebook', 'Messenger', 'WebChat', 'LinkedIn', 'Sms', 'Teams', 'Meet', 'Local', 'Simples', 'WhatsApp Voice', 'Pesquisa Satisfação', 'Reclame aqui'] as const;
export const badgeStatuses = ['Scaled', 'Canceled', 'Pendent', 'Finished', 'In progress'] as const;
export const badgeSizes = ['Small', 'Medium'] as const;
export const badgeChannelStates = ['Default', 'Enabled', 'Focus', 'Disabled'] as const;
export const badgeStatusStates = ['Default', 'Focus', 'Disabled'] as const;
export type BadgeState = typeof badgeChannelStates[number];
export type BadgeCategory = 'Channel' | 'Status';
export type BadgeSize = typeof badgeSizes[number];
export type BadgeVariant = typeof badgeChannels[number] | typeof badgeStatuses[number];
const channelColors: Record<typeof badgeChannels[number], string> = {
  Telefone: 'support/social/native-primary', WhatsApp: 'support/social/whatsapp', 'E-mail': 'support/yellow-500',
  Telegram: 'support/social/telegram', Instagram: 'support/social/instagram', Twitter: 'support/social/x',
  Facebook: 'support/social/facebook', Messenger: 'support/social/messenger', WebChat: 'support/orange-500',
  LinkedIn: 'support/social/linkedin', Sms: 'support/teal-700', Teams: 'support/social/teams', Meet: 'support/cyan-500',
  Local: 'support/lime-300', Simples: 'support/purple-700', 'WhatsApp Voice': 'support/social/whatsapp',
  'Pesquisa Satisfação': 'support/amber-300', 'Reclame aqui': 'support/red-500',
};
const statusColors: Record<typeof badgeStatuses[number], string> = {
  Scaled: 'action/primary/default', Canceled: 'action/critical/default', Pendent: 'action/warning/default',
  Finished: 'action/success/default', 'In progress': 'action/primary/default',
};
const color = (path: string) => colorRows.find(row => row.layer === 'semantic' && row.path === path)!.light.cssValue;
const recipe = {
  '--badge-surface': color('surface/strong'), '--badge-content': color('content/tertiary'),
  '--badge-on-brand': color('content/on-brand'), '--badge-disabled': color('action/disabled'),
  '--badge-disabled-content': color('content/on-disabled'), '--badge-focus': color('border/brand'),
  '--badge-radius-small': radiusSemantic.find(token => token.name === 'xs')!.value + 'px',
  '--badge-radius-medium': radiusSemantic.find(token => token.name === 'sm')!.value + 'px',
} as CSSProperties;
type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  category?: BadgeCategory; variant?: BadgeVariant; size?: BadgeSize; previewState?: BadgeState;
};
/** Símbolos oficiais do DS, com cores e dimensões independentes dos controles do portal. */
export const DesignBadge = forwardRef<HTMLButtonElement, Props>(function DesignBadge({
  category = 'Channel', variant = category === 'Channel' ? 'Telefone' : 'Scaled', size = 'Medium',
  previewState = 'Default', disabled = false, className = '', style, ...props
}, ref) {
  const asset = assets.find(item => item.category === category && item.variant === variant && item.size === size);
  if (!asset) throw new Error('Variante de Badge ausente: ' + category + '/' + variant + '/' + size);
  const accent = category === 'Channel' ? channelColors[variant as typeof badgeChannels[number]] : statusColors[variant as typeof badgeStatuses[number]];
  const isDisabled = disabled || previewState === 'Disabled';
  const variables = {...recipe, '--badge-accent': color(accent),
    '--badge-icon-width': asset.width + 'px', '--badge-icon-height': asset.height + 'px',
    ...style} as CSSProperties;
  return <button {...props} ref={ref} type="button" className={('ds-badge ' + className).trim()}
    aria-label={props['aria-label'] ?? variant} disabled={isDisabled} aria-pressed={category === 'Channel' ? previewState === 'Enabled' || previewState === 'Focus' : undefined}
    data-category={category} data-size={size} data-state={isDisabled ? 'Disabled' : previewState} style={variables}>
    <span className="ds-badge-symbol" aria-hidden="true" style={{maskImage: 'url(' + assetUrl('badge/' + asset.filename) + ')'}}>
      <img src={assetUrl('badge/' + asset.filename)} alt="" />
    </span>
  </button>;
});
