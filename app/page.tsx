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
    <main className="p-6 max-w-3xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Welcome To Medical Devices Assistance Dashboard</h1>
        <button onClick={handleLogout} className="text-red-600 hover:underline">
          Logout
        </button>
      </div>
      <DeviceList />
      <AddDeviceForm />
      <hr className="my-6" />
      <h1 className="text-2xl font-bold mb-4">AI Troubleshooter</h1>
      <input
        value={issue}
        onChange={(e) => setIssue(e.target.value)}
        className="border px-3 py-2 w-full mb-4"
        placeholder="Describe the issue..."
      />
      <button onClick={handleSubmit} className="bg-blue-600 text-white px-4 py-2 rounded">
        Troubleshoot
      </button>

      {result && (
        <div className="mt-6">
          <h2 className="font-semibold mb-2">Solution:</h2>
          <div className="bg-black border border-black rounded p-4 shadow-md 
                    max-h-[300px] overflow-y-auto overflow-x-hidden 
                    whitespace-pre-wrap text-sm text-white w-full">
            {result}
          </div>
        </div>
      )}
    </main>
  )
}
