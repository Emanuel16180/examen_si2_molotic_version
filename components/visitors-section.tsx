"use client"

import type React from "react"

import { useState, useRef, useCallback } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import {
  Camera,
  Users,
  Clock,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Car,
  UserPlus,
  Eye,
  Search,
  Scan,
  User,
} from "lucide-react"

interface Visitor {
  id: string
  name: string
  idNumber: string
  photo: string
  visitDate: string
  visitTime: string
  status: "pending" | "approved" | "denied" | "completed"
  vehiclePlate?: string
  purpose: string
  authorizedBy: string
  observations?: string
}

interface ExtractedData {
  name: string
  idNumber: string
  birthDate?: string
  address?: string
}

export function VisitorsSection() {
  const [activeTab, setActiveTab] = useState("register")
  const [isRegistering, setIsRegistering] = useState(false)
  const [capturedPhoto, setCapturedPhoto] = useState<string | null>(null)
  const [capturedIdPhoto, setCapturedIdPhoto] = useState<string | null>(null)
  const [isCapturing, setIsCapturing] = useState(false)
  const [isScanningId, setIsScanningId] = useState(false)
  const [extractedData, setExtractedData] = useState<ExtractedData | null>(null)
  const [isProcessingOCR, setIsProcessingOCR] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const streamRef = useRef<MediaStream | null>(null)

  const currentUser = "Carlos Mendoza" // Guardia de seguridad logueado

  const simulateOCR = useCallback((imageData: string): Promise<ExtractedData> => {
    return new Promise((resolve) => {
      // Simular procesamiento OCR con delay
      setTimeout(() => {
        // Datos simulados extraídos del carnet
        const mockData: ExtractedData = {
          name: "MARÍA ELENA RODRÍGUEZ GARCÍA",
          idNumber: "V-12.345.678",
          birthDate: "15/03/1985",
          address: "URB. LOS JARDINES, CARACAS",
        }
        resolve(mockData)
      }, 2000)
    })
  }, [])

  // Mock data para visitantes
  const [visitors, setVisitors] = useState<Visitor[]>([
    {
      id: "1",
      name: "Juan Pérez",
      idNumber: "12345678",
      photo: "/visitor-photo.jpg",
      visitDate: "2024-10-10",
      visitTime: "14:30",
      status: "approved",
      vehiclePlate: "ABC-123",
      purpose: "Visita familiar",
      authorizedBy: "María González",
      observations: "Visitante frecuente, conocido",
    },
    {
      id: "2",
      name: "Ana Rodríguez",
      idNumber: "87654321",
      photo: "/visitor-photo-woman.jpg",
      visitDate: "2024-10-10",
      visitTime: "16:00",
      status: "pending",
      purpose: "Entrega de paquete",
      authorizedBy: "Carlos Martín",
    },
  ])

  const startCamera = useCallback(async (forIdScan = false) => {
    try {
      if (forIdScan) {
        setIsScanningId(true)
      } else {
        setIsCapturing(true)
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: forIdScan ? "environment" : "user", // Cámara trasera para carnet, frontal para foto
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
        audio: false,
      })
      streamRef.current = stream
      if (videoRef.current) {
        videoRef.current.srcObject = stream
      }
    } catch (error) {
      console.error("Error accessing camera:", error)
      alert("No se pudo acceder a la cámara")
      setIsCapturing(false)
      setIsScanningId(false)
    }
  }, [])

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop())
      streamRef.current = null
    }
    setIsCapturing(false)
    setIsScanningId(false)
  }, [])

  const capturePhoto = useCallback(() => {
    if (videoRef.current && canvasRef.current) {
      const canvas = canvasRef.current
      const video = videoRef.current
      const context = canvas.getContext("2d")

      canvas.width = video.videoWidth
      canvas.height = video.videoHeight

      if (context) {
        context.drawImage(video, 0, 0)
        const photoData = canvas.toDataURL("image/jpeg")
        setCapturedPhoto(photoData)
        stopCamera()
      }
    }
  }, [stopCamera])

  const captureAndProcessId = useCallback(async () => {
    if (videoRef.current && canvasRef.current) {
      const canvas = canvasRef.current
      const video = videoRef.current
      const context = canvas.getContext("2d")

      canvas.width = video.videoWidth
      canvas.height = video.videoHeight

      if (context) {
        context.drawImage(video, 0, 0)
        const idPhotoData = canvas.toDataURL("image/jpeg")
        setCapturedIdPhoto(idPhotoData)
        stopCamera()

        // Procesar OCR
        setIsProcessingOCR(true)
        try {
          const data = await simulateOCR(idPhotoData)
          setExtractedData(data)
        } catch (error) {
          console.error("Error processing OCR:", error)
          alert("Error al procesar el carnet. Intente nuevamente.")
        } finally {
          setIsProcessingOCR(false)
        }
      }
    }
  }, [stopCamera, simulateOCR])

  const getCurrentDateTime = () => {
    const now = new Date()
    const date = now.toISOString().split("T")[0]
    const time = now.toTimeString().slice(0, 5)
    return { date, time }
  }

  const handleRegisterVisitor = (e: React.FormEvent) => {
    e.preventDefault()
    setIsRegistering(true)

    // Simular registro
    setTimeout(() => {
      setIsRegistering(false)
      setCapturedPhoto(null)
      setCapturedIdPhoto(null)
      setExtractedData(null)
      alert("Visitante registrado exitosamente")
    }, 2000)
  }

  const getStatusBadge = (status: Visitor["status"]) => {
    switch (status) {
      case "approved":
        return (
          <Badge className="bg-green-100 text-green-800">
            <CheckCircle className="w-3 h-3 mr-1" />
            Aprobado
          </Badge>
        )
      case "pending":
        return (
          <Badge className="bg-yellow-100 text-yellow-800">
            <Clock className="w-3 h-3 mr-1" />
            Pendiente
          </Badge>
        )
      case "denied":
        return (
          <Badge className="bg-red-100 text-red-800">
            <XCircle className="w-3 h-3 mr-1" />
            Denegado
          </Badge>
        )
      case "completed":
        return (
          <Badge className="bg-blue-100 text-blue-800">
            <CheckCircle className="w-3 h-3 mr-1" />
            Completado
          </Badge>
        )
    }
  }

  const { date: currentDate, time: currentTime } = getCurrentDateTime()

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-foreground">Gestión de Visitantes</h2>
          <p className="text-muted-foreground">Control de acceso con reconocimiento automático de carnet</p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant="outline" className="text-green-600">
            <CheckCircle className="w-4 h-4 mr-1" />
            OCR Activo
          </Badge>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="register">Registrar Visitante</TabsTrigger>
          <TabsTrigger value="active">Visitantes Activos</TabsTrigger>
          <TabsTrigger value="history">Historial</TabsTrigger>
          <TabsTrigger value="alerts">Alertas</TabsTrigger>
        </TabsList>

        <TabsContent value="register" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <UserPlus className="w-5 h-5 mr-2" />
                Registro Automático de Visitante
              </CardTitle>
              <CardDescription>
                Escanee el carnet del visitante para extraer datos automáticamente, luego capture su foto
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleRegisterVisitor} className="space-y-6">
                <div className="grid gap-6 lg:grid-cols-2">
                  <div className="space-y-4">
                    <Label className="text-base font-semibold flex items-center">
                      <Scan className="w-4 h-4 mr-2" />
                      Escaneo de Carnet/Cédula
                    </Label>
                    <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-4">
                      {!isScanningId && !capturedIdPhoto && (
                        <div className="text-center space-y-4">
                          <Scan className="w-16 h-16 mx-auto text-muted-foreground" />
                          <div>
                            <p className="text-sm text-muted-foreground mb-2">
                              Escanee el carnet para extraer datos automáticamente
                            </p>
                            <Button type="button" onClick={() => startCamera(true)}>
                              <Scan className="w-4 h-4 mr-2" />
                              Escanear Carnet
                            </Button>
                          </div>
                        </div>
                      )}

                      {isScanningId && (
                        <div className="space-y-4">
                          <video ref={videoRef} autoPlay playsInline className="w-full rounded-lg" />
                          <div className="text-center">
                            <p className="text-sm text-muted-foreground mb-4">
                              Posicione el carnet dentro del marco y manténgalo estable
                            </p>
                            <div className="flex justify-center space-x-2">
                              <Button type="button" onClick={captureAndProcessId}>
                                <Scan className="w-4 h-4 mr-2" />
                                Procesar Carnet
                              </Button>
                              <Button type="button" variant="outline" onClick={stopCamera}>
                                Cancelar
                              </Button>
                            </div>
                          </div>
                        </div>
                      )}

                      {capturedIdPhoto && (
                        <div className="space-y-4">
                          <img
                            src={capturedIdPhoto || "/placeholder.svg"}
                            alt="Carnet capturado"
                            className="w-full rounded-lg"
                          />
                          {isProcessingOCR && (
                            <div className="text-center">
                              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
                              <p className="text-sm text-muted-foreground">Procesando carnet...</p>
                            </div>
                          )}
                          {extractedData && (
                            <div className="bg-green-50 p-4 rounded-lg">
                              <h4 className="font-semibold text-green-800 mb-2">Datos Extraídos:</h4>
                              <div className="space-y-1 text-sm">
                                <p>
                                  <strong>Nombre:</strong> {extractedData.name}
                                </p>
                                <p>
                                  <strong>Cédula:</strong> {extractedData.idNumber}
                                </p>
                                {extractedData.birthDate && (
                                  <p>
                                    <strong>Fecha Nac.:</strong> {extractedData.birthDate}
                                  </p>
                                )}
                              </div>
                            </div>
                          )}
                          <div className="flex justify-center">
                            <Button
                              type="button"
                              variant="outline"
                              onClick={() => {
                                setCapturedIdPhoto(null)
                                setExtractedData(null)
                                startCamera(true)
                              }}
                            >
                              Escanear Nuevo Carnet
                            </Button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <Label className="text-base font-semibold flex items-center">
                      <Camera className="w-4 h-4 mr-2" />
                      Fotografía del Visitante
                    </Label>
                    <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-4">
                      {!isCapturing && !capturedPhoto && (
                        <div className="text-center space-y-4">
                          <User className="w-16 h-16 mx-auto text-muted-foreground" />
                          <div>
                            <p className="text-sm text-muted-foreground mb-2">Capture la foto del visitante</p>
                            <Button type="button" onClick={() => startCamera(false)}>
                              <Camera className="w-4 h-4 mr-2" />
                              Tomar Foto
                            </Button>
                          </div>
                        </div>
                      )}

                      {isCapturing && (
                        <div className="space-y-4">
                          <video ref={videoRef} autoPlay playsInline className="w-full rounded-lg" />
                          <div className="flex justify-center space-x-2">
                            <Button type="button" onClick={capturePhoto}>
                              <Camera className="w-4 h-4 mr-2" />
                              Capturar Foto
                            </Button>
                            <Button type="button" variant="outline" onClick={stopCamera}>
                              Cancelar
                            </Button>
                          </div>
                        </div>
                      )}

                      {capturedPhoto && (
                        <div className="space-y-4">
                          <img
                            src={capturedPhoto || "/placeholder.svg"}
                            alt="Foto capturada"
                            className="w-full rounded-lg"
                          />
                          <div className="flex justify-center">
                            <Button
                              type="button"
                              variant="outline"
                              onClick={() => {
                                setCapturedPhoto(null)
                                startCamera(false)
                              }}
                            >
                              Tomar Nueva Foto
                            </Button>
                          </div>
                        </div>
                      )}

                      <canvas ref={canvasRef} className="hidden" />
                    </div>
                  </div>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="visitorName">Nombre Completo</Label>
                      <Input
                        id="visitorName"
                        value={extractedData?.name || ""}
                        readOnly={!!extractedData}
                        placeholder={extractedData ? "Extraído del carnet" : "Escanee el carnet primero"}
                        className={extractedData ? "bg-green-50" : ""}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="idNumber">Cédula/ID</Label>
                      <Input
                        id="idNumber"
                        value={extractedData?.idNumber || ""}
                        readOnly={!!extractedData}
                        placeholder={extractedData ? "Extraído del carnet" : "Escanee el carnet primero"}
                        className={extractedData ? "bg-green-50" : ""}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="vehiclePlate">Placa del Vehículo (Opcional)</Label>
                      <Input id="vehiclePlate" placeholder="ABC-123" />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="visitDate">Fecha de Ingreso</Label>
                        <Input id="visitDate" type="date" value={currentDate} readOnly className="bg-blue-50" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="visitTime">Hora de Ingreso</Label>
                        <Input id="visitTime" type="time" value={currentTime} readOnly className="bg-blue-50" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="purpose">Motivo de la Visita</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Seleccione el motivo" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="family">Visita Familiar</SelectItem>
                          <SelectItem value="delivery">Entrega/Delivery</SelectItem>
                          <SelectItem value="maintenance">Mantenimiento</SelectItem>
                          <SelectItem value="business">Reunión de Negocios</SelectItem>
                          <SelectItem value="other">Otro</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="authorizedBy">Autorizado por</Label>
                      <Input id="authorizedBy" value={currentUser} readOnly className="bg-blue-50" />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="observations">Observaciones (Campo Manual)</Label>
                  <Textarea
                    id="observations"
                    placeholder="Ingrese observaciones adicionales sobre el visitante..."
                    className="min-h-[100px]"
                  />
                  <p className="text-sm text-muted-foreground">Este es el único campo que debe completar manualmente</p>
                </div>

                <div className="flex justify-end space-x-4">
                  <Button type="button" variant="outline">
                    Cancelar
                  </Button>
                  <Button type="submit" disabled={!capturedPhoto || !extractedData || isRegistering}>
                    {isRegistering ? "Registrando..." : "Registrar Visitante"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="active" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Users className="w-5 h-5 mr-2" />
                Visitantes Activos
              </CardTitle>
              <CardDescription>Visitantes actualmente en el condominio</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {visitors
                  .filter((v) => v.status === "approved")
                  .map((visitor) => (
                    <div key={visitor.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <img
                          src={visitor.photo || "/placeholder.svg"}
                          alt={visitor.name}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                        <div>
                          <h4 className="font-semibold">{visitor.name}</h4>
                          <p className="text-sm text-muted-foreground">ID: {visitor.idNumber}</p>
                          <p className="text-sm text-muted-foreground">
                            {visitor.visitDate} - {visitor.visitTime}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        {visitor.vehiclePlate && (
                          <Badge variant="outline">
                            <Car className="w-3 h-3 mr-1" />
                            {visitor.vehiclePlate}
                          </Badge>
                        )}
                        {getStatusBadge(visitor.status)}
                        <Button size="sm" variant="outline">
                          <Eye className="w-4 h-4 mr-1" />
                          Ver Detalles
                        </Button>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Clock className="w-5 h-5 mr-2" />
                Historial de Visitantes
              </CardTitle>
              <CardDescription>Registro completo de todas las visitas</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center space-x-4 mb-6">
                <div className="flex-1">
                  <Input placeholder="Buscar por nombre, ID o placa..." />
                </div>
                <Button variant="outline">
                  <Search className="w-4 h-4 mr-2" />
                  Buscar
                </Button>
              </div>

              <div className="space-y-4">
                {visitors.map((visitor) => (
                  <div key={visitor.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <img
                        src={visitor.photo || "/placeholder.svg"}
                        alt={visitor.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div>
                        <h4 className="font-medium">{visitor.name}</h4>
                        <p className="text-sm text-muted-foreground">
                          {visitor.visitDate} - {visitor.visitTime}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {visitor.purpose} • Autorizado por {visitor.authorizedBy}
                        </p>
                        {visitor.observations && (
                          <p className="text-xs text-muted-foreground italic">Obs: {visitor.observations}</p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {visitor.vehiclePlate && (
                        <Badge variant="outline" className="text-xs">
                          {visitor.vehiclePlate}
                        </Badge>
                      )}
                      {getStatusBadge(visitor.status)}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="alerts" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <AlertTriangle className="w-5 h-5 mr-2" />
                Alertas y Notificaciones
              </CardTitle>
              <CardDescription>Alertas de seguridad y notificaciones automáticas</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 border-l-4 border-yellow-500 bg-yellow-50 rounded-r-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-yellow-800">Visitante no autorizado detectado</h4>
                      <p className="text-sm text-yellow-700">
                        Persona no registrada detectada en el área de acceso - Hace 2 horas
                      </p>
                    </div>
                    <Badge variant="outline" className="text-yellow-700">
                      Pendiente
                    </Badge>
                  </div>
                </div>

                <div className="p-4 border-l-4 border-green-500 bg-green-50 rounded-r-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-green-800">Acceso vehicular autorizado</h4>
                      <p className="text-sm text-green-700">Vehículo ABC-123 ingresó correctamente - Hace 30 minutos</p>
                    </div>
                    <Badge variant="outline" className="text-green-700">
                      Resuelto
                    </Badge>
                  </div>
                </div>

                <div className="p-4 border-l-4 border-blue-500 bg-blue-50 rounded-r-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-blue-800">Carnet procesado automáticamente</h4>
                      <p className="text-sm text-blue-700">
                        María Elena Rodríguez registrada vía OCR - Hace 15 minutos
                      </p>
                    </div>
                    <Badge variant="outline" className="text-blue-700">
                      Información
                    </Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
