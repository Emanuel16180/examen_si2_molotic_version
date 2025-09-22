"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MessageSquare, Send, Search, Filter, AlertTriangle, Info, Megaphone, Clock } from "lucide-react"

export function CommunicationsSection() {
  const [selectedMessage, setSelectedMessage] = useState<string | null>(null)

  const communications = [
    {
      id: "1",
      title: "Mantenimiento de Ascensores",
      content:
        "Se realizará mantenimiento preventivo de los ascensores el próximo sábado 26 de octubre de 8:00 AM a 2:00 PM. Durante este tiempo, los ascensores no estarán disponibles.",
      date: "2024-10-20",
      type: "maintenance",
      priority: "high",
      read: false,
      author: "Administración",
    },
    {
      id: "2",
      title: "Nuevas Normas de Convivencia",
      content:
        "Se han actualizado las normas de convivencia del condominio. Por favor, revisen el documento adjunto y confirmen su lectura.",
      date: "2024-10-18",
      type: "announcement",
      priority: "medium",
      read: false,
      author: "Consejo de Administración",
    },
    {
      id: "3",
      title: "Corte de Agua Programado",
      content:
        "La empresa de servicios públicos realizará trabajos de mantenimiento que requerirán un corte de agua el martes 22 de octubre de 10:00 AM a 4:00 PM.",
      date: "2024-10-17",
      type: "alert",
      priority: "high",
      read: true,
      author: "Administración",
    },
    {
      id: "4",
      title: "Reunión de Propietarios",
      content:
        "Se convoca a reunión ordinaria de propietarios para el día 30 de octubre a las 7:00 PM en el salón de eventos. Orden del día adjunto.",
      date: "2024-10-15",
      type: "meeting",
      priority: "medium",
      read: true,
      author: "Consejo de Administración",
    },
    {
      id: "5",
      title: "Celebración Día de los Niños",
      content:
        "Los invitamos a participar en la celebración del Día de los Niños el sábado 2 de noviembre en el área de la piscina. Habrá actividades y refrigerios.",
      date: "2024-10-12",
      type: "event",
      priority: "low",
      read: true,
      author: "Comité Social",
    },
  ]

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "maintenance":
        return <AlertTriangle className="h-4 w-4" />
      case "announcement":
        return <Megaphone className="h-4 w-4" />
      case "alert":
        return <AlertTriangle className="h-4 w-4" />
      case "meeting":
        return <MessageSquare className="h-4 w-4" />
      case "event":
        return <Info className="h-4 w-4" />
      default:
        return <Info className="h-4 w-4" />
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "maintenance":
        return "text-orange-500"
      case "announcement":
        return "text-blue-500"
      case "alert":
        return "text-red-500"
      case "meeting":
        return "text-purple-500"
      case "event":
        return "text-green-500"
      default:
        return "text-gray-500"
    }
  }

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "high":
        return <Badge variant="destructive">Alta</Badge>
      case "medium":
        return <Badge variant="secondary">Media</Badge>
      case "low":
        return <Badge variant="outline">Baja</Badge>
      default:
        return <Badge variant="outline">Normal</Badge>
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Comunicados y Avisos</h2>
          <p className="text-muted-foreground">Mantente informado sobre noticias y eventos del condominio</p>
        </div>
        <Button>
          <Send className="h-4 w-4 mr-2" />
          Enviar Solicitud
        </Button>
      </div>

      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">Todos</TabsTrigger>
          <TabsTrigger value="unread">No Leídos ({communications.filter((c) => !c.read).length})</TabsTrigger>
          <TabsTrigger value="important">Importantes</TabsTrigger>
          <TabsTrigger value="requests">Mis Solicitudes</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Comunicados Recientes</CardTitle>
                <div className="flex items-center space-x-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Buscar comunicados..." className="pl-10 w-64" />
                  </div>
                  <Button variant="outline" size="sm">
                    <Filter className="h-4 w-4 mr-2" />
                    Filtros
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {communications.map((comm) => (
                  <div
                    key={comm.id}
                    className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                      !comm.read ? "border-accent bg-accent/5" : "hover:bg-muted/50"
                    } ${selectedMessage === comm.id ? "ring-2 ring-accent" : ""}`}
                    onClick={() => setSelectedMessage(selectedMessage === comm.id ? null : comm.id)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-3 flex-1">
                        <div className={`mt-1 ${getTypeColor(comm.type)}`}>{getTypeIcon(comm.type)}</div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <h3 className={`font-semibold ${!comm.read ? "text-foreground" : "text-muted-foreground"}`}>
                              {comm.title}
                            </h3>
                            {!comm.read && <div className="w-2 h-2 bg-accent rounded-full"></div>}
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">{comm.content.substring(0, 120)}...</p>
                          <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                            <div className="flex items-center">
                              <Clock className="h-3 w-3 mr-1" />
                              {new Date(comm.date).toLocaleDateString("es-ES")}
                            </div>
                            <span>Por: {comm.author}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col items-end space-y-2">{getPriorityBadge(comm.priority)}</div>
                    </div>

                    {selectedMessage === comm.id && (
                      <div className="mt-4 pt-4 border-t">
                        <p className="text-sm leading-relaxed">{comm.content}</p>
                        <div className="flex items-center justify-between mt-4">
                          <Button variant="outline" size="sm">
                            Marcar como leído
                          </Button>
                          <div className="flex space-x-2">
                            <Button variant="outline" size="sm">
                              Responder
                            </Button>
                            <Button variant="outline" size="sm">
                              Compartir
                            </Button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="unread">
          <Card>
            <CardHeader>
              <CardTitle>Comunicados No Leídos</CardTitle>
              <CardDescription>
                Tienes {communications.filter((c) => !c.read).length} comunicados sin leer
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {communications
                  .filter((c) => !c.read)
                  .map((comm) => (
                    <div key={comm.id} className="border rounded-lg p-4 border-accent bg-accent/5">
                      <div className="flex items-start space-x-3">
                        <div className={`mt-1 ${getTypeColor(comm.type)}`}>{getTypeIcon(comm.type)}</div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <h3 className="font-semibold">{comm.title}</h3>
                            <div className="w-2 h-2 bg-accent rounded-full"></div>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">{comm.content}</p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                              <span>{new Date(comm.date).toLocaleDateString("es-ES")}</span>
                              <span>Por: {comm.author}</span>
                            </div>
                            <Button size="sm">Marcar como leído</Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="requests">
          <Card>
            <CardHeader>
              <CardTitle>Enviar Solicitud o Reclamo</CardTitle>
              <CardDescription>Comunícate directamente con la administración</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Tipo de solicitud</label>
                <select className="w-full p-2 border rounded-md">
                  <option>Seleccionar tipo...</option>
                  <option>Mantenimiento</option>
                  <option>Seguridad</option>
                  <option>Ruidos molestos</option>
                  <option>Servicios públicos</option>
                  <option>Áreas comunes</option>
                  <option>Otro</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Asunto</label>
                <Input placeholder="Describe brevemente tu solicitud..." />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Descripción detallada</label>
                <Textarea
                  placeholder="Proporciona todos los detalles relevantes de tu solicitud o reclamo..."
                  rows={5}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Prioridad</label>
                <select className="w-full p-2 border rounded-md">
                  <option>Normal</option>
                  <option>Alta</option>
                  <option>Urgente</option>
                </select>
              </div>

              <Button className="w-full">
                <Send className="h-4 w-4 mr-2" />
                Enviar Solicitud
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
