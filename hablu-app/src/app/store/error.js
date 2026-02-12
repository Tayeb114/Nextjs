'use client' // Error components must be Client components

import { useEffect } from 'react'

export default function Error({ error, reset }) {
  useEffect(() => {
    // Log the error to an analytics service
    console.error(error)
  }, [error])

  return (
    <div style={{ padding: '20px', backgroundColor: '#fff0f0', border: '1px solid red' }}>
      <h2>Something went wrong in the Store!</h2>
      <p>{error.message}</p>
      
      {/* 'reset' is a function that tries to re-render the page */}
      <button onClick={() => reset()}>Try again</button>
    </div>
  )
}