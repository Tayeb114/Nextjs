import React from 'react'
import Link from 'next/link'

// Remember: Capitalize "Layout"
const AboutLayout = ({ children }) => {
  return (
    <section style={{ border: '2px solid #ccc', padding: '20px' }}>
     
      <main>
        {children}
      </main>
    </section>
  )
}

export default AboutLayout