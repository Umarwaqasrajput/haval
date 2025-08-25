import React from 'react'
import Link from 'next/link'
const Navbar = () => {
  return (
    <div className='flex bg-blue-500 text-white p-4 justify-between'>
      <Link href="/">Home page</Link>
      <Link href="about/">about</Link>
      <Link href="contact/">contact</Link>
    </div>
  )
}

export default Navbar
