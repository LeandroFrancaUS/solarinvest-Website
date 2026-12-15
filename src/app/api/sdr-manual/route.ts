// GET /api/sdr-manual — o Manual Operacional SDR em JSON, para a Solina (app
// SolarInvest) consultar. A fonte é a mesma da página /sdr/manual-operacional
// (src/content/sdrManual.ts): mudou o manual e o site foi publicado, a Solina
// passa a responder com o texto novo, sem cópia em outro lugar.
//
// `version` é o hash do conteúdo: quem consome sabe se mudou sem comparar tudo.
// Mesmo cuidado da página: fora dos buscadores.

import { createHash } from 'node:crypto';
import { NextResponse } from 'next/server';
import { quickQualificationCriteria, sdrChecklist, sdrManual } from '@/content/sdrManual';

export const dynamic = 'force-static';

const content = {
  source: '/sdr/manual-operacional',
  checklist: sdrChecklist,
  qualificationCriteria: quickQualificationCriteria,
  categories: sdrManual,
};

const version = createHash('sha256').update(JSON.stringify(content)).digest('hex').slice(0, 16);

export function GET() {
  return NextResponse.json(
    { version, ...content },
    {
      headers: {
        'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
        'X-Robots-Tag': 'noindex, nofollow',
      },
    },
  );
}
