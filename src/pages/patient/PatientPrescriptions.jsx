import Card from '../../components/ui/Card'
import Table from '../../components/ui/Table'
import Badge from '../../components/ui/Badge'
import { prescriptions } from '../../data/mockData'

const columns = [
  { key: 'id', header: 'Rx ID' },
  { key: 'medicine', header: 'Medicine' },
  { key: 'dosage', header: 'Dosage' },
  { key: 'doctor', header: 'Prescribed By' },
  { key: 'date', header: 'Date' },
  { key: 'status', header: 'Status', render: (r) => <Badge status={r.status} /> },
]

export default function PatientPrescriptions() {
  return (
    <Card>
      <h2 className="font-semibold text-lg mb-6">My Prescriptions</h2>
      <Table columns={columns} data={prescriptions} />
    </Card>
  )
}
