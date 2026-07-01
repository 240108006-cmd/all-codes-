import "../Css/About.css"
import image1 from "./image2.png"
function About() {
  return (
    <>
    <div className="outer">
      <img src={image1} height={350} className="img"/>
      <div className="about">
        <h1>India's Leading
        <br/> E-Commerce Destination</h1>

        <p>Flipkart is one of India's largest and most trusted online shopping platforms. Founded in 2007, the company has transformed the way millions of people shop by offering a wide range of products, including electronics, fashion, home essentials, appliances, books, and groceries.
        Our mission is to make shopping convenient, affordable, and accessible to everyone. With secure payment options, fast delivery services, easy returns, and excellent customer support, Flipkart strives to provide a seamless shopping experience for customers across the country.
        Whether you're looking for the latest smartphone, trendy fashion, or everyday essentials, Flipkart brings quality products and great deals right to your doorstep.</p>
      </div>
    </div>
      
    </>
  )
}
export default About