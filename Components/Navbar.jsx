import React from 'react'
import Link from 'next/link'

const Navbar = () => {
  return (
    <div>
      <nav className='h-[50px] bg-emerald-400 flex justify-center items-center'>
        <ul className='text-2xl font-extrabold text-white flex gap-10'>
            <li>
                <Link href="/">Home</Link>
            </li>
            <li>
                <Link href="/Register">SingUp</Link>
            </li>
            <li>
                <Link href="/Register/singIn">SingIn</Link>
            </li>
        </ul>
      </nav>
    </div>
  )
}

export default Navbar
