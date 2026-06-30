import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { mockStudents, mockStaff } from "../lib/mock-data";
import { Search, UserPlus, GraduationCap, Briefcase } from "lucide-react";

export function Directorio() {
  const [tab, setTab] = useState<'alumnos' | 'personal'>('alumnos');
  const [search, setSearch] = useState("");

  const filteredStudents = mockStudents.filter(s => 
    s.name.toLowerCase().includes(search.toLowerCase()) || 
    s.grade.toLowerCase().includes(search.toLowerCase())
  );

  const filteredStaff = mockStaff.filter(s => 
    s.name.toLowerCase().includes(search.toLowerCase()) || 
    s.role.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Directorio</h2>
          <p className="text-muted-foreground">Gestión de alumnos, acudientes y personal del plantel.</p>
        </div>
        <Button>
          <UserPlus className="mr-2 h-4 w-4" /> Registrar Nuevo
        </Button>
      </div>

      <div className="flex border-b">
        <button
          onClick={() => setTab('alumnos')}
          className={`px-4 py-2 text-sm font-medium transition-colors border-b-2 ${tab === 'alumnos' ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground'}`}
        >
          Alumnos y Padres
        </button>
        <button
          onClick={() => setTab('personal')}
          className={`px-4 py-2 text-sm font-medium transition-colors border-b-2 ${tab === 'personal' ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground'}`}
        >
          Personal Docente y Admin
        </button>
      </div>

      <div className="relative">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input 
          placeholder={`Buscar en ${tab}...`} 
          className="pl-8" 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {tab === 'alumnos' ? (
          filteredStudents.map((student) => (
            <Card key={student.id} className="overflow-hidden">
              <CardHeader className="bg-muted/30 pb-4">
                <div className="flex justify-between items-start">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <GraduationCap className="h-5 w-5 text-primary" />
                  </div>
                  <Badge variant="outline">{student.grade}{student.course}</Badge>
                </div>
                <CardTitle className="text-lg mt-2">{student.name}</CardTitle>
              </CardHeader>
              <CardContent className="pt-4 space-y-2">
                <div className="text-sm">
                  <span className="text-muted-foreground">Acudiente:</span>
                  <p className="font-medium">{student.parentName}</p>
                </div>
                <div className="text-sm">
                  <span className="text-muted-foreground">Email:</span>
                  <p className="font-medium">{student.parentEmail}</p>
                </div>
                <Button variant="ghost" size="sm" className="w-full mt-2">Ver Ficha Completa</Button>
              </CardContent>
            </Card>
          ))
        ) : (
          filteredStaff.map((person) => (
            <Card key={person.id} className="overflow-hidden">
              <CardHeader className="bg-muted/30 pb-4">
                <div className="flex justify-between items-start">
                  <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                    <Briefcase className="h-5 w-5 text-blue-600" />
                  </div>
                  <Badge className={
                    person.role === 'Docente' ? 'bg-green-100 text-green-800' : 
                    person.role === 'Directivo' ? 'bg-purple-100 text-purple-800' : 'bg-gray-100 text-gray-800'
                  }>
                    {person.role}
                  </Badge>
                </div>
                <CardTitle className="text-lg mt-2">{person.name}</CardTitle>
              </CardHeader>
              <CardContent className="pt-4 space-y-2">
                <div className="text-sm">
                  <span className="text-muted-foreground">Especialidad/Área:</span>
                  <p className="font-medium">{person.specialty}</p>
                </div>
                <div className="text-sm">
                  <span className="text-muted-foreground">Contacto:</span>
                  <p className="font-medium">{person.email}</p>
                </div>
                <Button variant="ghost" size="sm" className="w-full mt-2">Asignar Cursos</Button>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
