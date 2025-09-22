"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Download, FileText, DollarSign, TrendingUp, Calendar, BarChart3, PieChart, Users } from "lucide-react"

export function ReportsSection() {
  const financialReports = [
    {
      id: "1",
      name: "Estado de Cuenta - Octubre 2024",
      type: "financial",
      date: "2024-10-01",
      description: "Resumen de pagos, cuotas pendientes y movimientos financieros",
    },
    {
      id: "2",
      name: "Reporte de Gastos - Septiembre 2024",
      type: "expenses",
      date: "2024-09-30",
      description: "Detalle de gastos de administración y mantenimiento",
    },
    {
      id: "3",
      name: "Reporte de Ingresos - Septiembre 2024",
      type: "income",
      date: "2024-09-30",
      description: "Ingresos por cuotas de administración y servicios adicionales",
    },
  ]

  const usageReports = [
    {
      id: "4",
      name: "Uso de Áreas Comunes - Octubre 2024",
      type: "usage",
      date: "2024-10-01",
      description: "Estadísticas de reservas y uso de espacios comunes",
    },
    {
      id: "5",
      name: "Reporte de Visitantes - Septiembre 2024",
      type: "visitors",
      date: "2024-09-30",
      description: "Registro de visitantes y control de acceso",
    },
  ]

  const maintenanceReports = [
    {
      id: "6",
      name: "Reporte de Mantenimiento - Octubre 2024",
      type: "maintenance",
      date: "2024-10-01",
      description: "Trabajos de mantenimiento realizados y programados",
    },
    {
      id: "7",
      name: "Costos de Reparaciones - Septiembre 2024",
      type: "repairs",
      date: "2024-09-30",
      description: "Detalle de costos de reparaciones y trabajos correctivos",
    },
  ]

  const getReportIcon = (type: string) => {
    switch (type) {
      case "financial":
        return <DollarSign className="h-5 w-5 text-green-500" />
      case "expenses":
        return <TrendingUp className="h-5 w-5 text-red-500" />
      case "income":
        return <BarChart3 className="h-5 w-5 text-blue-500" />
      case "usage":
        return <PieChart className="h-5 w-5 text-purple-500" />
      case "visitors":
        return <Users className="h-5 w-5 text-orange-500" />
      case "maintenance":
        return <FileText className="h-5 w-5 text-gray-500" />
      case "repairs":
        return <FileText className="h-5 w-5 text-yellow-500" />
      default:
        return <FileText className="h-5 w-5" />
    }
  }

  const ReportCard = ({ report }: { report: any }) => (
    <div className="border rounded-lg p-4 hover:bg-muted/50 transition-colors">
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-3 flex-1">
          {getReportIcon(report.type)}
          <div className="flex-1">
            <h3 className="font-semibold mb-1">{report.name}</h3>
            <p className="text-sm text-muted-foreground mb-2">{report.description}</p>
            <div className="flex items-center space-x-2 text-xs text-muted-foreground">
              <Calendar className="h-3 w-3" />
              <span>{new Date(report.date).toLocaleDateString("es-ES")}</span>
            </div>
          </div>
        </div>
        <div className="flex flex-col space-y-2">
          <Badge variant="outline">PDF</Badge>
          <Button size="sm" variant="outline">
            <Download className="h-3 w-3 mr-1" />
            Descargar
          </Button>
        </div>
      </div>
    </div>
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Reportes y Documentos</h2>
          <p className="text-muted-foreground">Accede a reportes financieros, de uso y mantenimiento</p>
        </div>
        <Button>
          <FileText className="h-4 w-4 mr-2" />
          Generar Reporte Personalizado
        </Button>
      </div>

      {/* Resumen de estadísticas */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pagos al Día</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">95%</div>
            <p className="text-xs text-muted-foreground">+2% vs mes anterior</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Uso de Áreas</CardTitle>
            <PieChart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">78%</div>
            <p className="text-xs text-muted-foreground">Ocupación promedio</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Visitantes</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">342</div>
            <p className="text-xs text-muted-foreground">Este mes</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Mantenimientos</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">Completados este mes</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="financial" className="space-y-4">
        <TabsList>
          <TabsTrigger value="financial">Financieros</TabsTrigger>
          <TabsTrigger value="usage">Uso e Ingresos</TabsTrigger>
          <TabsTrigger value="maintenance">Mantenimiento</TabsTrigger>
          <TabsTrigger value="custom">Personalizados</TabsTrigger>
        </TabsList>

        <TabsContent value="financial" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Reportes Financieros</CardTitle>
              <CardDescription>Estados de cuenta, ingresos y gastos del condominio</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {financialReports.map((report) => (
                <ReportCard key={report.id} report={report} />
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="usage" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Reportes de Uso e Ingresos</CardTitle>
              <CardDescription>Estadísticas de uso de áreas comunes y registro de visitantes</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {usageReports.map((report) => (
                <ReportCard key={report.id} report={report} />
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="maintenance" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Reportes de Mantenimiento</CardTitle>
              <CardDescription>Trabajos realizados, costos de reparaciones y mantenimiento preventivo</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {maintenanceReports.map((report) => (
                <ReportCard key={report.id} report={report} />
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="custom" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Generar Reporte Personalizado</CardTitle>
              <CardDescription>Crea reportes específicos según tus necesidades</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Tipo de Reporte</label>
                  <select className="w-full p-2 border rounded-md">
                    <option>Seleccionar tipo...</option>
                    <option>Financiero</option>
                    <option>Uso de áreas</option>
                    <option>Visitantes</option>
                    <option>Mantenimiento</option>
                    <option>Morosidad</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Período</label>
                  <select className="w-full p-2 border rounded-md">
                    <option>Último mes</option>
                    <option>Últimos 3 meses</option>
                    <option>Últimos 6 meses</option>
                    <option>Último año</option>
                    <option>Personalizado</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Formato de salida</label>
                <div className="flex space-x-4">
                  <label className="flex items-center space-x-2">
                    <input type="radio" name="format" value="pdf" defaultChecked />
                    <span className="text-sm">PDF</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input type="radio" name="format" value="excel" />
                    <span className="text-sm">Excel</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input type="radio" name="format" value="csv" />
                    <span className="text-sm">CSV</span>
                  </label>
                </div>
              </div>

              <Button className="w-full">
                <FileText className="h-4 w-4 mr-2" />
                Generar Reporte
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
