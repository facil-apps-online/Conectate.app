import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { mockEvents } from "../lib/mock-data";
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Plus } from "lucide-react";

export function Calendario() {
  const months = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
  const currentMonth = months[new Date().getMonth()];

  const getBadgeVariant = (type: string) => {
    switch (type) {
      case 'Academico': return 'default';
      case 'Festivo': return 'outline';
      case 'Evento': return 'secondary';
      case 'Pago': return 'destructive';
      default: return 'default';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Calendario Escolar</h2>
          <p className="text-muted-foreground">Consulta fechas importantes y eventos institucionales.</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" /> Agregar Evento
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Visual Calendar Placeholder */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between pb-4">
            <div className="flex items-center gap-2">
              <CalendarIcon className="h-5 w-5 text-primary" />
              <CardTitle className="text-xl">{currentMonth} 2026</CardTitle>
            </div>
            <div className="flex gap-1">
              <Button variant="outline" size="icon"><ChevronLeft className="h-4 w-4" /></Button>
              <Button variant="outline" size="icon"><ChevronRight className="h-4 w-4" /></Button>
            </div>
          </CardHeader>
          <CardContent>
            {/* Grid de días (Mock) */}
            <div className="grid grid-cols-7 gap-px bg-muted rounded-md overflow-hidden border">
              {['Dom', 'Lun', 'Mar', 'Mie', 'Jue', 'Vie', 'Sab'].map(day => (
                <div key={day} className="bg-background p-2 text-center text-xs font-bold text-muted-foreground uppercase">{day}</div>
              ))}
              {Array.from({ length: 31 }).map((_, i) => (
                <div key={i} className={`bg-background min-h-[80px] p-2 border-t flex flex-col gap-1 hover:bg-muted/30 transition-colors cursor-pointer ${i === 18 ? 'bg-primary/5' : ''}`}>
                  <span className={`text-sm font-medium ${i === 18 ? 'text-primary' : ''}`}>{i + 1}</span>
                  {i === 18 && <Badge className="text-[10px] px-1 py-0 h-4">Inicio Clases</Badge>}
                  {i === 14 && <Badge variant="secondary" className="text-[10px] px-1 py-0 h-4">Fútbol</Badge>}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* List of upcoming events */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Próximos Eventos</CardTitle>
              <CardDescription>Enero - Febrero 2026</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {mockEvents.map(event => (
                <div key={event.id} className="flex gap-4 border-l-4 border-primary pl-4 py-1">
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <p className="font-bold text-sm">{event.title}</p>
                      <Badge variant={getBadgeVariant(event.type)} className="text-[10px]">{event.type}</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{event.description}</p>
                    <p className="text-[10px] font-medium text-primary mt-2">{event.date}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="pt-6">
              <div className="text-center space-y-2">
                <p className="text-sm font-medium">¿Sabías que...?</p>
                <p className="text-xs text-muted-foreground italic">
                  "Puedes sincronizar este calendario con tu Google Calendar o iCal desde la configuración de tu perfil."
                </p>
                <Button variant="link" size="sm" className="text-xs">Sincronizar ahora</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
