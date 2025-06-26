'use client'
import { useEffect, useState } from 'react'
import DeviceList from '@/components/deviceList'
import AddDeviceForm from '@/components/deviceform'
import { useRouter } from 'next/navigation'


export default function Dashboard() {

  const router = useRouter()
  const [issue, setIssue] = useState('')
  const [result, setResult] = useState('')

  useEffect(() => {
    const authed = localStorage.getItem('auth')
    if (authed !== '1') {
      router.push('/login')
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('auth')
    router.push('/login')
  }
  
  const handleSubmit = async () => {
    const res = await fetch('/api/assist', {
      method: 'POST',
      body: JSON.stringify({ issue }),
      headers: { 'Content-Type': 'application/json' },
    })
    const data = await res.json()
    setResult(data.result)
  }

  return (
    <main className="min-h-screen bg-fixed bg-cover bg-center"
      style={{ backgroundImage: "url('/bg02.jpg')" }}>
      <div className="min-h-screen bg-opacity-60 p-6">
        <div className="max-w-4xl mx-auto shadow-lg rounded p-6">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold text-gray-500">AI Medical Assistance Dashboard</h1>
            <button onClick={handleLogout} className="bg-gray-200 text-red-600 px-4 py-2 hover:underline rounded">
              Logout
            </button>
          </div>
          <DeviceList />
          <AddDeviceForm />
          <hr className="my-6" />
          <h1 className="text-2xl font-bold mb-4 text-white">AI Troubleshooter</h1>
          <input
            value={issue}
            onChange={(e) => setIssue(e.target.value)}
            className="border px-3 py-2 w-full mb-4 text-white"
            placeholder="Describe the issue..."
          />
          <button onClick={handleSubmit} className="bg-sky-950 text-white px-4 py-2 rounded">
            Troubleshoot
          </button>

          {result && (
            <div className="mt-6">
              <h2 className="font-semibold mb-2">Solution:</h2>
              <div className="bg-transparent border rounded p-4 shadow-md 
                        max-h-[300px] overflow-y-auto overflow-x-hidden 
                        whitespace-pre-wrap text-sm text-white font-semibold w-full">
                {result}
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
