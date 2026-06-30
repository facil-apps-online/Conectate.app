import { useState } from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetFooter } from "../components/ui/sheet";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../components/ui/accordion";
import { mockCommunications, type Communication } from "../lib/mock-data";
import { useSchool } from "../context/SchoolContext";
import { Plus, Search, Filter, Paperclip, Send, UserCheck, ChevronRight, Check } from "lucide-react";
import { toast } from "sonner";

export function Comunicados() {
  const { levels } = useSchool();
  const [comunicados, setComunicados] = useState<Communication[]>(mockCommunications);
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  // Wizard State
  const [step, setStep] = useState(1);
  const [selectedRecipients, setSelectedRecipients] = useState<string[]>([]);
  
  // Form Data
  const [newTitle, setNewTitle] = useState("");
  const [newType, setNewType] = useState<Communication['type']>('Circular Institucional');
  const [newContent, setNewContent] = useState("");
  const [requiresSign, setRequiresSign] = useState(false);

  const handleRecipientToggle = (id: string, name: string) => {
    // Simple logic: if selected, remove. if not, add.
    if (selectedRecipients.includes(name)) {
      setSelectedRecipients(selectedRecipients.filter(r => r !== name));
    } else {
      setSelectedRecipients([...selectedRecipients, name]);
    }
  };

  const handleSend = () => {
    const recipientLabel = selectedRecipients.length > 3 
      ? `${selectedRecipients.length} Destinatarios` 
      : selectedRecipients.join(", ");

    const newComm: Communication = {
      id: Math.random().toString(),
      title: newTitle,
      type: newType,
      date: new Date().toISOString().split('T')[0],
      content: newContent,
      requiresSignature: requiresSign,
      status: 'Enviado',
      recipient: recipientLabel || 'General',
      hasAttachment: false
    };

    setComunicados([newComm, ...comunicados]);
    setIsSheetOpen(false);
    toast.success("Comunicado enviado exitosamente");
    
    // Reset
    setTimeout(() => {
        setStep(1);
        setNewTitle("");
        setNewContent("");
        setSelectedRecipients([]);
        setRequiresSign(false);
    }, 500);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
           <h2 className="text-3xl font-bold tracking-tight text-primary">Comunicados</h2>
           <p className="text-muted-foreground">Gestiona la información oficial enviada a la comunidad.</p>
        </div>
        <Button onClick={() => setIsSheetOpen(true)} className="shadow-lg shadow-primary/20">
          <Plus className="mr-2 h-4 w-4" /> Nuevo Comunicado
        </Button>
      </div>

      {/* Sheet para Nuevo Comunicado */}
      <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
        <SheetContent className="w-full sm:max-w-xl overflow-y-auto">
          <SheetHeader className="mb-6">
            <SheetTitle>Redactar Comunicado</SheetTitle>
            <SheetDescription>
              Paso {step} de 2: {step === 1 ? "Selección de Audiencia" : "Contenido y Envío"}
            </SheetDescription>
            {/* Progress Bar */}
            <div className="h-1 w-full bg-muted mt-2 rounded-full overflow-hidden">
                <div className={`h-full bg-primary transition-all duration-300 ${step === 1 ? 'w-1/2' : 'w-full'}`} />
            </div>
          </SheetHeader>

          {step === 1 && (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
                <div>
                    <h3 className="text-sm font-medium mb-3">¿A quién va dirigido?</h3>
                    <div className="border rounded-lg overflow-hidden">
                        <Accordion type="multiple" className="w-full">
                            {/* Opción Todo el Colegio */}
                            <div className="flex items-center px-4 py-3 border-b hover:bg-muted/50 cursor-pointer" onClick={() => handleRecipientToggle('all', 'Todo el Colegio')}>
                                <div className={`h-4 w-4 rounded border mr-3 flex items-center justify-center ${selectedRecipients.includes('Todo el Colegio') ? 'bg-primary border-primary' : 'border-input'}`}>
                                    {selectedRecipients.includes('Todo el Colegio') && <Check className="h-3 w-3 text-primary-foreground" />}
                                </div>
                                <span className="font-medium">Todo el Colegio</span>
                            </div>

                            {/* Niveles Dinámicos del Contexto */}
                            {levels.map((level) => (
                                <AccordionItem key={level.id} value={level.id} className="border-b last:border-0">
                                    <AccordionTrigger className="px-4 hover:no-underline hover:bg-muted/30 py-3">
                                        <span className="text-sm font-medium">{level.name}</span>
                                    </AccordionTrigger>
                                    <AccordionContent className="bg-muted/10">
                                        {level.grades.map((grade) => (
                                            <div key={grade.id} className="pl-8 py-2">
                                                <div className="font-medium text-xs text-muted-foreground mb-2 uppercase tracking-wider">{grade.name}</div>
                                                <div className="flex flex-wrap gap-2">
                                                    {grade.courses.map((course) => {
                                                        const label = `${grade.name} - ${course.name}`;
                                                        const isSelected = selectedRecipients.includes(label);
                                                        return (
                                                            <Badge 
                                                                key={course.id} 
                                                                variant={isSelected ? "default" : "outline"}
                                                                className="cursor-pointer hover:opacity-80 transition-all select-none"
                                                                onClick={() => handleRecipientToggle(course.id, label)}
                                                            >
                                                                {course.name}
                                                                {isSelected && <Check className="ml-1 h-3 w-3" />}
                                                            </Badge>
                                                        )
                                                    })}
                                                    {grade.courses.length === 0 && <span className="text-xs text-muted-foreground italic">Sin cursos</span>}
                                                </div>
                                            </div>
                                        ))}
                                        {level.grades.length === 0 && <div className="p-4 text-xs text-muted-foreground text-center">No hay grados configurados.</div>}
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </div>
                </div>
                
                <div className="flex flex-wrap gap-2 min-h-[40px] p-2 bg-muted/20 rounded-md">
                    {selectedRecipients.length === 0 && <span className="text-sm text-muted-foreground p-1">Ningún destinatario seleccionado.</span>}
                    {selectedRecipients.map(r => (
                        <Badge key={r} variant="secondary" className="animate-in zoom-in">{r}</Badge>
                    ))}
                </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4 animate-in slide-in-from-right-4 duration-300">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Tipo de Comunicado</label>
                  <select 
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    value={newType}
                    onChange={(e) => setNewType(e.target.value as Communication['type'])}
                  >
                    <option value="Circular Institucional">Circular Institucional</option>
                    <option value="Citación a Orientación">Citación a Orientación</option>
                    <option value="Comunicado de Rectoría">Comunicado de Rectoría</option>
                    <option value="Extraordinario">Extraordinario</option>
                  </select>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Asunto</label>
                  <Input 
                    placeholder="Ej: Salida Pedagógica al Museo" 
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    autoFocus
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Contenido</label>
                  <textarea 
                    className="flex min-h-[150px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none"
                    placeholder="Escriba el mensaje aquí..."
                    value={newContent}
                    onChange={(e) => setNewContent(e.target.value)}
                  />
                </div>

                <div className="flex items-center justify-between p-3 border rounded-lg bg-muted/20">
                    <div className="flex items-center gap-2">
                        <Paperclip className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">Adjuntar Archivo (PDF, Img)</span>
                    </div>
                    <Button variant="ghost" size="sm" className="text-xs">Examinar</Button>
                </div>

                <div className="flex items-center space-x-2 pt-2">
                  <input 
                    type="checkbox" 
                    id="sign" 
                    className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                    checked={requiresSign}
                    onChange={(e) => setRequiresSign(e.target.checked)}
                  />
                  <label htmlFor="sign" className="text-sm font-medium leading-none cursor-pointer select-none">
                    Requiere Firma Digital del Acudiente
                  </label>
                </div>
            </div>
          )}

          <SheetFooter className="mt-8 flex-col sm:flex-row gap-2">
            {step === 2 && (
                <Button variant="outline" onClick={() => setStep(1)} className="w-full sm:w-auto">
                    Atrás
                </Button>
            )}
            <div className="flex-1" />
            {step === 1 ? (
                <Button onClick={() => setStep(2)} disabled={selectedRecipients.length === 0} className="w-full sm:w-auto">
                    Siguiente <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
            ) : (
                <Button onClick={handleSend} disabled={!newTitle || !newContent} className="w-full sm:w-auto">
                    <Send className="mr-2 h-4 w-4" /> Enviar Comunicado
                </Button>
            )}
          </SheetFooter>
        </SheetContent>
      </Sheet>

      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Buscar comunicados..." className="pl-8 bg-card" />
        </div>
        <Button variant="outline" size="icon" className="bg-card"><Filter className="h-4 w-4" /></Button>
      </div>

      <div className="grid gap-4">
        {comunicados.map((comm) => (
          <Card key={comm.id} className="hover:shadow-md transition-all cursor-pointer group border-l-4 border-l-transparent hover:border-l-primary">
            <CardContent className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                 <div className="flex items-center gap-2 flex-wrap">
                   <span className="font-semibold text-lg group-hover:text-primary transition-colors">{comm.title}</span>
                   <Badge variant={comm.requiresSignature ? "destructive" : "secondary"}>
                     {comm.type}
                   </Badge>
                   {comm.requiresSignature && (
                       <Badge variant="outline" className="text-orange-600 border-orange-200 bg-orange-50 flex gap-1 items-center">
                           <UserCheck className="h-3 w-3" /> Firma Req.
                       </Badge>
                   )}
                   {comm.hasAttachment && <Paperclip className="h-3 w-3 text-muted-foreground" />}
                 </div>
                 <p className="text-sm text-muted-foreground line-clamp-1">{comm.content}</p>
                 <div className="text-xs text-muted-foreground flex gap-2 pt-1">
                   <span>{comm.date}</span>
                   <span>•</span>
                   <span className="font-medium text-foreground/80">Para: {comm.recipient}</span>
                 </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                 <Badge className={
                   comm.status === 'Firmado' ? 'bg-green-100 text-green-800 hover:bg-green-100 border-0' :
                   comm.status === 'Pendiente' ? 'bg-yellow-100 text-yellow-800 hover:bg-yellow-100 border-0' :
                   'bg-blue-100 text-blue-800 hover:bg-blue-100 border-0'
                 }>
                   {comm.status}
                 </Badge>
                 <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">Ver Detalles</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}