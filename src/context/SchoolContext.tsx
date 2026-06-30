import React, { createContext, useContext, useState, ReactNode } from 'react';

// Tipos
export interface Course {
  id: string;
  name: string; // Ej: "101", "A", "Robles"
}

export interface Grade {
  id: string;
  name: string; // Ej: "Primero", "Grado 1", "Sexto"
  courses: Course[];
}

export interface Level {
  id: string;
  name: string; // Ej: "Primaria", "Bachillerato", "Preescolar"
  grades: Grade[];
}

interface SchoolContextType {
  levels: Level[];
  addLevel: (name: string) => void;
  addGrade: (levelId: string, name: string) => void;
  addCourse: (levelId: string, gradeId: string, name: string) => void;
  deleteItem: (type: 'level' | 'grade' | 'course', ids: { levelId?: string, gradeId?: string, courseId?: string }) => void;
}

const SchoolContext = createContext<SchoolContextType | undefined>(undefined);

const initialLevels: Level[] = [
  {
    id: 'l1',
    name: 'Bachillerato',
    grades: [
      { 
        id: 'g6', 
        name: 'Sexto', 
        courses: [{ id: 'c601', name: '601' }, { id: 'c602', name: '602' }] 
      },
      { 
        id: 'g11', 
        name: 'Undécimo', 
        courses: [{ id: 'c1101', name: '1101' }] 
      }
    ]
  },
  {
    id: 'l2',
    name: 'Primaria',
    grades: [
      {
        id: 'g1',
        name: 'Primero',
        courses: [{ id: 'c1a', name: '1A' }, { id: 'c1b', name: '1B' }]
      }
    ]
  }
];

export function SchoolProvider({ children }: { children: ReactNode }) {
  const [levels, setLevels] = useState<Level[]>(initialLevels);

  const addLevel = (name: string) => {
    setLevels([...levels, { id: Math.random().toString(), name, grades: [] }]);
  };

  const addGrade = (levelId: string, name: string) => {
    setLevels(levels.map(l => {
      if (l.id === levelId) {
        return { ...l, grades: [...l.grades, { id: Math.random().toString(), name, courses: [] }] };
      }
      return l;
    }));
  };

  const addCourse = (levelId: string, gradeId: string, name: string) => {
    setLevels(levels.map(l => {
      if (l.id === levelId) {
        const updatedGrades = l.grades.map(g => {
          if (g.id === gradeId) {
            return { ...g, courses: [...g.courses, { id: Math.random().toString(), name }] };
          }
          return g;
        });
        return { ...l, grades: updatedGrades };
      }
      return l;
    }));
  };

  const deleteItem = (type: 'level' | 'grade' | 'course', ids: { levelId?: string, gradeId?: string, courseId?: string }) => {
     // Implementación básica de borrado
     if (type === 'level' && ids.levelId) {
         setLevels(levels.filter(l => l.id !== ids.levelId));
     } else if (type === 'grade' && ids.levelId && ids.gradeId) {
         setLevels(levels.map(l => {
             if (l.id === ids.levelId) {
                 return { ...l, grades: l.grades.filter(g => g.id !== ids.gradeId) };
             }
             return l;
         }));
     } else if (type === 'course' && ids.levelId && ids.gradeId && ids.courseId) {
        setLevels(levels.map(l => {
            if (l.id === ids.levelId) {
                const updatedGrades = l.grades.map(g => {
                    if (g.id === ids.gradeId) {
                        return { ...g, courses: g.courses.filter(c => c.id !== ids.courseId) };
                    }
                    return g;
                });
                return { ...l, grades: updatedGrades };
            }
            return l;
        }));
     }
  };

  return (
    <SchoolContext.Provider value={{ levels, addLevel, addGrade, addCourse, deleteItem }}>
      {children}
    </SchoolContext.Provider>
  );
}

export function useSchool() {
  const context = useContext(SchoolContext);
  if (context === undefined) {
    throw new Error('useSchool must be used within a SchoolProvider');
  }
  return context;
}
