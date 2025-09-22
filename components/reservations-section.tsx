"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Calendar, Clock, Users, Plus } from "lucide-react"

export function ReservationsSection() {
  const [selectedArea, setSelectedArea] = useState<string | null>(null)

  const areas = [
    {
      id: "1",
      name: "Salón de Eventos",
      capacity: 50,
      hourlyRate: 150,
      description: "Salón principal con cocina equipada y sistema de sonido",
      image: "/salon-de-eventos-elegante.jpg",
    },
    {
      id: "2",
      name: "Piscina",
      capacity: 30,
      hourlyRate: 100,
      description: "Área de piscina con zona de parrillas",
      image: "/piscina-residencial.jpg",
    },
    {
      id: "3",
      name: "Cancha de Tenis",
      capacity: 4,
      hourlyRate: 80,
      description: "Cancha de tenis profesional con iluminación nocturna",
      image: "/cancha-de-tenis.jpg",
    },
    {
      id: "4",
      name: "Gimnasio",
      capacity: 15,
      hourlyRate: 60,
      description: "Gimnasio equipado con máquinas y pesas",
      image: "/gimnasio-moderno.jpg",
    },
  ]

  const myReservations = [
    {
      id: "1",
      area: "Salón de Eventos",
      date: "2024-10-25",
      time: "19:00 - 23:00",
      status: "confirmed",
      guests: 35,
    },
    {
      id: "2",
      area: "Piscina",
      date: "2024-11-02",
      time: "14:00 - 18:00",
      status: "pending",
      guests: 20,
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Reservas de Áreas Comunes</h2>
          <p className="text-muted-foreground">Reserva espacios comunes para tus eventos y actividades</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Nueva Reserva
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Areas disponibles */}
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Áreas Disponibles</CardTitle>
              <CardDescription>Selecciona el área que deseas reservar</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                {areas.map((area) => (
                  <div
                    key={area.id}
                    className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                      selectedArea === area.id ? "border-accent bg-accent/5" : "hover:border-accent/50"
                    }`}
                    onClick={() => setSelectedArea(area.id)}
                  >
                    <img
                      src={area.image || "/placeholder.svg"}
                      alt={area.name}
                      className="w-full h-32 object-cover rounded-md mb-3"
                    />
                    <h3 className="font-semibold text-lg">{area.name}</h3>
                    <p className="text-sm text-muted-foreground mb-2">{area.description}</p>
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-2">
                        <Users className="h-4 w-4" />
                        <span>Hasta {area.capacity} personas</span>
                      </div>
                      <Badge variant="secondary">${area.hourlyRate}/hora</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Formulario de reserva */}
          {selectedArea && (
            <Card>
              <CardHeader>
                <CardTitle>Detalles de la Reserva</CardTitle>
                <CardDescription>Completa la información para tu reserva</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="date">Fecha</Label>
                    <Input id="date" type="date" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="time">Hora de inicio</Label>
                    <Input id="time" type="time" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="duration">Duración (horas)</Label>
                    <Input id="duration" type="number" min="1" max="8" defaultValue="4" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="guests">Número de invitados</Label>
                    <Input id="guests" type="number" min="1" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="notes">Notas adicionales</Label>
                  <Textarea id="notes" placeholder="Describe el tipo de evento o solicitudes especiales..." rows={3} />
                </div>

                <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                  <div>
                    <p className="font-semibold">Costo estimado</p>
                    <p className="text-sm text-muted-foreground">4 horas × $150/hora</p>
                  </div>
                  <p className="text-2xl font-bold">$600.00</p>
                </div>

                <Button className="w-full" size="lg">
                  Confirmar Reserva
                </Button>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Mis reservas */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Mis Reservas</CardTitle>
              <CardDescription>Reservas activas y próximas</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {myReservations.map((reservation) => (
                <div key={reservation.id} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold">{reservation.area}</h3>
                    <Badge variant={reservation.status === "confirmed" ? "default" : "secondary"}>
                      {reservation.status === "confirmed" ? "Confirmada" : "Pendiente"}
                    </Badge>
                  </div>
                  <div className="space-y-1 text-sm text-muted-foreground">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-2" />
                      {new Date(reservation.date).toLocaleDateString("es-ES")}
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-2" />
                      {reservation.time}
                    </div>
                    <div className="flex items-center">
                      <Users className="h-4 w-4 mr-2" />
                      {reservation.guests} invitados
                    </div>
                  </div>
                  <div className="flex space-x-2 mt-3">
                    <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                      Modificar
                    </Button>
                    <Button variant="destructive" size="sm" className="flex-1">
                      Cancelar
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Disponibilidad Hoy</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>Salón de Eventos</span>
                <Badge variant="destructive">Ocupado</Badge>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span>Piscina</span>
                <Badge variant="default">Disponible</Badge>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span>Cancha de Tenis</span>
                <Badge variant="default">Disponible</Badge>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span>Gimnasio</span>
                <Badge variant="secondary">Mantenimiento</Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
