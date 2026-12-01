export type CategoriaCalendario =
  | 'cursada'
  | 'examenes'
  | 'inscripciones'
  | 'talleres'
  | 'tramites'
  | 'receso';

export interface RangoFecha {
  inicio: string;
  fin: string | null;
}

export interface EventoCalendario {
  id: string;
  actividad: string;
  fechasTexto: string;
  categoria: CategoriaCalendario;
  destacado?: boolean;
  rangos: RangoFecha[];
}

export interface CalendarioAcademico {
  anio: number;
  titulo: string;
  eventos: EventoCalendario[];
}
