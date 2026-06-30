import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { mockSubjects, mockTasks } from "../lib/mock-data";
import { BookOpen, CheckCircle, Clock, AlertCircle } from "lucide-react";

export function Seguimiento() {
  const [activeTab, setActiveTab] = useState<'notas' | 'tareas'>('notas');

  // Función auxiliar para color de notas
  const getGradeColor = (grade: number) => {
    if (grade >= 4.5) return "text-green-600";
    if (grade >= 4.0) return "text-blue-600";
    if (grade >= 3.0) return "text-yellow-600";
    return "text-red-600";
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Seguimiento Académico</h2>
        <p className="text-muted-foreground">Progreso detallado del estudiante y agenda de tareas.</p>
      </div>

      {/* Tabs Personalizados */}
      <div className="flex space-x-1 rounded-xl bg-muted p-1">
        <button
          onClick={() => setActiveTab('notas')}
          className={`w-full rounded-lg py-2.5 text-sm font-medium leading-5 ring-white ring-opacity-60 ring-offset-2 ring-offset-blue-400 focus:outline-none focus:ring-2 ${
            activeTab === 'notas' ? 'bg-background shadow text-primary' : 'text-muted-foreground hover:bg-white/[0.12] hover:text-primary'
          }`}
        >
          Boletín de Notas
        </button>
        <button
          onClick={() => setActiveTab('tareas')}
          className={`w-full rounded-lg py-2.5 text-sm font-medium leading-5 ring-white ring-opacity-60 ring-offset-2 ring-offset-blue-400 focus:outline-none focus:ring-2 ${
            activeTab === 'tareas' ? 'bg-background shadow text-primary' : 'text-muted-foreground hover:bg-white/[0.12] hover:text-primary'
          }`}
        >
          Agenda de Tareas
        </button>
      </div>

      {/* Contenido Notas */}
      {activeTab === 'notas' && (
        <div className="grid gap-6 md:grid-cols-2">
          {mockSubjects.map((subject) => (
            <Card key={subject.id}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-base font-semibold">{subject.name}</CardTitle>
                <BookOpen className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="mt-2 flex items-baseline justify-between">
                  <span className="text-sm text-muted-foreground">Docente: {subject.teacher}</span>
                  <div className={`text-2xl font-bold ${getGradeColor(subject.currentGrade)}`}>
                    {subject.currentGrade.toFixed(1)}
                  </div>
                </div>
                {/* Progress bar simulated */}
                <div className="mt-4 h-2 w-full rounded-full bg-secondary">
                  <div 
                    className="h-2 rounded-full bg-primary" 
                    style={{ width: `${(subject.currentGrade / 5) * 100}%` }}
                  ></div>
                </div>
                <div className="mt-2 flex justify-between text-xs text-muted-foreground">
                  <span>Progreso Periodo</span>
                  <span>{subject.absences} Fallas</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Contenido Tareas */}
      {activeTab === 'tareas' && (
        <Card>
          <CardHeader>
            <CardTitle>Próximas Actividades</CardTitle>
            <CardDescription>Lista de entregables pendientes.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockTasks.map((task) => (
                <div key={task.id} className="flex items-start justify-between border-b pb-4 last:border-0 last:pb-0">
                  <div className="space-y-1">
                    <div className="font-medium leading-none flex items-center gap-2">
                      {task.title}
                      <Badge variant={task.type === 'Evaluación' ? 'destructive' : 'secondary'} className="text-[10px]">
                        {task.type}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{task.subjectName}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      {task.dueDate}
                    </div>
                    <Badge variant={task.status === 'Pendiente' ? 'outline' : 'default'} className={task.status === 'Pendiente' ? 'text-orange-600 border-orange-200 bg-orange-50' : ''}>
                      {task.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
