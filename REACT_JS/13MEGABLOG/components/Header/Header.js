import React from 'react'
import Logo from './logo'
import Container from './Container'
import Logoutbtn from './logoutbtn'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
function Header() {
  let authStatus = useSelector((state)=>state.auth.status)
  let dispatch = useDispatch()
  let navigate = useNavigate()
  let navitems = [
    {
      name: "Home",
      slug: "/",
      active: true
    },
    {
      name: "Logo",
      slug: "/",
      active: true
    },
    {
      name: "Login",
      slug: "/login",
      active: !authStatus
    },
    {
      name: "Signup",
      slug: "/signup",
      active: !authStatus
    },
    {
      name: "All Post",
      slug: "/all-post",
      active: true
    },
    {
      name: "All Posts",
      slug: "/all-posts",
      active: true
    },
  ]
  return (
    <header>
      <Container>

            <Logo
              width="70px"
              onClick={() => navigate("/")}
            />
            
            <ul>
              {navitems.map(
                (item)=>(
                  <li key={item.name} onClick={()=>(
                    navigate(item.slug)
                  )}>
                    {item.name}
                  </li>
                )
              )}
              {authStatus && <li>
                <Logoutbtn />
              </li> }
            </ul>
      </Container>
    </header>
    
  )
}

export default Header