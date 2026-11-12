export interface LegalSection {
  id: string
  number: string
  title: string
  paragraphs: string[]
  bullets?: string[]
  note?: string
  noteHref?: string
}

export const privacySections: LegalSection[] = [
  {
    id: 'alcance', number: '01', title: 'Alcance de esta política',
    paragraphs: ['Esta política explica cómo MAN-SER obtiene, utiliza, conserva y protege los datos personales vinculados con el uso de este sitio web y con las consultas comerciales o técnicas recibidas por sus canales de contacto.'],
  },
  {
    id: 'responsable', number: '02', title: 'Responsable del tratamiento',
    paragraphs: ['El responsable del tratamiento es MAN-SER, con domicilio en 2 de Septiembre 4724, X5017 Córdoba, Argentina. Para consultas sobre privacidad o para ejercer derechos sobre sus datos puede escribir a man-ser@man-ser.com.ar.'],
  },
  {
    id: 'datos', number: '03', title: 'Datos que podemos recibir',
    paragraphs: ['Recibimos la información que la persona decide proporcionar al completar el formulario o comunicarse directamente con MAN-SER. El servidor también puede generar registros técnicos básicos necesarios para la seguridad y el funcionamiento del sitio.'],
    bullets: ['Nombre y datos de contacto.', 'Empresa u organización, cuando se informe.', 'Asunto, descripción del proyecto y contenido de la consulta.', 'Información técnica básica, como fecha, hora, dirección IP y eventos de seguridad del servidor.'],
  },
  {
    id: 'finalidades', number: '04', title: 'Para qué utilizamos los datos',
    paragraphs: ['Tratamos los datos únicamente para responder consultas, analizar necesidades técnicas, preparar comunicaciones o propuestas solicitadas, mantener la seguridad del sitio y cumplir obligaciones legales aplicables. No utilizamos la información enviada desde el sitio para elaborar perfiles comerciales automatizados.'],
  },
  {
    id: 'base', number: '05', title: 'Base y criterio del tratamiento',
    paragraphs: ['El tratamiento se realiza a partir de la solicitud o consentimiento de la persona que inicia el contacto, para adoptar medidas vinculadas con una eventual relación comercial y, cuando corresponde, para atender obligaciones legales o intereses legítimos asociados a la seguridad y administración del servicio.'],
  },
  {
    id: 'destinatarios', number: '06', title: 'Proveedores y terceros',
    paragraphs: ['MAN-SER no vende datos personales. La información puede ser procesada por proveedores técnicos indispensables —por ejemplo, alojamiento web, infraestructura y correo electrónico— bajo condiciones de confidencialidad y seguridad. La página de Contacto incorpora un mapa de Google; al cargarlo, Google puede recibir información técnica conforme a sus propias políticas.'],
  },
  {
    id: 'conservacion', number: '07', title: 'Conservación y seguridad',
    paragraphs: ['Los datos se conservan durante el tiempo razonablemente necesario para atender la consulta, sostener la relación derivada de ella y cumplir obligaciones legales. Aplicamos medidas técnicas y organizativas razonables para reducir riesgos de acceso, alteración, pérdida o divulgación no autorizada. Ningún sistema conectado a internet puede garantizar seguridad absoluta.'],
  },
  {
    id: 'derechos', number: '08', title: 'Derechos de las personas',
    paragraphs: ['La Ley argentina 25.326 reconoce, entre otros, los derechos de información, acceso, rectificación, actualización y supresión. Para ejercerlos, la persona puede escribir a man-ser@man-ser.com.ar indicando su solicitud y acreditando su identidad.'],
    bullets: ['El acceso puede solicitarse gratuitamente en los términos previstos por la normativa.', 'La rectificación, actualización o supresión procede cuando corresponda legalmente.', 'También puede presentarse un reclamo ante la Agencia de Acceso a la Información Pública.'],
    note: 'Consulte la guía oficial de la Agencia de Acceso a la Información Pública sobre sus derechos.',
    noteHref: 'https://www.argentina.gob.ar/aaip/datospersonales/derechos',
  },
  {
    id: 'cambios', number: '09', title: 'Actualizaciones',
    paragraphs: ['Podemos actualizar esta política para reflejar cambios operativos, tecnológicos o normativos. La versión vigente estará siempre publicada en esta página con su fecha de actualización.'],
  },
]

export const termsSections: LegalSection[] = [
  {
    id: 'aceptacion', number: '01', title: 'Aceptación y alcance',
    paragraphs: ['Estos términos regulan el acceso y uso del sitio web de MAN-SER. Al navegarlo, la persona acepta estas condiciones. Si no está de acuerdo, debe abstenerse de utilizar el sitio. Las relaciones comerciales que eventualmente se celebren se regirán además por sus cotizaciones, órdenes, contratos y condiciones particulares.'],
  },
  {
    id: 'contenido', number: '02', title: 'Contenido informativo',
    paragraphs: ['La información sobre productos, servicios, capacidades, imágenes y procesos tiene carácter general e ilustrativo. No constituye una oferta vinculante, una especificación técnica definitiva ni una garantía de aptitud para una aplicación concreta. Cada solución requiere evaluación y documentación particular.'],
  },
  {
    id: 'uso', number: '03', title: 'Uso permitido',
    paragraphs: ['El sitio puede utilizarse para conocer MAN-SER, consultar sus capacidades y enviar solicitudes legítimas. No está permitido interferir con su funcionamiento, intentar acceder a áreas restringidas, introducir código dañino, automatizar consultas abusivas o usar el contenido con fines ilícitos.'],
  },
  {
    id: 'propiedad', number: '04', title: 'Propiedad intelectual',
    paragraphs: ['Los textos, diseños, interfaces, fotografías, videos, marcas, logotipos, gráficos, secuencias y demás materiales del sitio pertenecen a MAN-SER o se utilizan con autorización. Su publicación no concede licencias de reproducción, modificación, distribución o explotación, salvo autorización previa y escrita.'],
  },
  {
    id: 'consultas', number: '05', title: 'Consultas y documentación enviada',
    paragraphs: ['Quien envía una consulta declara contar con autorización para compartir la información incluida. Recomendamos no incorporar secretos industriales, datos sensibles o documentación confidencial antes de acordar un canal y condiciones apropiadas de intercambio. El envío del formulario no crea por sí mismo una relación contractual.'],
  },
  {
    id: 'enlaces', number: '06', title: 'Servicios y enlaces externos',
    paragraphs: ['El sitio puede incluir enlaces o contenidos de terceros, como Google Maps o redes sociales. MAN-SER no controla la disponibilidad, seguridad ni políticas de esos servicios y no responde por sus contenidos o prácticas.'],
  },
  {
    id: 'disponibilidad', number: '07', title: 'Disponibilidad y responsabilidad',
    paragraphs: ['Trabajamos para mantener información correcta y un servicio disponible, pero pueden existir errores, interrupciones o contenidos desactualizados. En la medida permitida por la legislación aplicable, MAN-SER no será responsable por daños indirectos derivados exclusivamente del uso o imposibilidad de uso de este sitio.'],
  },
  {
    id: 'legislacion', number: '08', title: 'Legislación aplicable',
    paragraphs: ['Estos términos se interpretan conforme a las leyes de la República Argentina. Cualquier controversia se procurará resolver primero de buena fe y, de resultar necesario, ante la jurisdicción competente que corresponda conforme a la normativa aplicable.'],
  },
  {
    id: 'contacto', number: '09', title: 'Contacto y modificaciones',
    paragraphs: ['MAN-SER puede modificar estos términos cuando resulte necesario. La versión vigente se identifica mediante la fecha indicada al inicio. Las consultas pueden dirigirse a man-ser@man-ser.com.ar.'],
  },
]

export const cookieSections: LegalSection[] = [
  {
    id: 'que-son', number: '01', title: 'Qué son las cookies',
    paragraphs: ['Las cookies son pequeños archivos que un sitio o servicio web puede almacenar en el dispositivo para recordar información, mantener funciones, medir rendimiento o reconocer determinadas preferencias. Tecnologías equivalentes pueden cumplir objetivos similares.'],
  },
  {
    id: 'uso-actual', number: '02', title: 'Uso actual en este sitio',
    paragraphs: ['El sitio de MAN-SER no instala actualmente cookies propias con fines publicitarios, de perfilado ni de analítica de marketing. Las funciones esenciales de navegación no dependen de la creación de una cuenta ni de cookies de seguimiento.'],
    note: 'Si en el futuro incorporamos medición o preferencias no esenciales, esta política se actualizará y se implementarán los controles que correspondan.',
  },
  {
    id: 'tecnicas', number: '03', title: 'Tecnologías estrictamente necesarias',
    paragraphs: ['La infraestructura técnica puede utilizar mecanismos temporales indispensables para entregar el sitio, proteger el formulario contra abusos, balancear tráfico o mantener la seguridad. Estos mecanismos no se utilizan para publicidad conductual.'],
  },
  {
    id: 'terceros', number: '04', title: 'Contenido de terceros',
    paragraphs: ['La página de Contacto integra Google Maps. Cuando el mapa se carga, Google puede establecer cookies o recibir datos técnicos de acuerdo con su propia configuración y política de privacidad. MAN-SER no controla esas tecnologías. También pueden aplicarse políticas externas al abrir Instagram, Google Maps u otros enlaces fuera del sitio.'],
  },
  {
    id: 'control', number: '05', title: 'Cómo controlar las cookies',
    paragraphs: ['La mayoría de los navegadores permite consultar, bloquear o eliminar cookies desde su configuración. Bloquear tecnologías estrictamente necesarias o contenido de terceros puede impedir que algunas funciones se muestren correctamente.'],
    bullets: ['Revise la sección Privacidad o Cookies de su navegador.', 'Elimine datos almacenados para este dominio cuando lo desee.', 'Bloquee cookies de terceros si prefiere que contenidos externos no las utilicen.'],
  },
  {
    id: 'cambios', number: '06', title: 'Cambios en esta política',
    paragraphs: ['Esta política puede cambiar si se incorporan nuevas herramientas o si se modifican los requisitos aplicables. Publicaremos aquí la versión vigente y su fecha de actualización.'],
  },
  {
    id: 'contacto', number: '07', title: 'Consultas',
    paragraphs: ['Para consultar sobre el uso de cookies o tecnologías similares puede escribir a man-ser@man-ser.com.ar o comunicarse con MAN-SER en 2 de Septiembre 4724, Córdoba, Argentina.'],
  },
]
