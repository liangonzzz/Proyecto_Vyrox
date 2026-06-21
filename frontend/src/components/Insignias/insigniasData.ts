export interface Insignia {
  id: number;
  nombre: string;
  descripcion: string;
  comoLograr: string;
  imagen: string;
  ganada: boolean;
}

export const insigniasData: Insignia[] = [
  { id: 1,  nombre: 'Primera sesión',      descripcion: 'Completaste tu primer entrenamiento',                   comoLograr: 'Registra tu primera sesión de entrenamiento',              imagen: '/src/assets/images/insignias/isi13.png', ganada: true },
  { id: 2,  nombre: 'Foto del antes',      descripcion: 'Subiste tu primera foto de progreso',                   comoLograr: 'Sube una foto en la sección de progreso',                  imagen: '/src/assets/images/insignias/isi1.png',  ganada: false },
  { id: 3,  nombre: 'Racha de 7',          descripcion: 'Completaste tu primera semana de entrenamiento',        comoLograr: 'Entrena 7 días seguidos sin fallar',                       imagen: '/src/assets/images/insignias/isi3.png',  ganada: false },
  { id: 4,  nombre: 'Racha de 30',         descripcion: 'Completaste tu primer mes de entrenamiento',            comoLograr: 'Entrena 30 días seguidos sin fallar',                      imagen: '/src/assets/images/insignias/isi6.png',  ganada: true },
  { id: 5,  nombre: '50 sesiones',         descripcion: 'Completaste 50 sesiones',                               comoLograr: 'Registra 50 sesiones de entrenamiento',                    imagen: '/src/assets/images/insignias/isi8.png',  ganada: false },
  { id: 6,  nombre: '100 sesiones',        descripcion: 'Completaste 100 sesiones de entrenamiento',             comoLograr: 'Registra 100 sesiones de entrenamiento',                   imagen: '/src/assets/images/insignias/isi7.png',  ganada: false },
  { id: 7,  nombre: 'Brazos de hierro',    descripcion: 'Completaste 20 sesiones de brazos',                     comoLograr: 'Entrena brazos en 20 sesiones distintas',                  imagen: '/src/assets/images/insignias/isi14.png', ganada: false },
  { id: 8,  nombre: 'Corazón de acero',    descripcion: 'Completaste 20 sesiones de cardio',                     comoLograr: 'Realiza 20 sesiones de cardio',                            imagen: '/src/assets/images/insignias/isi2.png',  ganada: true },
  { id: 9,  nombre: 'Espalda de concreto', descripcion: 'Completaste 20 sesiones de espalda',                    comoLograr: 'Entrena espalda en 20 sesiones distintas',                 imagen: '/src/assets/images/insignias/isi16.png', ganada: false },
  { id: 10, nombre: 'Hombros de titanio',  descripcion: 'Completaste 20 sesiones de hombros',                    comoLograr: 'Entrena hombros en 20 sesiones distintas',                 imagen: '/src/assets/images/insignias/isi9.png',  ganada: false },
  { id: 11, nombre: 'Maestro de piernas',  descripcion: 'Completaste 20 sesiones de piernas',                    comoLograr: 'Entrena piernas en 20 sesiones distintas',                 imagen: '/src/assets/images/insignias/isi12.png', ganada: false },
  { id: 12, nombre: 'Rey del pecho',       descripcion: '20 sesiones de pecho',                                  comoLograr: 'Entrena pecho en 20 sesiones distintas',                   imagen: '/src/assets/images/insignias/isi11.png', ganada: false },
  { id: 13, nombre: 'Maestro de hábitos',  descripcion: 'Entrenaste durante 60 días consecutivos',               comoLograr: 'Mantén una racha de 60 días seguidos',                     imagen: '/src/assets/images/insignias/isi15.png', ganada: false },
  { id: 14, nombre: 'Nunca rendirse',      descripcion: 'Completaste una racha de 69 días',                      comoLograr: 'Mantén una racha de 69 días seguidos',                     imagen: '/src/assets/images/insignias/isi4.png',  ganada: false },
  { id: 15, nombre: 'Levantador élite',    descripcion: 'Moviste más de 100.000 kg acumulados',                  comoLograr: 'Acumula 100.000 kg en el total de tus entrenamientos',     imagen: '/src/assets/images/insignias/isi10.png', ganada: false },
  { id: 16, nombre: 'Modo Dios',           descripcion: 'Alcanzaste una racha de 180 días',                      comoLograr: 'Mantén una racha de 180 días seguidos sin fallar',         imagen: '/src/assets/images/insignias/isi5.png',  ganada: false },
];