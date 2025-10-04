import React, { useState } from 'react';
import Link from './Link';
import { Menu, X } from 'lucide-react';




export const navigationData = [
  {
    id: 1,
    name: "Home",
    path: "/"
  },
  {
    id: 2,
    name: "About",
    path: "/about"
  },
  {
    id: 3,
    name: "Services",
    path: "/services"
  },
  {
    id: 4,
    name: "Projects",
    path: "/projects"
  },
  {
    id: 5,
    name: "Contact",
    path: "/contact"
  }
];



const Navbar = () => {

  const [open,setOpen ] = useState(false)
  const links =  navigationData.map(route => <Link route={route} > </Link> )
    return (
        <nav className='flex justify-between mx-20'>
          <span className='flex' onClick={( )=> setOpen(!open)}>
            { open ? 
              <X className='md:hidden'></X> : 
              <Menu className='md:hidden'></Menu> }

              <ul className={`md:hidden absolute duration-1000
              
                ${open? 'top-8 ' : '-top-40'}
              bg-amber-200`}>
                {links}
              </ul>
            
          
          <h1>My Navbar</h1>

          </span>
          

          <ul className='md:flex hidden'>
            {
           links
          }

          </ul>
          
          <button>Button</button>






           {/* <ul className='mr-10'>
             {
                navigationData.map(route => <a className='mr-10' href={route.path}>{route.name} </a> )
            }
           </ul> */}


            {/* <ul>
                {
                    navigationData.map(route =><li><a href={route.path}>{route.name}</a></li> )
                }
                
            </ul> */}
        </nav>
    );
};

export default Navbar;