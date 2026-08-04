import { useMemo, useState } from 'react'
import { FiPlus, FiStar } from 'react-icons/fi'
import Card from '../../components/ui/Card'
import Table from '../../components/ui/Table'
import SearchBar from '../../components/ui/SearchBar'
import Button from '../../components/ui/Button'
import Badge from '../../components/ui/Badge'
import { doctors } from '../../data/mockData'
import { useDebounce } from '../../hooks/useDebounce'

const columns = [
  { key: 'name', header: 'Doctor', render: (r) => (
    <div className="flex items-center gap-3">
      <span className="w-9 h-9 rounded-full bg-gradient-to-br from-primary-600 to-accent-500 text-white text-xs font-semibold flex items-center justify-center">{r.avatar}</span>
      <span className="font-medium text-slate-700 dark:text-slate-200">{r.name}</span>
    </div>
  )},
  { key: 'specialty', header: 'Specialty' },
  { key: 'experience', header: 'Experience', render: (r) => `${r.experience} yrs` },
  { key: 'rating', header: 'Rating', render: (r) => (
    <span className="flex items-center gap-1"><FiStar className="text-amber-400" size={14} fill="currentColor" /> {r.rating}</span>
  )},
  { key: 'patients', header: 'Patients', render: (r) => r.patients.toLocaleString() },
  { key: 'available', header: 'Status', render: (r) => <Badge status={r.available ? 'Confirmed' : 'Cancelled'}>{r.available ? 'Available' : 'Booked'}</Badge> },
]

export default function AdminDoctors() {
  const [search, setSearch] = useState('')
  const debounced = useDebounce(search)

  const filtered = useMemo(
    () => doctors.filter((d) => d.name.toLowerCase().includes(debounced.toLowerCase()) || d.specialty.toLowerCase().includes(debounced.toLowerCase())),
    [debounced]
  )

  return (
    <Card>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="font-semibold text-lg">Doctors Directory</h2>
          <p className="text-xs text-slate-400">{doctors.length} registered specialists</p>
        </div>
        <div className="flex gap-3">
          <SearchBar value={search} onChange={setSearch} placeholder="Search doctors…" className="w-60" />
          <Button icon={FiPlus} size="sm">Add Doctor</Button>
        </div>
      </div>
      <Table columns={columns} data={filtered} />
    </Card>
  )
}
