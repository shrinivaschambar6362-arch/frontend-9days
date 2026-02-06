import React from 'react'
import'./Navbar.css'

const Navbar = () => {
  return (
    <div className='head'>
        <h1>Magicpin</h1>
        <div className='maindiv'>
            <ol className='form'>
                <button className='Home'>Home</button>
                <button className='Aboutus'>Aboutus</button>
                <button className='Contactus'>Contactus</button>
                <button className='login'>Login</button>
            </ol>

        </div>
        </div>
  )
}

export default Navbar
