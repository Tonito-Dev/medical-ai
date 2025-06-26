'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const router = useRouter()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    const res = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    })

    if (res.ok) {
      localStorage.setItem('auth', '1')
      router.push('/')
    } else {
      setError('Invalid username or password')
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100 text-black">
      
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/bg02.jpg')" }}
      />
      <div className="absolute inset-0 bg-black opacity-60" />

      <form onSubmit={handleLogin} className="relative z-10 bg-white p-6 rounded shadow-md w-full max-w-sm opacity-80">
        <h1 className="text-xl font-bold mb-4">Login</h1>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={e => setUsername(e.target.value)}
          className="w-full border p-2 rounded mb-3"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          className="w-full border p-2 rounded mb-3"
        />
        {error && <p className="text-red-600 text-sm mb-2">{error}</p>}
        <button className="bg-sky-950 text-gray-200 w-full py-2 rounded">Login</button>
        <p className="text-sm mt-3 text-center">
            Don’t have an account? <a href="/register" className="text-blue-600 hover:underline">Register</a>
        </p>
      </form>
    </main>
  )
}
