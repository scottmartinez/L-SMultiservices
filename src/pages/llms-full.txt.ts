import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../consts';
import { SERVICIOS } from '../data/servicios';

export const GET: APIRoute = async () => {
  const posts = (await getCollection('noticias', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );

  const lines: string[] = [
    `# ${SITE.name} — Información completa`,
    '',
    `> ${SITE.description}`,
    '',
    '## Datos de la empresa',
    `- Nombre: ${SITE.name}`,
    `- Lema: ${SITE.tagline}`,
    `- Ubicación: ${SITE.address.locality}, ${SITE.address.country}`,
    `- Teléfono y WhatsApp: ${SITE.phoneDisplay} (${SITE.whatsappHref})`,
    `- Correo electrónico: ${SITE.email}`,
    `- Sitio web oficial: ${SITE.url}/`,
    `- Redes sociales: ${SITE.social.instagram} | ${SITE.social.facebook}`,
    '',
    '---',
    '',
    '## Servicios en detalle',
    '',
  ];

  for (const s of SERVICIOS) {
    lines.push(`### ${s.title}`);
    lines.push(`URL: ${SITE.url}/servicios/${s.slug}/`);
    lines.push(`Categoría: ${s.category}`);
    lines.push('');
    lines.push(s.short);
    lines.push('');
    for (const p of s.body) {
      lines.push(p);
      lines.push('');
    }
    lines.push('**Beneficios clave:**');
    for (const b of s.beneficios) {
      lines.push(`- ${b}`);
    }
    lines.push('');
    lines.push('**Qué incluye:**');
    for (const i of s.incluye) {
      lines.push(`- ${i}`);
    }
    lines.push('');
    lines.push('**Preguntas frecuentes:**');
    for (const faq of s.faqs) {
      lines.push(`- **${faq.q}** ${faq.a}`);
    }
    lines.push('');
    lines.push('---');
    lines.push('');
  }

  lines.push('## Noticias y guías completas');
  lines.push('');

  for (const post of posts) {
    const pubDate = post.data.pubDate.toISOString().slice(0, 10);
    lines.push(`### ${post.data.title}`);
    lines.push(`URL: ${SITE.url}/noticias/${post.id}/`);
    lines.push(`Fecha de publicación: ${pubDate}`);
    lines.push(`Autor: ${post.data.author}`);
    lines.push(`Resumen: ${post.data.resumen}`);
    lines.push('');
    if (post.body) {
      lines.push(post.body.trim());
      lines.push('');
    }
    lines.push('---');
    lines.push('');
  }

  return new Response(`${lines.join('\n')}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
