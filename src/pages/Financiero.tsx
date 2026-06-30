import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { mockFinancials } from "../lib/mock-data";
import { CreditCard, Download, DollarSign, AlertTriangle } from "lucide-react";

export function Financiero() {
  const totalDue = mockFinancials
    .filter(f => f.status === 'Pendiente' || f.status === 'Vencido')
    .reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Estado de Cuenta</h2>
        <p className="text-muted-foreground">Gestión de pagos, pensiones y certificados financieros.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Resumen de Deuda */}
        <Card className="md:col-span-2 bg-primary/5 border-primary/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg text-muted-foreground font-medium">Saldo Total a Pagar</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-primary">${totalDue.toLocaleString()}</span>
              <span className="text-sm text-muted-foreground">COP</span>
            </div>
            <div className="mt-4 flex gap-3">
              <Button className="flex-1">
                <CreditCard className="mr-2 h-4 w-4" /> Pagar en Línea (PSE)
              </Button>
              <Button variant="outline" className="flex-1">
                <Download className="mr-2 h-4 w-4" /> Descargar Paz y Salvo
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Info Adicional */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Información Fiscal</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">NIT:</span>
              <span className="font-medium">900.123.456-7</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Régimen:</span>
              <span className="font-medium">Especial</span>
            </div>
            <Button variant="link" className="px-0 h-auto text-xs mt-2">
              Descargar Certificado Renta 2025
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Lista de Movimientos */}
      <Card>
        <CardHeader>
          <CardTitle>Historial de Movimientos</CardTitle>
          <CardDescription>Detalle de cargos y pagos realizados.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockFinancials.map((record) => (
              <div key={record.id} className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0">
                <div className="flex items-center gap-4">
                  <div className={`h-10 w-10 rounded-full flex items-center justify-center ${
                    record.status === 'Pagado' ? 'bg-green-100' : record.status === 'Vencido' ? 'bg-red-100' : 'bg-yellow-100'
                  }`}>
                    <DollarSign className={`h-5 w-5 ${
                      record.status === 'Pagado' ? 'text-green-600' : record.status === 'Vencido' ? 'text-red-600' : 'text-yellow-600'
                    }`} />
                  </div>
                  <div>
                    <p className="font-medium">{record.concept}</p>
                    <p className="text-sm text-muted-foreground">Vence: {record.dueDate}</p>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className="font-bold">${record.amount.toLocaleString()}</span>
                  <Badge variant={record.status === 'Pagado' ? 'secondary' : 'outline'} className={
                    record.status === 'Pagado' ? 'bg-green-50 text-green-700' : 
                    record.status === 'Vencido' ? 'text-red-600 border-red-200' : 'text-yellow-600 border-yellow-200'
                  }>
                    {record.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
