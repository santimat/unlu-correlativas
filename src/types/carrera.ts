export interface EnlaceNota {
  titulo: string;
  url: string;
}

export interface Nota {
  texto: string;
  enlaces?: EnlaceNota[];
  contacto?: string;
}

export interface Materia {
  codigo: string | null;
  nombre: string;
  correlativas: string[];
  requisitoEspecial: string | null;
  requisitoCuatrimestre?: number | 'all';
  hsSemanales: number | null;
  hsTotales: number | null;
  notas: number[];
}

export interface Cuatrimestre {
  numero: number;
  materias: Materia[];
}

export interface Tramo {
  id: string;
  titulo: string;
  cuatrimestres: Cuatrimestre[];
  requisitosTitulo: Materia[];
}

export interface Carrera {
  id: string;
  nombre: string;
  competenciasBasicas: Materia[];
  tramos: Tramo[];
  notas: Record<string, Nota>;
}
