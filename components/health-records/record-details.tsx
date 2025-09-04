"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { HealthRecord, MigrantWorker } from "@/lib/types"
import { Calendar, User, Stethoscope, Pill, TrendingUp, Globe, ArrowLeft } from "lucide-react"

interface RecordDetailsProps {
  record: HealthRecord
  worker: MigrantWorker
  onBack?: () => void
}

export function RecordDetails({ record, worker, onBack }: RecordDetailsProps) {
  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "emergency":
        return "destructive"
      case "vaccination":
        return "default"
      case "treatment":
        return "secondary"
      case "screening":
        return "outline"
      default:
        return "outline"
    }
  }

  const getSDGColor = (goal: number) => {
    switch (goal) {
      case 3:
        return "bg-green-500"
      case 8:
        return "bg-red-500"
      case 10:
        return "bg-purple-500"
      case 16:
        return "bg-blue-500"
      default:
        return "bg-gray-500"
    }
  }

  return (
    <div className="space-y-6">
      {onBack && (
        <Button variant="ghost" onClick={onBack} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Records
        </Button>
      )}

      {/* Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Stethoscope className="w-5 h-5" />
                Health Record Details
              </CardTitle>
              <CardDescription>Record ID: {record.id.slice(0, 8)}...</CardDescription>
            </div>
            <Badge variant={getTypeColor(record.type)} className="capitalize">
              {record.type}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-muted-foreground" />
                <div>
                  <p className="font-medium">{worker.name}</p>
                  <p className="text-sm text-muted-foreground">Worker ID: {worker.workerId}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-muted-foreground" />
                <div>
                  <p className="font-medium">{formatDate(record.date)}</p>
                  <p className="text-sm text-muted-foreground">Visit Date</p>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              {record.diagnosis && (
                <div>
                  <p className="font-medium">Diagnosis</p>
                  <p className="text-sm text-muted-foreground">{record.diagnosis}</p>
                </div>
              )}
              {record.followUpRequired && (
                <div>
                  <p className="font-medium">Follow-up Required</p>
                  <p className="text-sm text-muted-foreground">
                    {record.followUpDate ? formatDate(record.followUpDate) : "Date TBD"}
                  </p>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Symptoms */}
      {record.symptoms.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Symptoms</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {record.symptoms.map((symptom, index) => (
                <Badge key={index} variant="outline">
                  {symptom}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Vital Signs */}
      {Object.values(record.vitals).some((v) => v !== undefined) && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Vital Signs
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {record.vitals.bloodPressure && (
                <div>
                  <p className="text-sm font-medium">Blood Pressure</p>
                  <p className="text-2xl font-bold">{record.vitals.bloodPressure}</p>
                </div>
              )}
              {record.vitals.temperature && (
                <div>
                  <p className="text-sm font-medium">Temperature</p>
                  <p className="text-2xl font-bold">{record.vitals.temperature}°C</p>
                </div>
              )}
              {record.vitals.heartRate && (
                <div>
                  <p className="text-sm font-medium">Heart Rate</p>
                  <p className="text-2xl font-bold">{record.vitals.heartRate} bpm</p>
                </div>
              )}
              {record.vitals.weight && (
                <div>
                  <p className="text-sm font-medium">Weight</p>
                  <p className="text-2xl font-bold">{record.vitals.weight} kg</p>
                </div>
              )}
              {record.vitals.height && (
                <div>
                  <p className="text-sm font-medium">Height</p>
                  <p className="text-2xl font-bold">{record.vitals.height} cm</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Medications */}
      {record.medications.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Pill className="w-5 h-5" />
              Medications
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {record.medications.map((medication, index) => (
                <div key={index} className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">{medication.name}</h4>
                    <Badge variant="outline">{medication.dosage}</Badge>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-sm text-muted-foreground">
                    <p>Frequency: {medication.frequency}</p>
                    <p>Duration: {medication.duration}</p>
                    <p>Prescribed by: {medication.prescribedBy}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Notes */}
      {record.notes && (
        <Card>
          <CardHeader>
            <CardTitle>Clinical Notes</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-relaxed">{record.notes}</p>
          </CardContent>
        </Card>
      )}

      {/* SDG Alignment */}
      {record.sdgAlignment.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="w-5 h-5" />
              SDG Alignment
            </CardTitle>
            <CardDescription>
              This health record contributes to the following Sustainable Development Goals
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {record.sdgAlignment.map((sdg, index) => (
                <div key={index} className="flex items-start gap-3 p-3 border rounded-lg">
                  <div
                    className={`w-8 h-8 ${getSDGColor(sdg.goal)} rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0`}
                  >
                    {sdg.goal}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">Target {sdg.target}</p>
                    <p className="text-sm text-muted-foreground">{sdg.description}</p>
                    <p className="text-xs text-muted-foreground mt-1">Indicator: {sdg.indicator}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
