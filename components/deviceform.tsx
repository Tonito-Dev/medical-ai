'use client'
import { useState } from 'react'

export default function AddDeviceForm() {
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({
    name: '',
    model: '',
    description: '',
    troubleshooting: ''
  })

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: any) => {
    e.preventDefault()

    const payload = {
      ...form,
      troubleshooting: form.troubleshooting
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean)
    }

    const res = await fetch('/api/device', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })

    if (res.ok) {
      setForm({ name: '', model: '', description: '', troubleshooting: '' })
      setOpen(false)
    } else {
      alert("Failed to add device.")
    }
  }

  return (
    <div className="mt-6">
      <button onClick={() => setOpen(true)} className="bg-sky-950 text-gray-200 px-4 py-2 rounded">
        + Add Device
      </button>

      {open && (
        <div className="fixed inset-0 bg-opacity-40 flex items-center justify-center z-50"
          style={{ backgroundImage: "url('/bg02.jpg')" }}>
          <div className="bg-white p-6 rounded shadow-lg w-[90%] max-w-lg text-black">
            <h2 className="text-lg font-bold mb-4">Add New Device</h2>
            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                name="name"
                placeholder="Device Name"
                value={form.name}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded"
              />
              <input
                name="model"
                placeholder="Model"
                value={form.model}
                onChange={handleChange}
                className="w-full border px-3 py-2 rounded"
              />
              <textarea
                name="description"
                placeholder="Description"
                value={form.description}
                onChange={handleChange}
                rows={3}
                className="w-full border px-3 py-2 rounded"
              />
              <textarea
                name="troubleshooting"
                placeholder="Troubleshooting steps (one per line)"
                value={form.troubleshooting}
                onChange={handleChange}
                rows={4}
                className="w-full border px-3 py-2 rounded"
              />
              <div className="flex justify-end space-x-2">
                <button type="submit" className="bg-sky-950 text-gray-200 px-4 py-2 rounded">
                  Save
                </button>
                <button onClick={() => setOpen(false)} className="bg-red-600 text-gray-200 px-4 py-2 rounded">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
