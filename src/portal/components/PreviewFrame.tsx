import type { ReactNode } from 'react';
import '../styles/preview-frame.scss';

/** Moldura compartilhada pelos exemplos visuais menores do portal. */
export function PreviewFrame({children, className = ''}: {children: ReactNode; className?: string}) {
  return <div className={`preview-frame ${className}`.trim()}><div className="preview-canvas">{children}</div></div>;
}