import type { ImageMetadata } from 'astro';
import emsisoftPanel from '../assets/emsisoft-panel.png';
import emailCorporativo from '../assets/email-corporativo.webp';
import alianzaB2b from '../assets/alianza-b2b.jpg';
import soporteTecnico from '../assets/soporte-tecnico.webp';

export interface ServiceFaq {
  q: string;
  a: string;
}

export interface ServiceItem {
  slug: string;
  category: string;
  title: string;
  short: string;
  description: string;
  image: ImageMetadata;
  imageAlt: string;
  beneficios: string[];
  incluye: string[];
  faqs: ServiceFaq[];
  body: string[];
}

export const SERVICIOS: ServiceItem[] = [
  {
    slug: 'emsisoft-antimalware',
    category: 'Ciberseguridad',
    title: 'Emsisoft Antimalware',
    short:
      'Protección empresarial contra malware y ransomware con administración centralizada y acompañamiento local en Nicaragua.',
    description:
      'Distribuidor autorizado de Emsisoft Antimalware en Nicaragua. Protección contra ransomware, bloqueo por comportamiento y gestión centralizada.',
    image: emsisoftPanel,
    imageAlt: 'Panel de control y consola de administración de Emsisoft Antimalware',
    beneficios: [
      'Bloqueo de amenazas basado en comportamiento y protección dedicada contra ransomware.',
      'Consola web centralizada para supervisar equipos, alertas y políticas desde un solo lugar.',
      'Bajo consumo de recursos para mantener el rendimiento diario de las estaciones de trabajo.',
      'Asesoría de implementación, licenciamiento y soporte cercano en español desde Managua.',
    ],
    incluye: [
      'Evaluación inicial del entorno y recomendación de licencias según cantidad de equipos.',
      'Instalación y configuración de políticas de protección en equipos Windows y servidores.',
      'Configuración de alertas y reportes en la consola de administración.',
      'Acompañamiento ante incidentes y renovación oportuna de licencias.',
    ],
    faqs: [
      {
        q: '¿L&S Multiservices es distribuidor autorizado de Emsisoft en Nicaragua?',
        a: 'Sí. En L&S Multiservices somos distribuidores autorizados de Emsisoft en Nicaragua y brindamos acompañamiento local desde Managua para empresas y usuarios.',
      },
      {
        q: '¿Por qué elegir Emsisoft frente a un antivirus básico?',
        a: 'Emsisoft cuenta con más de 20 años de trayectoria en seguridad informática, combina análisis de archivos con monitoreo de comportamiento y ofrece una consola centralizada pensada para administrar equipos empresariales sin sobrecargar el sistema.',
      },
      {
        q: '¿Se pueden gestionar varias computadoras desde un solo panel?',
        a: 'Sí. La consola centralizada permite revisar el estado de protección de cada equipo, aplicar políticas y atender alertas sin tener que revisar máquina por máquina.',
      },
      {
        q: '¿Ofrecen soporte para instalar y configurar las licencias?',
        a: 'Sí. Te ayudamos con la selección de licencias, el despliegue inicial en tus equipos y la configuración recomendada de seguridad.',
      },
    ],
    body: [
      'Emsisoft Antimalware protege los equipos de tu empresa frente a malware, ransomware y amenazas web mediante monitoreo de comportamiento en tiempo real y análisis multicapa. Con más de 20 años de experiencia en ciberseguridad, está diseñado para detener ataques antes de que cifren o comprometan la información del negocio.',
      'En L&S Multiservices actuamos como distribuidor autorizado en Nicaragua. Nos encargamos de asesorarte para elegir el esquema de licencias adecuado, desplegar la protección en tus estaciones de trabajo y dejar configurada la consola centralizada para que tengas visibilidad clara de cada dispositivo.',
      'Además de la herramienta, cuentas con atención personalizada en español por WhatsApp, llamada o correo para resolver dudas de configuración, incorporar nuevos equipos o revisar alertas de seguridad.',
    ],
  },
  {
    slug: 'correo-corporativo',
    category: 'Comunicación empresarial',
    title: 'Correo corporativo',
    short:
      'Cuentas de correo con el dominio propio de tu empresa para proyectar confianza y proteger la comunicación con clientes.',
    description:
      'Servicio de correo corporativo con dominio propio en Nicaragua. Mejora la imagen profesional y la seguridad de tus comunicaciones.',
    image: emailCorporativo,
    imageAlt: 'Servicio de correo corporativo profesional con dominio propio',
    beneficios: [
      'Direcciones profesionales con el nombre de tu empresa (por ejemplo, contacto@tudominio.com).',
      'Mayor credibilidad frente a clientes, proveedores y entidades financieras.',
      'Control centralizado de cuentas cuando ingresa o sale personal de la empresa.',
      'Configuración correcta de registros de autenticación para mejorar la entrega en bandeja.',
    ],
    incluye: [
      'Creación y configuración de buzones corporativos bajo tu dominio.',
      'Configuración técnica de registros DNS vinculados al correo (SPF, DKIM y DMARC).',
      'Guía de configuración en computadoras y teléfonos móviles.',
      'Soporte cercano para altas, bajas o cambios de cuentas.',
    ],
    faqs: [
      {
        q: '¿Por qué usar correo corporativo en lugar de cuentas gratuitas?',
        a: 'Un correo con dominio propio transmite profesionalismo desde el primer contacto, evita que clientes duden de la legitimidad del mensaje y permite a la empresa mantener el control de sus cuentas.',
      },
      {
        q: '¿Ayudan a configurar el correo en celulares y clientes de escritorio?',
        a: 'Sí. Te acompañamos en la configuración de tus buzones en computadoras y dispositivos móviles para que tu equipo empiece a trabajar sin fricciones.',
      },
      {
        q: '¿Qué pasa si ya tengo un dominio registrado?',
        a: 'Podemos trabajar sobre tu dominio actual realizando los ajustes DNS necesarios para activar y autenticar el servicio de correo.',
      },
    ],
    body: [
      'El correo corporativo permite que toda tu comunicación comercial salga desde direcciones con el dominio oficial de tu empresa, fortaleciendo la confianza en cada cotización, factura o propuesta enviada.',
      'En L&S Multiservices configuramos tus buzones junto con los registros de autenticación necesarios para reducir rechazos y mejorar la entregabilidad frente a los principales proveedores de correo.',
      'Te acompañamos de principio a fin, desde la creación de cuentas y alias hasta la puesta en marcha en los equipos y teléfonos de tus colaboradores.',
    ],
  },
  {
    slug: 'hosting-y-paginas-web',
    category: 'Presencia digital',
    title: 'Hosting y páginas web',
    short:
      'Alojamiento web confiable y sitios modernos, rápidos y optimizados para buscadores y asistentes de inteligencia artificial.',
    description:
      'Servicio de hosting y diseño de páginas web en Nicaragua. Sitios rápidos, seguros y listos para posicionarse en Google y buscadores.',
    image: alianzaB2b,
    imageAlt: 'Alianza empresarial para soluciones de hosting y páginas web',
    beneficios: [
      'Sitios web ligeros, adaptables a móviles y orientados a convertir visitas en contactos.',
      'Estructura clara pensada para posicionamiento SEO y lectura por buscadores e IA.',
      'Certificados SSL y buenas prácticas de seguridad desde el lanzamiento.',
      'Acompañamiento integral: dominio, alojamiento, sitio web y correo en un mismo lugar.',
    ],
    incluye: [
      'Asesoría en la estructura de contenidos y páginas clave del negocio.',
      'Alojamiento web configurado con certificado HTTPS.',
      'Optimización técnica inicial de metadatos, sitemap y rendimiento.',
      'Integración directa con tus canales de contacto como WhatsApp, teléfono y correo.',
    ],
    faqs: [
      {
        q: '¿Incluyen asesoría si todavía no tengo página web?',
        a: 'Sí. Te orientamos desde cero en la organización de la información, la estructura de servicios y la puesta en línea de tu sitio.',
      },
      {
        q: '¿Las páginas funcionan bien desde teléfonos móviles?',
        a: 'Sí. Diseñamos sitios responsivos que se adaptan con claridad a pantallas de escritorio, tabletas y teléfonos celulares.',
      },
      {
        q: '¿Puedo combinar el hosting con el servicio de correo corporativo?',
        a: 'Sí. Podemos integrar tu sitio web y tus cuentas de correo bajo el mismo dominio empresarial para simplificar la administración.',
      },
    ],
    body: [
      'Una página web clara y rápida funciona como la carta de presentación permanente de tu empresa. Permite que clientes potenciales encuentren tus servicios en buscadores, entiendan qué ofreces en segundos y te contacten directamente.',
      'En L&S Multiservices ofrecemos servicio de hosting y desarrollo de sitios web enfocados en velocidad, seguridad y posicionamiento. Cuidamos tanto la experiencia visual como los detalles técnicos que permiten a Google y a los asistentes de inteligencia artificial comprender correctamente tu negocio.',
      'Trabajamos contigo para centralizar tu presencia digital de forma ordenada y sin complicaciones técnicas.',
    ],
  },
  {
    slug: 'mantenimiento-de-computadoras',
    category: 'Soporte técnico',
    title: 'Mantenimiento preventivo y correctivo',
    short:
      'Diagnóstico, limpieza, optimización y reparación de computadoras de escritorio y portátiles para evitar paradas en tu operación.',
    description:
      'Mantenimiento preventivo y correctivo de computadoras en Managua, Nicaragua. Diagnóstico, limpieza y optimización para empresas y oficinas.',
    image: soporteTecnico,
    imageAlt: 'Técnico realizando mantenimiento preventivo y correctivo de computadoras',
    beneficios: [
      'Reduce fallas inesperadas y tiempos muertos en los equipos de trabajo.',
      'Mejora la estabilidad térmica y prolonga la vida útil del hardware.',
      'Detección temprana de problemas de almacenamiento, memoria o software.',
      'Atención personalizada en Managua con diagnóstico claro antes de intervenir.',
    ],
    incluye: [
      'Mantenimiento preventivo: limpieza física interna, revisión térmica y optimización del sistema.',
      'Mantenimiento correctivo: diagnóstico de fallas de hardware o software y solución.',
      'Revisión básica de seguridad, actualizaciones críticas y respaldo preventivo.',
      'Recomendaciones prácticas de mejora cuando un equipo requiere actualización.',
    ],
    faqs: [
      {
        q: '¿Cuál es la diferencia entre mantenimiento preventivo y correctivo?',
        a: 'El mantenimiento preventivo se realiza de forma periódica para evitar fallas, sobrecalentamiento y lentitud; el correctivo atiende equipos que ya presentan errores, bloqueos o daños.',
      },
      {
        q: '¿Cada cuánto se recomienda hacer mantenimiento preventivo en una oficina?',
        a: 'Depende del ambiente de trabajo y del uso diario, aunque en oficinas suele recomendarse programar revisiones periódicas para evitar acumulación de polvo y degradación del rendimiento.',
      },
      {
        q: '¿Atienden en Managua?',
        a: 'Sí. Brindamos atención en Managua, Nicaragua. Puedes escribirnos por WhatsApp o llamarnos para coordinar el diagnóstico de tus equipos.',
      },
    ],
    body: [
      'Una computadora lenta o fuera de servicio frena la productividad de todo un equipo. El mantenimiento preventivo y correctivo permite mantener tus estaciones de trabajo estables, limpias y listas para la jornada diaria.',
      'En L&S Multiservices realizamos revisiones físicas y de software para prevenir fallas por acumulación de polvo, temperatura elevada o desgaste de componentes, así como diagnósticos correctivos cuando un equipo ya muestra inconvenientes.',
      'Combinamos el soporte técnico con recomendaciones de protección antimalware para que tus equipos no solo funcionen rápido, sino también seguros.',
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICIOS.find((s) => s.slug === slug);
}
