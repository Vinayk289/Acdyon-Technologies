import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#06070c] text-white flex flex-col items-center justify-center p-6 text-center">
      <h2 className="text-4xl font-extrabold mb-2">404 — Page Not Found</h2>
      <p className="text-gray-400 mb-6 font-mono text-sm">The requested page does not exist in Pulse Analytics.</p>
      <Link href="/" className="px-6 py-2.5 rounded-xl bg-indigo-600 text-white font-medium text-sm">
        Return Home
      </Link>
    </div>
  )
}
