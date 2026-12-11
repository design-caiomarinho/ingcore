type Update = {
  id: string;
  date: string; // Data editorial em YYYY-MM-DD.
  title: string;
  status: 'Novo' | 'Atualizado' | 'Removido';
  description: string;
  href?: string; // Caminho de uma página existente; não incluir o prefixo /ingcore/.
};

/** Histórico editorial das páginas e conteúdos do Design System. Componentes e ajustes internos do portal não entram neste histórico. */
export const updates: Update[] = [
  {
    id: 'badge-componente',
    date: '2026-12-11',
    title: 'Badge',
    status: 'Novo',
    description: 'Canais, status e estados de Badge, com prévia interativa e exemplos de uso para copiar.',
    href: '/badge',
  },
  {
    id: 'tabs-componente',
    date: '2026-12-11',
    title: 'Tabs',
    status: 'Novo',
    description: 'Variantes, estados e prévia interativa de Tabs, com navegação por teclado e exemplos de código.',
    href: '/tabs',
  },
  {
    id: 'switch-componente',
    date: '2026-12-11',
    title: 'Switch',
    status: 'Novo',
    description: 'Tamanhos, estados e prévia interativa do Switch, com exemplos de uso para copiar.',
    href: '/switch',
  },
  {
    id: 'checkbox-componente',
    date: '2026-12-09',
    title: 'Checkbox',
    status: 'Novo',
    description: 'Propriedades, estados e prévia interativa do Checkbox, com exemplos de uso para copiar.',
    href: '/checkbox',
  },
  {
    id: 'select-componente',
    date: '2026-12-09',
    title: 'Select',
    status: 'Novo',
    description: 'Composições, estados e busca do Select, com prévia interativa e exemplos de uso para copiar.',
    href: '/select',
  },
  {
    id: 'input-componente',
    date: '2026-12-09',
    title: 'Input',
    status: 'Novo',
    description: 'Composições, estados e prévia interativa do Input, com exemplos de uso para copiar.',
    href: '/input',
  },
  {
    id: 'button-componente',
    date: '2026-11-30',
    title: 'Button',
    status: 'Novo',
    description: 'Variantes, estados e prévia interativa do Button, com exemplos de uso para copiar.',
    href: '/button',
  },
  {
    id: 'transparencia-opacidade-explorador',
    date: '2026-11-24',
    title: 'Transparência e opacidade',
    status: 'Novo',
    description: 'Overlays, cores alpha e controle interativo de opacidade para consultar e comparar os tokens.',
    href: '/transparencia',
  },
  {
    id: 'elevacao-sombras-explorador',
    date: '2026-11-24',
    title: 'Elevação e sombras',
    status: 'Novo',
    description: 'Tokens de elevação e prévia interativa para comparar as sombras do Design System.',
    href: '/elevacao',
  },
  {
    id: 'bordas-explorador',
    date: '2026-11-24',
    title: 'Bordas',
    status: 'Novo',
    description: 'Tokens de espessura, prévia interativa e referências CSS disponíveis para consulta.',
    href: '/bordas',
  },
  {
    id: 'arredondamento-explorador',
    date: '2026-11-11',
    title: 'Arredondamento',
    status: 'Novo',
    description: 'Tokens de radius e comparação visual dos cantos em diferentes formas.',
    href: '/arredondamento',
  },
  {
    id: 'espacamento-explorador',
    date: '2026-10-29',
    title: 'Espaçamento',
    status: 'Novo',
    description: 'Escala, tokens e simulação de padding e gap disponíveis para consulta.',
    href: '/espacamento',
  },
  {
    id: 'tipografia-explorador',
    date: '2026-10-20',
    title: 'Tipografia',
    status: 'Novo',
    description: 'Famílias, hierarquia e tokens tipográficos do DS com valores CSS e referências.',
    href: '/tipografia',
  },
  {
    id: 'cores-explorador-e-navegacao',
    date: '2026-10-19',
    title: 'Cores',
    status: 'Atualizado',
    description: 'Tokens primitivos e semânticos com busca, filtros e comparação entre light e dark.',
    href: '/cores',
  },
  {
    id: 'cores-paleta-de-referencia',
    date: '2026-10-16',
    title: 'Cores',
    status: 'Novo',
    description: 'Paleta de referência do Design System disponível para consulta.',
    href: '/cores',
  },
];

// Limite editorial e de exibição para manter as novidades breves.
export const UPDATE_DESCRIPTION_LIMIT = 100;
export function formatUpdateDescription(description: string) {
  const characters = Array.from(description);
  if (characters.length <= UPDATE_DESCRIPTION_LIMIT) return description;
  const excerpt = characters.slice(0, UPDATE_DESCRIPTION_LIMIT - 1).join('');
  return excerpt.replace(/\s+\S*$/u, '').trimEnd() + '…';
}
export const updateTones = { Novo: 'new', Atualizado: 'updated', Removido: 'removed' } as const;

const formatter = new Intl.DateTimeFormat('pt-BR', {
  day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC',
});
export function formatUpdateDate(date: string) {
  return formatter.formatToParts(new Date(`${date}T00:00:00Z`))
    .filter(part => part.type !== 'literal').map(part => part.value.replace('.', '')).join(' ');
}

export const recentUpdates = [...updates].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
