import { useMemo, useState } from 'react'
import Card from '../../components/ui/Card'
import Table from '../../components/ui/Table'
import SearchBar from '../../components/ui/SearchBar'
import Badge from '../../components/ui/Badge'
import { patientQueue } from '../../data/mockData'
import { useDebounce } from '../../hooks/useDebounce'

const columns = [
  { key: 'id', header: 'Patient ID' },
  { key: 'name', header: 'Name' },
  { key: 'age', header: 'Age' },
  { key: 'reason', header: 'Reason for Visit' },
  { key: 'status', header: 'Status', render: (r) => <Badge status={r.status} /> },
]

export default function DoctorPatients() {
  const [search, setSearch] = useState('')
  const debounced = useDebounce(search)
  const filtered = useMemo(
    () => patientQueue.filter((p) => p.name.toLowerCase().includes(debounced.toLowerCase())),
    [debounced]
  )

  return (
    <Card>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <h2 className="font-semibold text-lg">My Patients</h2>
        <SearchBar value={search} onChange={setSearch} placeholder="Search my patients…" className="w-60" />
      </div>
      <Table columns={columns} data={filtered} />
    </Card>
  )
}
