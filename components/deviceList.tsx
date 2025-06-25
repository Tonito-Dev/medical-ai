'use client'
import { useEffect, useState } from 'react'
import { Device } from '@/lib/data'

export default function DeviceList() {
  const [devices, setDevices] = useState<Device[]>([])
  const [selected, setSelected] = useState<Device | null>(null)
  const [mode, setMode] = useState<'detail' | 'troubleshoot' | null>(null)

  useEffect(() => {
    fetch('/api/device')
      .then(res => res.json())
      .then(setDevices)
  }, [])

  const handleSelect = (device: Device) => {
    setSelected(device)
    setMode(null)
  }

  return (
    <div className="space-y-4">
      {/* Scrollable device list */}
        <h2 className="text-lg font-semibold mb-2">Devices</h2>
        <div className="max-h-[300px] overflow-y-auto border rounded p-2 bg-white shadow-sm text-black">
          <ul className="space-y-2">
            {devices.map((device, i) => (
              <li
                key={i}
                onClick={() => handleSelect(device)}
                className={`p-2 border rounded cursor-pointer hover:bg-blue-50 ${
                  selected?.name === device.name ? 'bg-blue-100' : ''
                }`}
              >
                {device.name}
              </li>
            ))}
          </ul>
        </div>


      {/* Detail + Troubleshoot Buttons + Display */}
      <div className="flex-1">
        {selected ? (
          <>
            <h3 className="text-lg font-semibold mb-2">{selected.name}</h3>
            <div className="space-x-2 mb-3">
              <button
                className="bg-blue-600 text-white px-3 py-1 rounded"
                onClick={() => setMode('detail')}
              >
                View Details
              </button>
              <button
                className="bg-green-600 text-white px-3 py-1 rounded"
                onClick={() => setMode('troubleshoot')}
              >
                Standard Troubleshooting
              </button>
            </div>

            {mode === 'detail' && (
              <div className="bg-gray-100 p-4 rounded text-sm shadow-inner text-black">
                <p><strong>Model:</strong> {selected.model}</p>
                <p className="mt-2">{selected.description}</p>
              </div>
            )}

            {mode === 'troubleshoot' && (
              <div className="bg-gray-100 p-4 rounded text-sm shadow-inner text-black">
                <p className="font-semibold mb-1">Steps:</p>
                <ul className="list-disc pl-5">
                  {selected.troubleshooting.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ul>
              </div>
            )}
          </>
        ) : (
          <p className="text-gray-500 mt-4">Select a device to view details or troubleshoot.</p>
        )}
      </div>
    </div>
  )
}
