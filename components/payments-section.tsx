"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CreditCard, Download, Search, Calendar, DollarSign, AlertCircle, CheckCircle } from "lucide-react"

export function PaymentsSection() {
  const [selectedPayment, setSelectedPayment] = useState<string | null>(null)

  const pendingPayments = [
    {
      id: "1",
      concept: "Cuota de Administración",
      amount: 2450.0,
      dueDate: "2024-10-15",
      status: "pending",
      description: "Cuota mensual de administración - Octubre 2024",
    },
    {
      id: "2",
      concept: "Fondo de Reserva",
      amount: 500.0,
      dueDate: "2024-10-20",
      status: "pending",
      description: "Contribución al fondo de reserva",
    },
  ]

  const paymentHistory = [
    {
      id: "3",
      concept: "Cuota de Administración",
      amount: 2450.0,
      paidDate: "2024-09-12",
      status: "paid",
      method: "Transferencia bancaria",
    },
    {
      id: "4",
      concept: "Cuota de Administración",
      amount: 2450.0,
      paidDate: "2024-08-10",
      status: "paid",
      method: "Tarjeta de crédito",
    },
    {
      id: "5",
      concept: "Fondo de Reserva",
      amount: 500.0,
      paidDate: "2024-08-15",
      status: "paid",
      method: "Transferencia bancaria",
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Gestión de Pagos</h2>
          <p className="text-muted-foreground">Consulta y realiza pagos de cuotas y servicios</p>
        </div>
        <Button>
          <Download className="h-4 w-4 mr-2" />
          Descargar Comprobantes
        </Button>
      </div>

      <Tabs defaultValue="pending" className="space-y-4">
        <TabsList>
          <TabsTrigger value="pending">Pagos Pendientes</TabsTrigger>
          <TabsTrigger value="history">Historial de Pagos</TabsTrigger>
          <TabsTrigger value="online">Pago en Línea</TabsTrigger>
        </TabsList>

        <TabsContent value="pending" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <AlertCircle className="h-5 w-5 mr-2 text-orange-500" />
                Cuotas y Servicios Pendientes
              </CardTitle>
              <CardDescription>
                Tienes {pendingPayments.length} pagos pendientes por un total de $
                {pendingPayments.reduce((sum, p) => sum + p.amount, 0).toFixed(2)}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {pendingPayments.map((payment) => (
                <div key={payment.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <h3 className="font-semibold">{payment.concept}</h3>
                      <Badge variant="destructive">Pendiente</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{payment.description}</p>
                    <p className="text-sm text-muted-foreground">
                      Vencimiento: {new Date(payment.dueDate).toLocaleDateString("es-ES")}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold">${payment.amount.toFixed(2)}</p>
                    <Button className="mt-2">
                      <CreditCard className="h-4 w-4 mr-2" />
                      Pagar Ahora
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Historial de Pagos</CardTitle>
              <CardDescription>Consulta todos tus pagos realizados</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center space-x-2 mb-4">
                <Search className="h-4 w-4 text-muted-foreground" />
                <Input placeholder="Buscar por concepto o fecha..." className="flex-1" />
                <Button variant="outline">
                  <Calendar className="h-4 w-4 mr-2" />
                  Filtrar por fecha
                </Button>
              </div>

              <div className="space-y-3">
                {paymentHistory.map((payment) => (
                  <div key={payment.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <CheckCircle className="h-5 w-5 text-green-500" />
                      <div>
                        <h3 className="font-semibold">{payment.concept}</h3>
                        <p className="text-sm text-muted-foreground">
                          Pagado el {new Date(payment.paidDate).toLocaleDateString("es-ES")} - {payment.method}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">${payment.amount.toFixed(2)}</p>
                      <Button variant="outline" size="sm" className="mt-1 bg-transparent">
                        <Download className="h-3 w-3 mr-1" />
                        Comprobante
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="online" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Realizar Pago en Línea</CardTitle>
              <CardDescription>Selecciona el concepto y método de pago</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4">
                <div className="space-y-2">
                  <Label htmlFor="payment-concept">Concepto de Pago</Label>
                  <select className="w-full p-2 border rounded-md">
                    <option>Seleccionar concepto...</option>
                    <option>Cuota de Administración - Octubre 2024</option>
                    <option>Fondo de Reserva</option>
                    <option>Multa por ruido</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="amount">Monto a Pagar</Label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input id="amount" placeholder="0.00" className="pl-10" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Método de Pago</Label>
                  <div className="grid grid-cols-2 gap-4">
                    <Button variant="outline" className="h-20 flex-col bg-transparent">
                      <CreditCard className="h-6 w-6 mb-2" />
                      Tarjeta de Crédito
                    </Button>
                    <Button variant="outline" className="h-20 flex-col bg-transparent">
                      <DollarSign className="h-6 w-6 mb-2" />
                      Transferencia Bancaria
                    </Button>
                  </div>
                </div>

                <Button size="lg" className="w-full">
                  Proceder al Pago
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
