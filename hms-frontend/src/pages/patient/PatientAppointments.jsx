import { useState } from 'react'
import { FiPlus } from 'react-icons/fi'
import Card from '../../components/ui/Card'
import Table from '../../components/ui/Table'
import Button from '../../components/ui/Button'
import Badge from '../../components/ui/Badge'
import Modal from '../../components/ui/Modal'
import { appointmentsToday, doctors } from '../../data/mockData'
import { useToast } from '../../context/ToastContext'

const columns = [
  { key: 'id', header: 'ID' },
  { key: 'doctor', header: 'Doctor' },
  { key: 'dept', header: 'Department' },
  { key: 'time', header: 'Time' },
  { key: 'status', header: 'Status', render: (r) => <Badge status={r.status} /> },
]

export default function PatientAppointments() {
  const [open, setOpen] = useState(false)
  const { push } = useToast()

  const handleBook = (e) => {
    e.preventDefault()
    setOpen(false)
    push('Appointment request sent — awaiting confirmation.', 'success')
  }

  return (
    <Card>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="font-semibold text-lg">My Appointments</h2>
          <p className="text-xs text-slate-400">Manage upcoming and past visits</p>
        </div>
        <Button icon={FiPlus} size="sm" onClick={() => setOpen(true)}>Book Appointment</Button>
      </div>
      <Table columns={columns} data={appointmentsToday} />

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Book an Appointment"
        footer={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
            <Button form="booking-form" type="submit">Confirm Booking</Button>
          </>
        }
      >
        <form id="booking-form" onSubmit={handleBook} className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-1.5 block">Department</label>
            <select required className="input-field">
              <option value="">Select a department</option>
              <option>Cardiology</option>
              <option>Neurology</option>
              <option>Orthopedics</option>
              <option>Pediatrics</option>
              <option>Dermatology</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium mb-1.5 block">Doctor</label>
            <select required className="input-field">
              <option value="">Select a doctor</option>
              {doctors.map((d) => <option key={d.id}>{d.name}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm font-medium mb-1.5 block">Date</label>
              <input type="date" required className="input-field" />
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block">Time</label>
              <input type="time" required className="input-field" />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium mb-1.5 block">Reason for Visit</label>
            <textarea rows={3} placeholder="Briefly describe your symptoms…" className="input-field resize-none" />
          </div>
        </form>
      </Modal>
    </Card>
  )
}
