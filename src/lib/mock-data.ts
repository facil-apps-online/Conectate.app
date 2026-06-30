export interface Student {
  id: string;
  name: string;
  grade: string;
  course: string;
  parentName: string;
  parentEmail: string;
  photoUrl?: string; // Nuevo
}

export interface Staff {
  id: string;
  name: string;
  role: 'Docente' | 'Administrativo' | 'Directivo';
  specialty?: string;
  email: string;
}

export interface EducationLevel {
  id: string;
  name: string;
  grades: string[];
}

export interface Communication {
  id: string;
  title: string;
  type: 'Circular Institucional' | 'Citación a Orientación' | 'Comunicado de Rectoría' | 'Agenda' | 'Extraordinario'; // Tipos actualizados
  date: string;
  content: string;
  requiresSignature: boolean;
  status: 'Enviado' | 'Firmado' | 'Leido' | 'Pendiente';
  recipient: string;
  hasAttachment?: boolean; // Nuevo
}

export interface SchoolEvent {
  id: string;
  title: string;
  date: string;
  type: 'Academico' | 'Festivo' | 'Evento' | 'Pago';
  description: string;
}

// --- NUEVOS TIPOS ---

export interface Subject {
  id: string;
  name: string;
  teacher: string;
  currentGrade: number; // 0-5 o 0-100
  absences: number;
}

export interface Task {
  id: string;
  title: string;
  subjectId: string;
  subjectName: string;
  dueDate: string;
  status: 'Pendiente' | 'Entregado' | 'Calificado' | 'Vencido';
  type: 'Tarea' | 'Evaluación' | 'Proyecto';
}

export interface ObserverEntry {
  id: string;
  date: string;
  type: 'Disciplina' | 'Psicología' | 'Enfermería' | 'Felicitación' | 'Académico';
  title: string;
  description: string;
  author: string;
  severity?: 'Baja' | 'Media' | 'Alta';
}

export interface FinancialRecord {
  id: string;
  concept: string; // Ej: "Pensión Febrero", "Seguro Estudiantil"
  amount: number;
  dueDate: string;
  status: 'Pagado' | 'Pendiente' | 'Vencido';
  paymentDate?: string;
}

// --- DATOS MOCK ---

export const mockStudents: Student[] = [
  { id: '1', name: 'Juan Pérez', grade: '5°', course: 'A', parentName: 'Carlos Pérez', parentEmail: 'carlos@example.com' },
  { id: '2', name: 'Maria Gonzalez', grade: '5°', course: 'A', parentName: 'Ana Gonzalez', parentEmail: 'ana@example.com' },
  { id: '3', name: 'Pedro Rodriguez', grade: '11°', course: 'B', parentName: 'Luis Rodriguez', parentEmail: 'luis@example.com' },
];

export const mockStaff: Staff[] = [
  { id: 's1', name: 'Marta Lucía', role: 'Docente', specialty: 'Matemáticas', email: 'marta@colegio.edu' },
  { id: 's2', name: 'Roberto Gómez', role: 'Administrativo', specialty: 'Secretaría', email: 'roberto@colegio.edu' },
  { id: 's3', name: 'Elena Torres', role: 'Directivo', specialty: 'Rectoría', email: 'elena@colegio.edu' },
];

export const mockLevels: EducationLevel[] = [
  { id: 'l1', name: 'Primaria', grades: ['1°', '2°', '3°', '4°', '5°'] },
  { id: 'l2', name: 'Bachillerato', grades: ['6°', '7°', '8°', '9°', '10°', '11°'] },
];

export const mockCommunications: Communication[] = [
  {
    id: '1',
    title: 'Inicio de Actividades Extracurriculares',
    type: 'Circular Institucional',
    date: '2026-01-20',
    content: 'Informamos que las inscripciones para deportes y artes están abiertas.',
    requiresSignature: true,
    status: 'Pendiente',
    recipient: 'Todo el Colegio',
    hasAttachment: true
  },
  {
    id: '2',
    title: 'Seguimiento Psicológico',
    type: 'Citación a Orientación',
    date: '2026-01-22',
    content: 'Se requiere su presencia para seguimiento rutinario.',
    requiresSignature: true,
    status: 'Enviado',
    recipient: 'Juan Pérez'
  }
];

export const mockEvents: SchoolEvent[] = [
  { id: 'e1', title: 'Inicio de Clases', date: '2026-01-19', type: 'Academico', description: 'Primer día oficial del año escolar.' },
  { id: 'e2', title: 'Día de la Familia', date: '2026-02-15', type: 'Evento', description: 'Integración en la sede campestre.' },
  { id: 'e3', title: 'Corte Académico I Periodo', date: '2026-03-30', type: 'Academico', description: 'Cierre de notas del primer periodo.' },
];

export const mockSubjects: Subject[] = [
  { id: 'sub1', name: 'Matemáticas', teacher: 'Marta Lucía', currentGrade: 4.5, absences: 0 },
  { id: 'sub2', name: 'Ciencias Naturales', teacher: 'Alberto Ruiz', currentGrade: 3.8, absences: 1 },
  { id: 'sub3', name: 'Lenguaje', teacher: 'Sonia Bermúdez', currentGrade: 4.2, absences: 0 },
  { id: 'sub4', name: 'Inglés', teacher: 'John Smith', currentGrade: 4.8, absences: 0 },
];

export const mockTasks: Task[] = [
  { id: 't1', title: 'Taller de Álgebra', subjectId: 'sub1', subjectName: 'Matemáticas', dueDate: '2026-01-25', status: 'Pendiente', type: 'Tarea' },
  { id: 't2', title: 'Maqueta Sistema Solar', subjectId: 'sub2', subjectName: 'Ciencias Naturales', dueDate: '2026-02-01', status: 'Pendiente', type: 'Proyecto' },
  { id: 't3', title: 'Quiz Verbos Irregulares', subjectId: 'sub4', subjectName: 'Inglés', dueDate: '2026-01-28', status: 'Calificado', type: 'Evaluación' },
];

export const mockObserverEntries: ObserverEntry[] = [
  { id: 'obs1', date: '2026-01-15', type: 'Felicitación', title: 'Excelente Comportamiento', description: 'El estudiante demostró gran compañerismo ayudando a un compañero nuevo.', author: 'Marta Lucía (Director de Grupo)', severity: 'Baja' },
  { id: 'obs2', date: '2025-11-20', type: 'Enfermería', title: 'Dolor de Estómago', description: 'Se presentó a enfermería con dolor abdominal leve. Se administró reposo.', author: 'Enfermería Sede A', severity: 'Baja' },
  { id: 'obs3', date: '2025-10-05', type: 'Disciplina', title: 'Uso inadecuado de uniforme', description: 'No trajo la sudadera correspondiente al día de educación física.', author: 'Coord. Convivencia', severity: 'Media' },
];

export const mockFinancials: FinancialRecord[] = [
  { id: 'f1', concept: 'Matrícula 2026', amount: 1500000, dueDate: '2025-12-15', status: 'Pagado', paymentDate: '2025-12-10' },
  { id: 'f2', concept: 'Pensión Febrero 2026', amount: 450000, dueDate: '2026-02-05', status: 'Pendiente' },
  { id: 'f3', concept: 'Seguro Estudiantil', amount: 55000, dueDate: '2026-01-30', status: 'Pagado', paymentDate: '2026-01-15' },
];
