export interface VotingCoordinates {
  lat: number;
  lng: number;
}

export interface VotingLocation {
  nombre: string;
  direccion: string;
  mesaSufragio: string;
  pabellon: string;
  aula: string;
  coordenadas: VotingCoordinates;
}

export interface MesaTraining {
  fecha: string;
  horario: string;
  modalidad: string;
  lugar: string;
}

export interface MesaInfo {
  numero: string;
  rol: string;
  horario: string;
  capacitaciones: MesaTraining[];
}

export interface UserProfile {
  dni: string;
  nombre: string;
  apellidos: string;
  edad: number;
  hasCompletedOnboarding: boolean;
  isMesaMember: boolean;
  votingLocation: VotingLocation;
  mesaInfo?: MesaInfo | null;
}
