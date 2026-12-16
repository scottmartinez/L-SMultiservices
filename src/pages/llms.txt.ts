import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../consts';
import { SERVICIOS } from '../data/servicios';

export const GET: APIRoute = async () => {
  const posts = (await getCollection('noticias', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );

  const lines: string[] = [
    `# ${SITE.name}`,
    '',
    `> ${SITE.description}`,
    '',
    '## Datos clave',
    `- Marca: ${SITE.name} (${SITE.tagline})`,
    `- Ubicación: ${SITE.address.locality}, ${SITE.address.country}`,
    `- Teléfono y WhatsApp: ${SITE.phoneDisplay} (${SITE.whatsappHref})`,
    `- Correo electrónico: ${SITE.email}`,
    `- Sitio web: ${SITE.url}/`,
    `- Instagram: ${SITE.social.instagram}`,
    `- Facebook: ${SITE.social.facebook}`,
    '',
    '## Servicios',
    ...SERVICIOS.map(
      (s) => `- [${s.title}](${SITE.url}/servicios/${s.slug}/): ${s.short}`
    ),
    '',
    '## Noticias',
    ...posts.map(
      (p) => `- [${p.data.title}](${SITE.url}/noticias/${p.id}/): ${p.data.description}`
    ),
    '',
    '## Páginas',
    `- [Inicio](${SITE.url}/): Página principal de ${SITE.name}.`,
    `- [Servicios](${SITE.url}/servicios/): Catálogo de soluciones tecnológicas.`,
    `- [Noticias](${SITE.url}/noticias/): Artículos y guías prácticas de ciberseguridad y TI.`,
    `- [Nosotros](${SITE.url}/nosotros/): Información sobre la empresa y atención en Nicaragua.`,
    `- [Contacto](${SITE.url}/contacto/): Canales directos de contacto por WhatsApp, llamada y correo.`,
    `- [Versión completa para IA](${SITE.url}/llms-full.txt): Contenido extendido de servicios y noticias.`,
  ];

  return new Response(`${lines.join('\n')}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
