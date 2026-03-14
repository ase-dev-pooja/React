import React from 'react';
import { NavLink } from 'react-router-dom';

function Menu() {
  return (
    <>
      <div className='menu'>
        <NavLink exact activeClassName='active_class' to='/home' >Home</NavLink>
        <NavLink exact activeClassName='active_class' to='/contact' >Contact</NavLink>
        <NavLink exact activeClassName='active_class' to='/search' >Search</NavLink>
        <NavLink exact activeClassName='active_class' to='/about' >About</NavLink>
      </div>
    </>
  );
}

export default Menu;
