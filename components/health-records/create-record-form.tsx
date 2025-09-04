"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { healthDataStore } from "@/lib/data-store"
import { useAuth } from "@/lib/auth-context"
import type { HealthRecord, Medication, SDGAlignment } from "@/lib/types"
import { Plus, X, Loader2 } from "lucide-react"

interface CreateRecordFormProps {
  workerId?: string
  onSuccess?: (record: HealthRecord) => void
  onCancel?: () => void
}

export function CreateRecordForm({ workerId, onSuccess, onCancel }: CreateRecordFormProps) {
  const { user } = useAuth()
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    workerId: workerId || "",
    type: "" as "checkup" | "vaccination" | "treatment" | "emergency" | "screening",
    date: new Date().toISOString().split("T")[0],
    diagnosis: "",
    symptoms: [] as string[],
    notes: "",
    followUpRequired: false,
    followUpDate: "",
    // Vitals
    bloodPressure: "",
    temperature: "",
    heartRate: "",
    weight: "",
    height: "",
  })

  const [medications, setMedications] = useState<Medication[]>([])
  const [newSymptom, setNewSymptom] = useState("")
  const [newMedication, setNewMedication] = useState({
    name: "",
    dosage: "",
    frequency: "",
    duration: "",
  })

  const workers = healthDataStore.getWorkers()

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const addSymptom = () => {
    if (newSymptom.trim()) {
      setFormData((prev) => ({
        ...prev,
        symptoms: [...prev.symptoms, newSymptom.trim()],
      }))
      setNewSymptom("")
    }
  }

  const removeSymptom = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      symptoms: prev.symptoms.filter((_, i) => i !== index),
    }))
  }

  const addMedication = () => {
    if (newMedication.name.trim()) {
      setMedications((prev) => [
        ...prev,
        {
          ...newMedication,
          prescribedBy: user?.name || "Unknown",
        },
      ])
      setNewMedication({ name: "", dosage: "", frequency: "", duration: "" })
    }
  }

  const removeMedication = (index: number) => {
    setMedications((prev) => prev.filter((_, i) => i !== index))
  }

  const getSDGAlignment = (type: string): SDGAlignment[] => {
    const alignments: SDGAlignment[] = []

    // All health records align with SDG 3
    alignments.push({
      goal: 3,
      target: "3.8",
      indicator: "3.8.1",
      description: "Achieve universal health coverage for migrant workers",
    })

    // Preventive care aligns with SDG 10 (Reduced Inequalities)
    if (type === "screening" || type === "vaccination") {
      alignments.push({
        goal: 10,
        target: "10.2",
        indicator: "10.2.1",
        description: "Promote social, economic and political inclusion of migrant workers",
      })
    }

    // Occupational health aligns with SDG 8
    if (type === "checkup" || type === "treatment") {
      alignments.push({
        goal: 8,
        target: "8.8",
        indicator: "8.8.1",
        description: "Protect labour rights and promote safe working environments",
      })
    }

    return alignments
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const vitals = {
        bloodPressure: formData.bloodPressure || undefined,
        temperature: formData.temperature ? Number.parseFloat(formData.temperature) : undefined,
        heartRate: formData.heartRate ? Number.parseInt(formData.heartRate) : undefined,
        weight: formData.weight ? Number.parseFloat(formData.weight) : undefined,
        height: formData.height ? Number.parseFloat(formData.height) : undefined,
      }

      const record = healthDataStore.createHealthRecord({
        workerId: formData.workerId,
        providerId: user?.id,
        type: formData.type,
        date: new Date(formData.date),
        diagnosis: formData.diagnosis || undefined,
        symptoms: formData.symptoms,
        medications,
        vitals,
        notes: formData.notes,
        followUpRequired: formData.followUpRequired,
        followUpDate: formData.followUpDate ? new Date(formData.followUpDate) : undefined,
        attachments: [],
        sdgAlignment: getSDGAlignment(formData.type),
      })

      onSuccess?.(record)
    } catch (error) {
      console.error("Failed to create health record:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle>Create Health Record</CardTitle>
        <CardDescription>Add a new health record for a migrant worker</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="workerId">Worker</Label>
              <Select
                value={formData.workerId}
                onValueChange={(value) => handleInputChange("workerId", value)}
                disabled={!!workerId}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select worker" />
                </SelectTrigger>
                <SelectContent>
                  {workers.map((worker) => (
                    <SelectItem key={worker.id} value={worker.id}>
                      {worker.name} ({worker.workerId})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="type">Record Type</Label>
              <Select value={formData.type} onValueChange={(value) => handleInputChange("type", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="checkup">Regular Checkup</SelectItem>
                  <SelectItem value="vaccination">Vaccination</SelectItem>
                  <SelectItem value="treatment">Treatment</SelectItem>
                  <SelectItem value="emergency">Emergency</SelectItem>
                  <SelectItem value="screening">Health Screening</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <Input
                id="date"
                type="date"
                value={formData.date}
                onChange={(e) => handleInputChange("date", e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="diagnosis">Diagnosis (Optional)</Label>
              <Input
                id="diagnosis"
                value={formData.diagnosis}
                onChange={(e) => handleInputChange("diagnosis", e.target.value)}
                placeholder="Enter diagnosis if applicable"
              />
            </div>
          </div>

          {/* Symptoms */}
          <div className="space-y-4">
            <Label>Symptoms</Label>
            <div className="flex gap-2">
              <Input
                value={newSymptom}
                onChange={(e) => setNewSymptom(e.target.value)}
                placeholder="Add symptom"
                onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addSymptom())}
              />
              <Button type="button" onClick={addSymptom} size="sm">
                <Plus className="w-4 h-4" />
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {formData.symptoms.map((symptom, index) => (
                <Badge key={index} variant="secondary" className="gap-1">
                  {symptom}
                  <button type="button" onClick={() => removeSymptom(index)} className="ml-1 hover:text-destructive">
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              ))}
            </div>
          </div>

          {/* Vitals */}
          <div className="space-y-4">
            <Label className="text-base font-semibold">Vital Signs</Label>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <div className="space-y-2">
                <Label htmlFor="bloodPressure">Blood Pressure</Label>
                <Input
                  id="bloodPressure"
                  value={formData.bloodPressure}
                  onChange={(e) => handleInputChange("bloodPressure", e.target.value)}
                  placeholder="120/80"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="temperature">Temperature (°C)</Label>
                <Input
                  id="temperature"
                  type="number"
                  step="0.1"
                  value={formData.temperature}
                  onChange={(e) => handleInputChange("temperature", e.target.value)}
                  placeholder="36.5"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="heartRate">Heart Rate (bpm)</Label>
                <Input
                  id="heartRate"
                  type="number"
                  value={formData.heartRate}
                  onChange={(e) => handleInputChange("heartRate", e.target.value)}
                  placeholder="72"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="weight">Weight (kg)</Label>
                <Input
                  id="weight"
                  type="number"
                  step="0.1"
                  value={formData.weight}
                  onChange={(e) => handleInputChange("weight", e.target.value)}
                  placeholder="70.5"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="height">Height (cm)</Label>
                <Input
                  id="height"
                  type="number"
                  value={formData.height}
                  onChange={(e) => handleInputChange("height", e.target.value)}
                  placeholder="175"
                />
              </div>
            </div>
          </div>

          {/* Medications */}
          <div className="space-y-4">
            <Label className="text-base font-semibold">Medications</Label>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
              <Input
                value={newMedication.name}
                onChange={(e) => setNewMedication((prev) => ({ ...prev, name: e.target.value }))}
                placeholder="Medication name"
              />
              <Input
                value={newMedication.dosage}
                onChange={(e) => setNewMedication((prev) => ({ ...prev, dosage: e.target.value }))}
                placeholder="Dosage"
              />
              <Input
                value={newMedication.frequency}
                onChange={(e) => setNewMedication((prev) => ({ ...prev, frequency: e.target.value }))}
                placeholder="Frequency"
              />
              <div className="flex gap-2">
                <Input
                  value={newMedication.duration}
                  onChange={(e) => setNewMedication((prev) => ({ ...prev, duration: e.target.value }))}
                  placeholder="Duration"
                />
                <Button type="button" onClick={addMedication} size="sm">
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            </div>
            <div className="space-y-2">
              {medications.map((med, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">{med.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {med.dosage} • {med.frequency} • {med.duration}
                    </p>
                  </div>
                  <Button type="button" variant="ghost" size="sm" onClick={() => removeMedication(index)}>
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes">Notes</Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => handleInputChange("notes", e.target.value)}
              placeholder="Additional notes about the visit..."
              rows={4}
            />
          </div>

          {/* Follow-up */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="followUp"
                checked={formData.followUpRequired}
                onCheckedChange={(checked) => handleInputChange("followUpRequired", checked)}
              />
              <Label htmlFor="followUp">Follow-up required</Label>
            </div>
            {formData.followUpRequired && (
              <div className="space-y-2">
                <Label htmlFor="followUpDate">Follow-up Date</Label>
                <Input
                  id="followUpDate"
                  type="date"
                  value={formData.followUpDate}
                  onChange={(e) => handleInputChange("followUpDate", e.target.value)}
                />
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-4 pt-4">
            <Button type="submit" disabled={isLoading || !formData.workerId || !formData.type}>
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Creating Record...
                </>
              ) : (
                "Create Health Record"
              )}
            </Button>
            {onCancel && (
              <Button type="button" variant="outline" onClick={onCancel}>
                Cancel
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
