import "../Css/Home.css"
import image1 from "./image1.png"
import image2 from "./image2.png"
function Home() {
  return (
    <>
      <img src={image1} height={450}></img>
      <div className="main">
        <h1> DOWNLOAD NOW </h1>
        <h2> FLIPKART</h2>
        <p> Download now</p>
      </div>
      <br/>
      <img src={image2} height={450} className="img2"></img>
    </>
  )
}
export default Home