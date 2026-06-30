import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../components/ui/accordion";
import { useSchool, type Level, type Grade } from "../context/SchoolContext";
import { Plus, Trash2, BookOpen, Layers, GraduationCap } from "lucide-react";
import { toast } from "sonner";

export function Configuracion() {
  const { levels, addLevel, addGrade, addCourse, deleteItem } = useSchool();
  
  // States for new items
  const [newLevelName, setNewLevelName] = useState("");
  const [newGradeName, setNewGradeName] = useState("");
  const [newCourseName, setNewCourseName] = useState("");
  
  // Selection states for adding children
  const [selectedLevelId, setSelectedLevelId] = useState<string | null>(null);
  const [selectedGradeId, setSelectedGradeId] = useState<string | null>(null);

  const handleAddLevel = () => {
    if (!newLevelName) return;
    addLevel(newLevelName);
    setNewLevelName("");
    toast.success(`Nivel "${newLevelName}" creado correctamente.`);
  };

  const handleAddGrade = (levelId: string) => {
    if (!newGradeName) return;
    addGrade(levelId, newGradeName);
    setNewGradeName("");
    setSelectedLevelId(null);
    toast.success(`Grado "${newGradeName}" agregado.`);
  };

  const handleAddCourse = (levelId: string, gradeId: string) => {
    if (!newCourseName) return;
    addCourse(levelId, gradeId, newCourseName);
    setNewCourseName("");
    setSelectedGradeId(null);
    toast.success(`Curso "${newCourseName}" agregado.`);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-primary">Configuración Institucional</h2>
        <p className="text-muted-foreground">Define la estructura académica de tu colegio (Niveles, Grados y Cursos).</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Panel Izquierdo: Estructura */}
        <Card className="lg:col-span-2 border-primary/10 shadow-md">
          <CardHeader className="bg-muted/20 pb-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Layers className="h-5 w-5 text-primary" />
                <CardTitle>Estructura Académica</CardTitle>
              </div>
            </div>
            <CardDescription>Gestiona la jerarquía de niveles y grupos.</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            
            {/* Agregar Nivel */}
            <div className="flex gap-2 mb-6">
              <Input 
                placeholder="Nombre del Nivel (Ej: Preescolar)" 
                value={newLevelName}
                onChange={(e) => setNewLevelName(e.target.value)}
                className="max-w-sm"
              />
              <Button onClick={handleAddLevel} disabled={!newLevelName}>
                <Plus className="mr-2 h-4 w-4" /> Agregar Nivel
              </Button>
            </div>

            <Accordion type="single" collapsible className="w-full space-y-4">
              {levels.map((level) => (
                <AccordionItem key={level.id} value={level.id} className="border rounded-lg px-4 bg-card">
                  <AccordionTrigger className="hover:no-underline py-3">
                    <div className="flex items-center gap-3">
                      <GraduationCap className="h-5 w-5 text-primary" />
                      <span className="text-lg font-semibold">{level.name}</span>
                      <Badge variant="secondary" className="ml-2 text-xs">{level.grades.length} Grados</Badge>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pt-2 pb-4 space-y-4">
                    
                    {/* Lista de Grados */}
                    {level.grades.length === 0 ? (
                       <p className="text-sm text-muted-foreground italic pl-8">No hay grados registrados.</p>
                    ) : (
                       <div className="space-y-3 pl-4">
                         {level.grades.map((grade) => (
                           <div key={grade.id} className="border-l-2 border-muted pl-4 py-1">
                             <div className="flex items-center justify-between mb-2">
                               <div className="flex items-center gap-2">
                                 <span className="font-medium text-base">{grade.name}</span>
                                 <div className="flex flex-wrap gap-1 ml-4">
                                   {grade.courses.map((course) => (
                                     <Badge key={course.id} variant="outline" className="bg-background hover:bg-muted cursor-default">
                                       {course.name}
                                       <button 
                                         className="ml-1 text-muted-foreground hover:text-destructive"
                                         onClick={() => deleteItem('course', { levelId: level.id, gradeId: grade.id, courseId: course.id })}
                                       >
                                         &times;
                                       </button>
                                     </Badge>
                                   ))}
                                   
                                   {/* Botón + Curso */}
                                   {selectedGradeId === grade.id ? (
                                      <div className="flex items-center gap-1 animate-in slide-in-from-left-2 duration-200">
                                        <Input 
                                          className="h-6 w-20 text-xs" 
                                          placeholder="Ej: 601"
                                          value={newCourseName}
                                          onChange={(e) => setNewCourseName(e.target.value)}
                                          autoFocus
                                          onKeyDown={(e) => e.key === 'Enter' && handleAddCourse(level.id, grade.id)}
                                        />
                                        <Button size="icon" className="h-6 w-6" onClick={() => handleAddCourse(level.id, grade.id)}>
                                          <Plus className="h-3 w-3" />
                                        </Button>
                                        <Button size="icon" variant="ghost" className="h-6 w-6" onClick={() => setSelectedGradeId(null)}>
                                          <XIcon />
                                        </Button>
                                      </div>
                                   ) : (
                                      <Button 
                                        variant="ghost" 
                                        size="sm" 
                                        className="h-6 text-xs text-primary hover:text-primary hover:bg-primary/10"
                                        onClick={() => setSelectedGradeId(grade.id)}
                                      >
                                        <Plus className="mr-1 h-3 w-3" /> Curso
                                      </Button>
                                   )}
                                 </div>
                               </div>
                               <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive" onClick={() => deleteItem('grade', { levelId: level.id, gradeId: grade.id })}>
                                 <Trash2 className="h-4 w-4" />
                               </Button>
                             </div>
                           </div>
                         ))}
                       </div>
                    )}

                    {/* Agregar Grado Input */}
                    <div className="pl-4 mt-4 pt-4 border-t border-dashed">
                      {selectedLevelId === level.id ? (
                        <div className="flex gap-2 items-center animate-in fade-in zoom-in-95 duration-200">
                          <Input 
                            placeholder="Nombre del Grado (Ej: Séptimo)" 
                            value={newGradeName}
                            onChange={(e) => setNewGradeName(e.target.value)}
                            className="h-9"
                          />
                          <Button size="sm" onClick={() => handleAddGrade(level.id)}>Guardar</Button>
                          <Button size="sm" variant="ghost" onClick={() => setSelectedLevelId(null)}>Cancelar</Button>
                        </div>
                      ) : (
                        <Button variant="outline" size="sm" className="w-full border-dashed" onClick={() => setSelectedLevelId(level.id)}>
                          <Plus className="mr-2 h-4 w-4" /> Agregar Nuevo Grado
                        </Button>
                      )}
                    </div>

                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>

        {/* Panel Derecho: Info */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
               <CardTitle className="text-lg">Resumen</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
               <div className="flex justify-between items-center pb-2 border-b">
                 <span className="text-muted-foreground">Niveles Educativos</span>
                 <span className="font-bold text-xl">{levels.length}</span>
               </div>
               <div className="flex justify-between items-center pb-2 border-b">
                 <span className="text-muted-foreground">Grados Totales</span>
                 <span className="font-bold text-xl">{levels.reduce((acc, l) => acc + l.grades.length, 0)}</span>
               </div>
               <div className="flex justify-between items-center">
                 <span className="text-muted-foreground">Cursos Totales</span>
                 <span className="font-bold text-xl">{levels.reduce((acc, l) => acc + l.grades.reduce((accG, g) => accG + g.courses.length, 0), 0)}</span>
               </div>
            </CardContent>
          </Card>
          
          <Card className="bg-primary/5 border-primary/10">
            <CardHeader>
              <CardTitle className="text-lg text-primary">Ayuda</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              <p>
                Define primero los <strong>Niveles</strong> (Ej: Primaria). Luego agrega los <strong>Grados</strong> (Ej: Primero) y finalmente crea los <strong>Cursos</strong> o grupos específicos (Ej: 1A, 1B).
              </p>
              <p className="mt-2">
                Esta estructura se usará automáticamente en el módulo de comunicados para segmentar los envíos.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function XIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3 w-3"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
  )
}