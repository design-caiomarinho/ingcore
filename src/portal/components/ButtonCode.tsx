import { useEffect, useState } from 'react';
import { Button } from './Button';
import { assetUrl } from '../paths';
import iconCatalog from '../../design-system/icons/icons.json';

type Props = { example: string };
const command = 'npx ingcore@latest add button';
const copyIcon = iconCatalog.find(icon => icon.name === 'copy')!;
const checkIcon = iconCatalog.find(icon => icon.name === 'tick')!;

function CopyAction({copied, label, onClick}: {copied: boolean; label: string; onClick: () => void}) {
  return <Button variant="ghost" size="small" className="code-copy" data-copied={copied || undefined} aria-label={label} title={label} onClick={onClick}
    iconOnly icon={<span className="code-copy-icons" aria-hidden="true">
      <span className="code-copy-icon" data-visible={!copied || undefined} style={{maskImage: `url(${assetUrl(`design-system-icons/${copyIcon.id}.svg`)})`}} />
      <span className="code-copy-icon" data-visible={copied || undefined} style={{maskImage: `url(${assetUrl(`design-system-icons/${checkIcon.id}.svg`)})`}} />
    </span>} />;
}

export function ButtonCode({example}: Props) {
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState<string | null>(null);
  useEffect(() => { setCopied(null); setMessage(''); }, [example]);
  useEffect(() => {
    if (!message) return;
    const timer = window.setTimeout(() => { setMessage(''); setCopied(null); }, 3000);
    return () => window.clearTimeout(timer);
  }, [message]);
  const copy = async (content: string, key: string, label: string) => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(key);
      setMessage(`${label} copiado.`);
    } catch {
      setCopied(null);
      setMessage('Não foi possível copiar. Selecione o código e copie manualmente.');
    }
  };
  return <div className="button-code">
    <div className="button-code-usage">
      <div className="button-text"><h3>Como usar no projeto</h3><p>Com o Button já adicionado ao projeto, copie o exemplo abaixo. As propriedades acompanham as opções escolhidas na prévia.</p></div>
      <div className="button-code-panel">
        <CopyAction copied={copied === 'usage'} label="Copiar exemplo de uso" onClick={() => copy(example, 'usage', 'Exemplo de uso')} />
        <pre className="code-block" tabIndex={0} aria-label="Exemplo de uso do Button"><code>{example}</code></pre>
      </div>
    </div>
    <div className="button-install">
      <div className="button-text"><h3>Adicionar ao projeto</h3><p>Exemplo de comando do IngCore. A instalação ainda está em preparação.</p></div>
      <div className="button-install-command" aria-label="Exemplo de instalação — em breve">
        <pre className="code-block" tabIndex={0} aria-label="Comando ilustrativo do IngCore"><code>{command}</code></pre>
        <CopyAction copied={copied === 'command'} label="Copiar comando ilustrativo" onClick={() => copy(command, 'command', 'Comando ilustrativo')} />
      </div>
    </div>
    <p className="button-code-status" data-success={copied ? true : undefined} role="status">{message}</p>
  </div>;
}