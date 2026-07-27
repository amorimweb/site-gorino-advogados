import './globals.css';import './contact-link-icons.css';
import './mobile.css';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'William Gorino Advogados | Previdenciário e Trabalhista em todo o Brasil',
  description: 'Recursos e ações contra o INSS. Defesa de trabalhadores contra empresas. Atendimento 100% online, em qualquer estado do Brasil.',
};

export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
