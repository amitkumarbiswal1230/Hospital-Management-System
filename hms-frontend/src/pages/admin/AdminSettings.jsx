import { useState } from 'react'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'

export default function AdminSettings() {
  const { user } = useAuth()
  const { push } = useToast()
  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '', notifications: true })

  const handleSave = (e) => {
    e.preventDefault()
    push('Settings saved successfully.', 'success')
  }

  return (
    <div className="grid lg:grid-cols-3 gap-5">
      <Card className="lg:col-span-2">
        <h3 className="font-semibold mb-5">Profile Settings</h3>
        <form onSubmit={handleSave} className="space-y-4 max-w-md">
          <div>
            <label className="text-sm font-medium mb-1.5 block">Full Name</label>
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-field" />
          </div>
          <div>
            <label className="text-sm font-medium mb-1.5 block">Email Address</label>
            <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input-field" />
          </div>
          <label className="flex items-center gap-2 text-sm text-slate-500">
            <input type="checkbox" checked={form.notifications} onChange={(e) => setForm({ ...form, notifications: e.target.checked })} className="rounded" />
            Email me about weekly performance summaries
          </label>
          <Button type="submit">Save Changes</Button>
        </form>
      </Card>
      <Card>
        <h3 className="font-semibold mb-4">Account</h3>
        <div className="flex items-center gap-3 mb-5">
          <span className="w-14 h-14 rounded-full bg-gradient-to-br from-primary-600 to-accent-500 text-white flex items-center justify-center text-lg font-semibold">
            {user?.avatar}
          </span>
          <div>
            <p className="font-semibold">{user?.name}</p>
            <p className="text-xs text-slate-400 capitalize">{user?.role} · {user?.id}</p>
          </div>
        </div>
        <p className="text-xs text-slate-400 leading-relaxed">
          Admin accounts have full access to doctor onboarding, patient records and billing configuration.
        </p>
      </Card>
    </div>
  )
}
