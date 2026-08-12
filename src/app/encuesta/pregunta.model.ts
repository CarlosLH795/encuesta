export type TipoPregunta =
  | 'numero'
  | 'texto'
  | 'texto_largo'
  | 'opcion_unica'
  | 'opcion_multiple'
  | 'escala';

export interface CondicionPregunta {
  preguntaId: string;
  valores: unknown[];
}

export interface Pregunta {
  id: string;
  numero: number | string;
  texto: string;
  tipo: TipoPregunta;
  requerida: boolean;
  opciones?: string[];
  minimo?: number;
  maximo?: number;
  etiquetaMinimo?: string;
  etiquetaMaximo?: string;
  permiteOtro?: boolean;
  ayuda?: string;
  condicion?: CondicionPregunta;
}

export interface SeccionEncuesta {
  numero: number;
  titulo: string;
  descripcion?: string;
  preguntas: Pregunta[];
}

export interface RespuestaEncuesta {
  preguntaId: string;
  numero: number | string;
  pregunta: string;
  valor: string | number | string[];
  otro?: string;
}

export interface EnvioEncuesta {
  versionCuestionario: string;
  respuestas: RespuestaEncuesta[];
}
