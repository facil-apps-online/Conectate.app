import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { mockObserverEntries } from "../lib/mock-data";
import { HeartPulse, Gavel, Award, FileText } from "lucide-react";

export function Observador() {
  
  const getIcon = (type: string) => {
    switch (type) {
      case 'Disciplina': return <Gavel className="h-5 w-5 text-orange-500" />;
      case 'Enfermería': return <HeartPulse className="h-5 w-5 text-red-500" />;
      case 'Felicitación': return <Award className="h-5 w-5 text-green-500" />;
      default: return <FileText className="h-5 w-5 text-blue-500" />;
    }
  };

  const getSeverityBadge = (severity?: string) => {
    if (!severity) return null;
    const color = severity === 'Alta' ? 'bg-red-100 text-red-800' : severity === 'Media' ? 'bg-orange-100 text-orange-800' : 'bg-green-100 text-green-800';
    return <Badge className={`${color} hover:${color} border-0`}>{severity}</Badge>;
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Observador del Estudiante</h2>
        <p className="text-muted-foreground">Registro histórico de convivencia, bienestar y reconocimientos.</p>
      </div>

      <div className="relative border-l-2 border-muted ml-3 space-y-8 pb-8">
        {mockObserverEntries.map((entry) => (
          <div key={entry.id} className="relative pl-8">
            {/* Timeline Dot */}
            <span className="absolute -left-[9px] top-1 h-4 w-4 rounded-full border-2 border-background bg-muted ring-4 ring-background flex items-center justify-center">
               <div className={`h-2 w-2 rounded-full ${entry.type === 'Felicitación' ? 'bg-green-500' : entry.type === 'Disciplina' ? 'bg-orange-500' : 'bg-blue-500'}`} />
            </span>

            <Card className="mb-4">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {getIcon(entry.type)}
                    <div>
                      <CardTitle className="text-base">{entry.title}</CardTitle>
                      <CardDescription>{entry.date} - Por: {entry.author}</CardDescription>
                    </div>
                  </div>
                  {getSeverityBadge(entry.severity)}
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground bg-muted/30 p-3 rounded-md italic border-l-4 border-primary/20">
                  "{entry.description}"
                </p>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
}
