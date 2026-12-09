import { colorRows } from '../tokens/explorer-colors';
import { typographyRecipes } from '../tokens/typography';
import { SelectField } from '../../portal/components/SelectField';
import { assetUrl } from '../../portal/paths';
import type { CSSProperties, ReactNode } from 'react';
import './design-select.scss';

export const selectCompositions = ['Default', 'Text', 'Channel Tag', 'User Tag', 'Default Tag'] as const;
export const selectStates = ['Default', 'Hover', 'Focus', 'Critical', 'Disabled'] as const;
export type SelectComposition = typeof selectCompositions[number];
export type SelectState = typeof selectStates[number];

type Props = {
  label: string; value: string; options: readonly string[]; onChange: (value: string) => void;
  placeholder?: string; showLabel?: boolean; hint?: string; leftIcon?: boolean;
  composition?: SelectComposition; previewState?: SelectState; searchable?: boolean;
  invalid?: boolean; disabled?: boolean;
};
const body = typographyRecipes.find(recipe => recipe.id === 'body/md/regular')!;
const medium = typographyRecipes.find(recipe => recipe.id === 'body/lg/medium')!;
const small = typographyRecipes.find(recipe => recipe.id === 'body/sm/regular')!;
const color = (path: string) => colorRows.find(row => row.layer === 'semantic' && row.path === path)!.light.hex;
const recipe = {
  '--select-font': body.family, '--select-size': body.size + 'px', '--select-line': parseFloat(body.height) / 100,
  '--select-weight': body.weight, '--select-medium': medium.weight, '--select-value-size': medium.size + 'px', '--select-small': small.size + 'px',
  '--select-surface': color('surface/default'), '--select-border': color('border/default'), '--select-brand': color('border/brand'),
  '--select-critical': color('border/critical'), '--select-critical-content': color('content/critical'),
  '--select-content': color('content/primary'), '--select-secondary': color('content/secondary'), '--select-muted': color('content/tertiary'),
  '--select-disabled': color('action/disabled'), '--select-disabled-content': color('content/on-disabled'),
  '--select-subtle': color('surface/brand/default'),
} as CSSProperties;

function Tag({composition, value}: {composition: SelectComposition; value: string}) {
  let icon: ReactNode;
  if (composition === 'Channel Tag') icon = <span className="ds-select-channel"><img src={assetUrl('ds-select-phone.svg')} style={{maskImage: 'url(' + assetUrl('ds-select-phone-mask.svg') + ')'}} alt="" /></span>;
  else if (composition === 'User Tag') icon = <span className="ds-select-initial">{Array.from(value.trim())[0]?.toUpperCase()}</span>;
  else icon = <img src={assetUrl('ds-select-tag.svg')} alt="" />;
  return <span className="ds-select-tag" data-composition={composition}><span aria-hidden="true">{icon}</span><span>{value}</span></span>;
}

export function DesignSelect({composition = 'Default', previewState = 'Default', leftIcon = true, invalid, disabled, ...props}: Props) {
  const isDisabled = disabled || previewState === 'Disabled';
  const isInvalid = !isDisabled && (invalid || previewState === 'Critical');
  const tone = isDisabled ? '-disabled' : isInvalid ? '-critical' : '';
  return <div className="ds-select" data-state={previewState} style={recipe}>
    <SelectField {...props} disabled={isDisabled} invalid={isInvalid}
      chevron={tone ? `ds-select-chevron${tone}.svg` : 'select-chevron.svg'}
      leading={leftIcon && <span className="input-icon ds-select-leading" aria-hidden="true"><img src={assetUrl(isDisabled ? 'ds-select-leading-disabled.svg' : 'ds-select-leading.svg')} alt="" /></span>}
      hintIcon={<img src={assetUrl(`ds-input-info${tone}.svg`)} alt="" />}
      renderValue={composition.endsWith('Tag') ? value => <Tag composition={composition} value={value} /> : undefined} />
  </div>;
}
