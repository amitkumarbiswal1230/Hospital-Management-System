import Card from '../../components/ui/Card'
import RevenueChart from '../../components/charts/RevenueChart'
import DepartmentPie from '../../components/charts/DepartmentPie'
import PatientTrendChart from '../../components/charts/PatientTrendChart'

export default function AdminReports() {
  return (
    <div className="space-y-5">
      <div className="grid lg:grid-cols-3 gap-5">
        <Card className="lg:col-span-2">
          <h3 className="font-semibold mb-1">Revenue Trend</h3>
          <p className="text-xs text-slate-400 mb-2">Last 7 months, all departments combined</p>
          <RevenueChart />
        </Card>
        <Card>
          <h3 className="font-semibold mb-1">Department Load</h3>
          <p className="text-xs text-slate-400 mb-2">Current active patient share</p>
          <DepartmentPie />
        </Card>
      </div>
      <Card>
        <h3 className="font-semibold mb-1">Patient Volume</h3>
        <p className="text-xs text-slate-400 mb-2">New + returning patients per month</p>
        <PatientTrendChart />
      </Card>
    </div>
  )
}
