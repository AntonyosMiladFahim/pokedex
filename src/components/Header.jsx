import React from 'react'

function Header(props) {
  const {handleToggleMenu}=props;
  return (
    <header>
      <button onClick={handleToggleMenu} className='menu-button'>
        <i className="fa-solid fa-bars"></i>
      </button>

      <h1 className='text-gradient'>pokédex</h1>
    </header>
  )
}

export default Header
