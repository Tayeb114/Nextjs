// app/not-found.js
import Link from 'next/link'

export default function NotFound() {
  return (
    <div>
      <h2>Page Not Found</h2>
      <p>Could not find the requested product.</p>
      <Link href="/store/products/apple">Return to Store</Link>
    </div>
  )
}