import React from 'react';
import { Link, NavLink } from 'react-router';
import './Header.css'

const Header = () => {
  return (
    <div>
      <h3>This is Header</h3>
      <nav>
        {/* <a href="/">Home</a>
        <a href="/mobiles">Mobiles</a>
        <a href="/laptops">Laptops</a>
        <a href=""></a> */}

        {/* atar joono page reload nei tai link use korbo */}
        {/* jodi active dekate cai konta te click korsi tar jonno navlink use korte hobe */}
        <NavLink to ="/">Home</NavLink>
        <NavLink to ="/mobiles">Mobiles</NavLink>
        <NavLink to ="/laptops">Laptops</NavLink>
        <NavLink to ="/users">Users</NavLink>
        <NavLink to ="/users2">Users2</NavLink>
        <NavLink to ="/posts">Posts</NavLink>
      </nav>
    </div>
  );
};

export default Header;