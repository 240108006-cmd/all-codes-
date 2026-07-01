import logo from '../Css/logo.png'
import "../Css/Header.css"
import{Link,NavLink} from "react-router-dom"
function Header() {
  return (
    <>
    <header>
      <div className='header'>
          <img src= {logo} height={50} className='logo'/>
          
          <div className='headermiddle'>
              <NavLink to="/" className={({isActive})=>
                isActive? "onHome": "Home"
              } > Home </NavLink>

              <NavLink to="/About" className={({isActive})=>
                isActive? "onHome": "Home"
              }>About </NavLink>

              <NavLink to="/Contact" className={({isActive})=>
                isActive? "onHome": "Home"
              }> Contact </NavLink>

              <NavLink to="/Github" className={({isActive})=>
                isActive? "onHome": "Home"
              }> Github </NavLink>
          </div>
          <div className='headerend'>
            <Link to="#" className='login'>Login</Link>
            <Link to="#" className='getstarted'>Get started</Link>
          </div>
      </div>
      <hr />
    </header>
    
    </>
  )
}
export default Header