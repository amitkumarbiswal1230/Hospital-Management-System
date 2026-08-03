import { useMemo, useState } from 'react'
import { FiPlus } from 'react-icons/fi'
import Card from '../../components/ui/Card'
import Table from '../../components/ui/Table'
import SearchBar from '../../components/ui/SearchBar'
import Button from '../../components/ui/Button'
import Badge from '../../components/ui/Badge'
import { patientQueue } from '../../data/mockData'
import { useDebounce } from '../../hooks/useDebounce'

const columns = [
  { key: 'id', header: 'Patient ID' },
  { key: 'name', header: 'Name' },
  { key: 'age', header: 'Age' },
  { key: 'reason', header: 'Visit Reason' },
  { key: 'time', header: 'Time' },
  { key: 'status', header: 'Status', render: (r) => <Badge status={r.status} /> },
]

export default function AdminPatients() {
  const [search, setSearch] = useState('')
  const debounced = useDebounce(search)

  const filtered = useMemo(
    () => patientQueue.filter((p) => p.name.toLowerCase().includes(debounced.toLowerCase())),
    [debounced]
  )

  return (
    <Card>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="font-semibold text-lg">Patient Records</h2>
          <p className="text-xs text-slate-400">9,420 total patients on file</p>
        </div>
        <div className="flex gap-3">
          <SearchBar value={search} onChange={setSearch} placeholder="Search patients…" className="w-60" />
          <Button icon={FiPlus} size="sm">Register Patient</Button>
        </div>
      </div>
      <Table columns={columns} data={filtered} />
    </Card>
  )
}
