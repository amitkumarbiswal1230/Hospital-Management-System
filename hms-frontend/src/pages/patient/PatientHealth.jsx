import Card from '../../components/ui/Card'
import PatientTrendChart from '../../components/charts/PatientTrendChart'
import Badge from '../../components/ui/Badge'
import { FiHeart, FiActivity, FiThermometer, FiWind } from 'react-icons/fi'

const VITALS = [
  { icon: FiHeart, label: 'Heart Rate', value: '72 bpm', status: 'Normal' },
  { icon: FiActivity, label: 'Blood Pressure', value: '118/76 mmHg', status: 'Normal' },
  { icon: FiThermometer, label: 'Temperature', value: '98.4°F', status: 'Normal' },
  { icon: FiWind, label: 'Oxygen Saturation', value: '98%', status: 'Normal' },
]

export default function PatientHealth() {
  return (
    <div className="space-y-5">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {VITALS.map((v) => (
          <Card key={v.label}>
            <div className="w-11 h-11 rounded-xl bg-primary-50 dark:bg-white/5 text-primary-600 dark:text-primary-300 flex items-center justify-center mb-4">
              <v.icon size={19} />
            </div>
            <p className="text-xl font-bold font-display">{v.value}</p>
            <p className="text-xs text-slate-400 mb-2">{v.label}</p>
            <Badge status="Active">{v.status}</Badge>
          </Card>
        ))}
      </div>
      <Card>
        <h3 className="font-semibold mb-1">Visit Frequency</h3>
        <p className="text-xs text-slate-400 mb-2">Your check-ins over the last 7 months</p>
        <PatientTrendChart />
      </Card>
    </div>
  )
}
