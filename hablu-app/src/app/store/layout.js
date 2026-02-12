// app/store/layout.js
import Link from 'next/link' // 1. Always import Link

export default function StoreLayout({ children }) {
  return (
    <div style={{ display: 'flex' }}>
      {/* SIDEBAR */}
      <aside style={{ width: '200px', background: '#f4f4f4', padding: '20px' }}>
        <h2>Catalog</h2>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          
          {/* 2. Use Link with the 'href' attribute */}
          <Link href="/store/products/apple">
            Apple Store
          </Link>
          
          <Link href="/store/products/samsung">
            Samsung Store
          </Link>
          
        </nav>
      </aside>

      <main style={{ padding: '20px' }}>
        {children}
      </main>
    </div>
  )
}