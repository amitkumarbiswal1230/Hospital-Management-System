import { useState } from 'react'
import { FiPlus } from 'react-icons/fi'
import Card from '../../components/ui/Card'
import Table from '../../components/ui/Table'
import Button from '../../components/ui/Button'
import Badge from '../../components/ui/Badge'
import Modal from '../../components/ui/Modal'
import { prescriptions } from '../../data/mockData'
import { useToast } from '../../context/ToastContext'

const columns = [
  { key: 'id', header: 'Rx ID' },
  { key: 'medicine', header: 'Medicine' },
  { key: 'dosage', header: 'Dosage' },
  { key: 'date', header: 'Date Issued' },
  { key: 'status', header: 'Status', render: (r) => <Badge status={r.status} /> },
]

export default function DoctorPrescriptions() {
  const [open, setOpen] = useState(false)
  const { push } = useToast()

  const handleCreate = (e) => {
    e.preventDefault()
    setOpen(false)
    push('Prescription created and sent to patient.', 'success')
  }

  return (
    <Card>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-semibold text-lg">Prescription Management</h2>
        <Button icon={FiPlus} size="sm" onClick={() => setOpen(true)}>New Prescription</Button>
      </div>
      <Table columns={columns} data={prescriptions} />

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="New Prescription"
        footer={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
            <Button form="rx-form" type="submit">Issue Prescription</Button>
          </>
        }
      >
        <form id="rx-form" onSubmit={handleCreate} className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-1.5 block">Patient</label>
            <input required placeholder="Search patient by name or ID" className="input-field" />
          </div>
          <div>
            <label className="text-sm font-medium mb-1.5 block">Medicine</label>
            <input required placeholder="e.g. Amoxicillin 500mg" className="input-field" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm font-medium mb-1.5 block">Dosage</label>
              <input required placeholder="e.g. 1 tablet twice daily" className="input-field" />
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block">Duration</label>
              <input required placeholder="e.g. 7 days" className="input-field" />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium mb-1.5 block">Notes</label>
            <textarea rows={3} placeholder="Additional instructions…" className="input-field resize-none" />
          </div>
        </form>
      </Modal>
    </Card>
  )
}
