import Counter from '@/components/Counter' // Use the '@' alias for src

export default async function Page({ params }) {
  const { slug } = await params
  
  return (
    <div>
      <h1>Blog: {slug}</h1>
 <Counter/>
    </div>
  )
}