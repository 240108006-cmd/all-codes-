import { Link } from "react-router-dom"
import "../Css/footer.css"
import logo from '../Css/logo.png'
function Footer() {
  return (
    <>
    <footer>
      <hr />
      <div className="footerupper">
        <img src={logo} height={50}/>

        <div className="fur">
          <div className="col1"> <p>RESOURCES</p> <p>FOLLOW US </p> <p>LEGAL</p></div>
          <div className="col2">
            <Link to="/" className="links">Home </Link>
            <Link to="/Github" className="links">Github </Link>
            <Link to="/PrivacyPolicy" className="links">Privacy Policy</Link>
          </div>
          <div className="col3">
            <Link to="/About" className="links">About </Link>
            <Link to="/Discord" className="links">Discord </Link>
            <Link to="/Terms&Conditions" className="links">Terms & Conditions</Link>
          </div>
        </div>
      </div>
      <div className="footerdown">

      </div>
    </footer>
      
    </>
  )
}
export default Footer