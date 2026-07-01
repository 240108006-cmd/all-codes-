import Footer from "./Footer.jsx"
import {Outlet} from 'react-router-dom'
import Header from "./Header.jsx"
import "../Css/Layout.css"
function Layout() {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  )
}
export default Layout