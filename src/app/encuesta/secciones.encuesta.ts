import { SeccionEncuesta } from './pregunta.model';

const ESCALA_1_5 = ['1', '2', '3', '4', '5'];

export const SECCIONES_ENCUESTA: SeccionEncuesta[] = [
  {
    numero: 1,
    titulo: 'Datos sociodemográficos',
    descripcion: 'Comparta información general sobre su actividad y ubicación. No solicitaremos su nombre.',
    preguntas: [
      { id: 'edad', numero: 1, texto: '¿Cuál es su edad?', tipo: 'numero', requerida: true, minimo: 18, maximo: 120, ayuda: 'Ingrese su edad en años cumplidos.' },
      { id: 'genero', numero: 2, texto: '¿Con qué género se identifica?', tipo: 'opcion_unica', requerida: true, opciones: ['Hombre', 'Mujer', 'Otro', 'Prefiero no responder'], permiteOtro: true },
      { id: 'nivelEducativo', numero: 3, texto: '¿Cuál es su nivel educativo?', tipo: 'opcion_unica', requerida: true, opciones: ['Primaria', 'Secundaria', 'Bachillerato', 'Superior', 'Ninguno'] },
      { id: 'actividadPrincipal', numero: 4, texto: '¿Cuál es su actividad principal?', tipo: 'opcion_unica', requerida: true, opciones: ['Agricultura', 'Ganadería', 'Comercio', 'Otra'], permiteOtro: true },
      { id: 'extensionTierra', numero: 5, texto: '¿Cuál es la extensión aproximada de tierra cultivada?', tipo: 'opcion_unica', requerida: true, opciones: ['Menos de 5 hectáreas', 'De 5 a 20 hectáreas', 'Más de 20 hectáreas'] },
      { id: 'estado', numero: '6a', texto: '¿En qué estado se encuentra su unidad de producción?', tipo: 'opcion_unica', requerida: true, opciones: ['Aguascalientes', 'Baja California', 'Baja California Sur', 'Campeche', 'Chiapas', 'Chihuahua', 'Ciudad de México', 'Coahuila', 'Colima', 'Durango', 'Estado de México', 'Guanajuato', 'Guerrero', 'Hidalgo', 'Jalisco', 'Michoacán', 'Morelos', 'Nayarit', 'Nuevo León', 'Oaxaca', 'Puebla', 'Querétaro', 'Quintana Roo', 'San Luis Potosí', 'Sinaloa', 'Sonora', 'Tabasco', 'Tamaulipas', 'Tlaxcala', 'Veracruz', 'Yucatán', 'Zacatecas'] },
      { id: 'municipio', numero: '6b', texto: '¿En qué municipio se encuentra su unidad de producción?', tipo: 'texto', requerida: true },
      { id: 'localidad', numero: '6c', texto: 'Localidad o ejido de la unidad de producción', tipo: 'texto', requerida: false, ayuda: 'Este dato es opcional.' },
      { id: 'tipoProductor', numero: 7, texto: '¿Con cuál de las siguientes opciones se identifica?', tipo: 'opcion_unica', requerida: true, opciones: ['Pequeño agricultor', 'Mediano agricultor', 'Agricultor de autoconsumo', 'Ganadero', 'Otro'], permiteOtro: true }
    ]
  },
  {
    numero: 2,
    titulo: 'Experiencia con subsidios',
    preguntas: [
      { id: 'recibioSubsidios', numero: 8, texto: '¿Ha recibido subsidios agrícolas en los últimos 5 años?', tipo: 'opcion_unica', requerida: true, opciones: ['Sí', 'No'] },
      { id: 'tiposSubsidio', numero: 9, texto: '¿Qué tipos de subsidio ha recibido? Puede seleccionar más de uno.', tipo: 'opcion_multiple', requerida: true, opciones: ['Fertilizantes', 'Semillas', 'Apoyo económico directo', 'Maquinaria', 'Otro'], permiteOtro: true, condicion: { preguntaId: 'recibioSubsidios', valores: ['Sí'] } },
      { id: 'subsidiosProductividad', numero: 10, texto: 'Los subsidios han mejorado su productividad.', tipo: 'escala', requerida: true, opciones: ESCALA_1_5, etiquetaMinimo: 'Totalmente en desacuerdo', etiquetaMaximo: 'Totalmente de acuerdo', condicion: { preguntaId: 'recibioSubsidios', valores: ['Sí'] } },
      { id: 'facilidadSubsidios', numero: 11, texto: '¿Qué tan fácil o difícil le resulta el proceso para obtener subsidios?', tipo: 'escala', requerida: true, opciones: ESCALA_1_5, etiquetaMinimo: 'Muy difícil', etiquetaMaximo: 'Muy fácil', condicion: { preguntaId: 'recibioSubsidios', valores: ['Sí'] } }
    ]
  },
  {
    numero: 3,
    titulo: 'Impacto socioeconómico',
    preguntas: [
      { id: 'mejoraIngreso', numero: 12, texto: '¿Los subsidios han contribuido a mejorar su ingreso familiar?', tipo: 'opcion_unica', requerida: true, opciones: ['Sí', 'No', 'Parcialmente', 'No aplica'] },
      { id: 'beneficioGrandes', numero: 13, texto: 'Los subsidios benefician más a grandes productores que a pequeños agricultores.', tipo: 'escala', requerida: true, opciones: ESCALA_1_5, etiquetaMinimo: 'Totalmente en desacuerdo', etiquetaMaximo: 'Totalmente de acuerdo' },
      { id: 'cambiosRiqueza', numero: 14, texto: '¿Ha observado cambios en la distribución de la riqueza en su comunidad a raíz de los subsidios?', tipo: 'opcion_unica', requerida: true, opciones: ['Sí', 'No', 'No sabe'] },
      { id: 'politicasValores', numero: 15, texto: '¿Cree que las políticas hídricas actuales respetan los valores culturales de su comunidad? Explique por qué.', tipo: 'texto_largo', requerida: true },
      { id: 'importanciaAguaCultura', numero: 16, texto: '¿Qué importancia tiene el agua para preservar las tradiciones y la cohesión social de su comunidad?', tipo: 'escala', requerida: true, opciones: ESCALA_1_5, etiquetaMinimo: 'Nada importante', etiquetaMaximo: 'Muy importante' },
      { id: 'migracion', numero: 17, texto: '¿Algún miembro de su hogar o comunidad cercana ha tenido que migrar en los últimos 5 años debido a la falta de agua o baja productividad del suelo?', tipo: 'opcion_unica', requerida: true, opciones: ['Sí, un familiar directo', 'Sí, personas de la comunidad', 'No'] },
      { id: 'crisisMotivoMigracion', numero: 18, texto: '¿Qué tanto considera que la crisis hídrica es el motivo principal de la migración en su zona?', tipo: 'escala', requerida: true, opciones: ESCALA_1_5, etiquetaMinimo: 'Nada influyente', etiquetaMaximo: 'Motivo principal' }
    ]
  },
  {
    numero: 4,
    titulo: 'Agua y sostenibilidad',
    preguntas: [
      { id: 'fuenteAgua', numero: 19, texto: '¿Cuál es la fuente principal de agua para la producción agrícola?', tipo: 'opcion_unica', requerida: true, opciones: ['Pozos', 'Riego superficial', 'Agua de lluvia', 'Suministro municipal', 'Otro'], permiteOtro: true },
      { id: 'disminucionAgua', numero: 20, texto: '¿Ha notado disminución en la disponibilidad de agua en los últimos años?', tipo: 'opcion_unica', requerida: true, opciones: ['Sí', 'No'] },
      { id: 'subsidiosConsumoAgua', numero: 21, texto: 'Los subsidios incentivan prácticas que aumentan el consumo de agua.', tipo: 'escala', requerida: true, opciones: ESCALA_1_5, etiquetaMinimo: 'Totalmente en desacuerdo', etiquetaMaximo: 'Totalmente de acuerdo' },
      { id: 'concienciaCrisis', numero: 22, texto: '¿Cuál es su nivel de conciencia sobre la crisis hídrica en su región?', tipo: 'escala', requerida: true, opciones: ESCALA_1_5, etiquetaMinimo: 'Nada consciente', etiquetaMaximo: 'Muy consciente' },
      { id: 'limitarCultivos', numero: 23, texto: '¿Apoyaría reformas que limiten el uso del agua para ciertos cultivos?', tipo: 'opcion_unica', requerida: true, opciones: ['Sí', 'No', 'No está seguro'] },
      { id: 'cambiosGestionAgua', numero: 24, texto: '¿Qué cambios le gustaría ver en las políticas de gestión del agua?', tipo: 'texto_largo', requerida: true },
      { id: 'compartirAgua', numero: '25a', texto: '¿Cree que es importante compartir los recursos hídricos entre generaciones?', tipo: 'opcion_unica', requerida: true, opciones: ['Sí', 'No'] },
      { id: 'compartirAguaPorque', numero: '25b', texto: '¿Por qué?', tipo: 'texto_largo', requerida: true },
      { id: 'comentarioPoliticas', numero: 26, texto: 'Comentario o sugerencia adicional sobre las políticas hídricas y agrícolas', tipo: 'texto_largo', requerida: false }
    ]
  },
  {
    numero: 5,
    titulo: 'Salud del suelo y servicios ecosistémicos',
    preguntas: [
      { id: 'analisisSuelo', numero: 27, texto: '¿Ha realizado algún análisis de laboratorio químico o físico de su suelo en los últimos 3 años?', tipo: 'opcion_unica', requerida: true, opciones: ['Sí', 'No'] },
      { id: 'problemasTierra', numero: 28, texto: '¿Qué problemas técnicos observa con mayor frecuencia en su tierra? Puede seleccionar más de uno.', tipo: 'opcion_multiple', requerida: true, opciones: ['Erosión', 'Salinización', 'Compactación', 'Ninguno'] },
      { id: 'estadoSuelo', numero: 29, texto: '¿Cómo describiría el estado del suelo en su comunidad?', tipo: 'opcion_unica', requerida: true, opciones: ['Muy sano', 'Sano', 'Degradado', 'Muy degradado'] },
      { id: 'cambiosFertilidad', numero: 30, texto: '¿Ha observado cambios en la fertilidad o productividad del suelo en los últimos años?', tipo: 'opcion_unica', requerida: true, opciones: ['Sí', 'No'] },
      { id: 'conservacionSuelo', numero: 31, texto: '¿Practica métodos de conservación del suelo?', tipo: 'opcion_unica', requerida: true, opciones: ['Sí', 'No'] },
      { id: 'degradacionSuelo', numero: 32, texto: '¿Conoce algún problema de degradación del suelo que afecte a su tierra?', tipo: 'opcion_unica', requerida: true, opciones: ['Sí', 'No'] },
      { id: 'pagosEcosistemicos', numero: 33, texto: '¿Recibe pagos o apoyo por servicios ecosistémicos en su zona?', tipo: 'opcion_unica', requerida: true, opciones: ['Sí', 'No'] },
      { id: 'importanciaServicios', numero: 34, texto: '¿Qué importancia tienen los servicios ecosistémicos para sus prácticas agrícolas y el bienestar de la comunidad?', tipo: 'opcion_unica', requerida: true, opciones: ['Muy importante', 'Importante', 'Poco importante', 'Nada importante'] },
      { id: 'apoyoPagosServicios', numero: 35, texto: '¿Apoyaría políticas que promuevan pagos por servicios ecosistémicos o programas de conservación?', tipo: 'opcion_unica', requerida: true, opciones: ['Sí', 'No'] },
      { id: 'comentarioSuelo', numero: 36, texto: 'Comentario adicional sobre la salud del suelo o los servicios ecosistémicos', tipo: 'texto_largo', requerida: false }
    ]
  },
  {
    numero: 6,
    titulo: 'Identidad cultural y soberanía alimentaria',
    preguntas: [
      { id: 'practicasTradicionales', numero: 37, texto: '¿Qué importancia tiene mantener las prácticas agrícolas tradicionales?', tipo: 'escala', requerida: true, opciones: ESCALA_1_5, etiquetaMinimo: 'Nada importante', etiquetaMaximo: 'Muy importante' },
      { id: 'subsidiosIdentidad', numero: 38, texto: '¿Los subsidios actuales apoyan la preservación de la identidad cultural agrícola?', tipo: 'opcion_unica', requerida: true, opciones: ['Sí', 'No', 'No sabe'] },
      { id: 'soberaniaAlimentaria', numero: 39, texto: '¿Qué tan relevante es que las políticas públicas fortalezcan la soberanía alimentaria nacional?', tipo: 'escala', requerida: true, opciones: ESCALA_1_5, etiquetaMinimo: 'Nada relevante', etiquetaMaximo: 'Muy relevante' }
    ]
  },
  {
    numero: 7,
    titulo: 'Percepciones éticas y de justicia',
    preguntas: [
      { id: 'prioridadRegeneracion', numero: 40, texto: '¿Estaría de acuerdo en que los subsidios se otorguen prioritariamente a quienes demuestren prácticas de regeneración de suelo y ahorro de agua?', tipo: 'opcion_unica', requerida: true, opciones: ['Totalmente de acuerdo', 'De acuerdo', 'En desacuerdo'] },
      { id: 'prioridadLegalAgua', numero: 41, texto: '¿El acceso al agua para consumo humano y soberanía alimentaria debe tener prioridad legal sobre el uso industrial o de agroexportación?', tipo: 'opcion_unica', requerida: true, opciones: ['Sí', 'No'] },
      { id: 'distribucionJusta', numero: 42, texto: '¿Qué tan justa considera la distribución de subsidios?', tipo: 'escala', requerida: true, opciones: ESCALA_1_5, etiquetaMinimo: 'Muy injusta', etiquetaMaximo: 'Muy justa' },
      { id: 'priorizarAccesoAgua', numero: 43, texto: 'Las políticas de subsidios deberían priorizar el acceso equitativo al agua.', tipo: 'escala', requerida: true, opciones: ESCALA_1_5, etiquetaMinimo: 'Totalmente en desacuerdo', etiquetaMaximo: 'Totalmente de acuerdo' },
      { id: 'equidadIntergeneracional', numero: 44, texto: '¿Qué importancia tiene considerar la equidad intergeneracional en las políticas agrícolas?', tipo: 'escala', requerida: true, opciones: ESCALA_1_5, etiquetaMinimo: 'Nada importante', etiquetaMaximo: 'Muy importante' }
    ]
  },
  {
    numero: 8,
    titulo: 'Canales de participación',
    preguntas: [
      { id: 'canalPreferido', numero: 45, texto: '¿Cómo prefiere expresar sus opiniones?', tipo: 'opcion_unica', requerida: true, opciones: ['Encuestas presenciales', 'Encuestas digitales'] },
      { id: 'forosComunitarios', numero: 46, texto: '¿Qué tan dispuesto estaría a participar en foros comunitarios sobre políticas de subsidios?', tipo: 'escala', requerida: true, opciones: ESCALA_1_5, etiquetaMinimo: 'Nada dispuesto', etiquetaMaximo: 'Muy dispuesto' }
    ]
  },
  {
    numero: 9,
    titulo: 'Propuestas finales',
    descripcion: 'Para concluir, comparta sus propuestas con sus propias palabras.',
    preguntas: [
      { id: 'cambiosSubsidios', numero: 47, texto: '¿Qué cambios propondría en los subsidios agrícolas para que sean más justos y sostenibles?', tipo: 'texto_largo', requerida: true },
      { id: 'equilibrioProduccionAgua', numero: 48, texto: '¿Cómo cree que deberían equilibrarse las necesidades de producción con la conservación del agua?', tipo: 'texto_largo', requerida: true }
    ]
  }
];
