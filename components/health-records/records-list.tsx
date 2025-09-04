"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { healthDataStore } from "@/lib/data-store"
import type { HealthRecord, MigrantWorker } from "@/lib/types"
import { Search, Plus, Eye, Calendar, User } from "lucide-react"

interface RecordsListProps {
  onCreateRecord?: () => void
  onViewRecord?: (record: HealthRecord) => void
}

export function RecordsList({ onCreateRecord, onViewRecord }: RecordsListProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState<string>("all")
  const [records] = useState<HealthRecord[]>(healthDataStore.getHealthRecords())
  const [workers] = useState<MigrantWorker[]>(healthDataStore.getWorkers())

  const getWorkerById = (workerId: string) => {
    return workers.find((w) => w.id === workerId)
  }

  const filteredRecords = records.filter((record) => {
    const worker = getWorkerById(record.workerId)
    const matchesSearch =
      !searchTerm ||
      worker?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      worker?.workerId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.diagnosis?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.notes.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesType = filterType === "all" || record.type === filterType

    return matchesSearch && matchesType
  })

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

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Health Records</h2>
          <p className="text-muted-foreground">Manage and view health records for migrant workers</p>
        </div>
        {onCreateRecord && (
          <Button onClick={onCreateRecord}>
            <Plus className="w-4 h-4 mr-2" />
            New Record
          </Button>
        )}
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search by worker name, ID, diagnosis, or notes..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="w-full md:w-48">
              <Select value={filterType} onValueChange={setFilterType}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="checkup">Checkup</SelectItem>
                  <SelectItem value="vaccination">Vaccination</SelectItem>
                  <SelectItem value="treatment">Treatment</SelectItem>
                  <SelectItem value="emergency">Emergency</SelectItem>
                  <SelectItem value="screening">Screening</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Records List */}
      <div className="space-y-4">
        {filteredRecords.length > 0 ? (
          filteredRecords.map((record) => {
            const worker = getWorkerById(record.workerId)
            return (
              <Card key={record.id} className="hover:shadow-md transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <Badge variant={getTypeColor(record.type)} className="capitalize">
                          {record.type}
                        </Badge>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Calendar className="w-3 h-3" />
                          {formatDate(record.date)}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 mb-2">
                        <User className="w-4 h-4 text-muted-foreground" />
                        <span className="font-medium">{worker?.name || "Unknown Worker"}</span>
                        <span className="text-sm text-muted-foreground">({worker?.workerId || "N/A"})</span>
                      </div>

                      {record.diagnosis && (
                        <p className="text-sm text-muted-foreground mb-2">
                          <strong>Diagnosis:</strong> {record.diagnosis}
                        </p>
                      )}

                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {record.notes || "No additional notes"}
                      </p>

                      {record.followUpRequired && (
                        <div className="mt-2">
                          <Badge variant="outline" className="text-xs">
                            Follow-up Required
                          </Badge>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col items-end gap-2">
                      {onViewRecord && (
                        <Button variant="outline" size="sm" onClick={() => onViewRecord(record)}>
                          <Eye className="w-4 h-4 mr-2" />
                          View Details
                        </Button>
                      )}

                      <div className="text-xs text-muted-foreground">
                        {record.sdgAlignment.length} SDG{record.sdgAlignment.length !== 1 ? "s" : ""} aligned
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })
        ) : (
          <Card>
            <CardContent className="pt-6">
              <div className="text-center py-8">
                <p className="text-muted-foreground mb-4">
                  {searchTerm || filterType !== "all"
                    ? "No records match your search criteria"
                    : "No health records found"}
                </p>
                {onCreateRecord && (
                  <Button onClick={onCreateRecord}>
                    <Plus className="w-4 h-4 mr-2" />
                    Create First Record
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
