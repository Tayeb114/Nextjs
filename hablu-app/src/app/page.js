// src/app/page.js
import Image from 'next/image'; // Fixed the typo from 'ime' to 'image'
import thumb from "../../public/ss.png";

export default function Page() {
  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>My Logo</h1>
      
      {/* The Image component:
        - src="/ss.png" looks inside the 'public' folder.
        - width & height are required for local path strings to prevent layout shift.
        - priority tells Next.js to load this immediately (good for top-of-page images).
      */}
   <div className='w-[100px]'>
       <Image 
    src={thumb}
    alt='thumb image'
      />
   </div>
     
    </div>
  );
}