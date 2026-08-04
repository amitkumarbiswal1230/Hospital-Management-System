import { useMemo, useState } from 'react'
import Card from '../../components/ui/Card'
import Table from '../../components/ui/Table'
import SearchBar from '../../components/ui/SearchBar'
import FilterSelect from '../../components/ui/FilterSelect'
import Badge from '../../components/ui/Badge'
import { appointmentsToday } from '../../data/mockData'
import { useDebounce } from '../../hooks/useDebounce'

const STATUS_OPTIONS = ['All', 'Confirmed', 'Waiting', 'Cancelled']

const columns = [
  { key: 'id', header: 'Appointment ID' },
  { key: 'patient', header: 'Patient' },
  { key: 'doctor', header: 'Doctor' },
  { key: 'dept', header: 'Department' },
  { key: 'time', header: 'Time' },
  { key: 'status', header: 'Status', render: (r) => <Badge status={r.status} /> },
]

export default function AdminAppointments() {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('All')
  const debounced = useDebounce(search)

  const filtered = useMemo(
    () => appointmentsToday.filter((a) =>
      (status === 'All' || a.status === status) &&
      a.patient.toLowerCase().includes(debounced.toLowerCase())
    ),
    [debounced, status]
  )

  return (
    <Card>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="font-semibold text-lg">Appointments</h2>
          <p className="text-xs text-slate-400">312 scheduled today</p>
        </div>
        <div className="flex gap-3">
          <SearchBar value={search} onChange={setSearch} placeholder="Search by patient…" className="w-56" />
          <FilterSelect value={status} onChange={setStatus} options={STATUS_OPTIONS} label="Filter by status" />
        </div>
      </div>
      <Table columns={columns} data={filtered} />
    </Card>
  )
}
