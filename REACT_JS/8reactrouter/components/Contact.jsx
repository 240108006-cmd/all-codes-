import "../Css/Contact.css"
function Contact() {
  return (
    <>
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.0.1/css/all.min.css" integrity="sha512-2SwdPD6INVrV/lHTZbO2nodKhrnDdJK9/kg2XD1r9uGqPo1cUbujc+IYdlYdEErWNu69gVcYgdxlmVmzTWnetw==" crossorigin="anonymous" referrerpolicy="no-referrer" />
      <div className="outer ">
          <div className="getin">
              <h1> GET IN TOUCH</h1>
              <p>Fill in the form to start a conversation</p>
              <h3><i class="fa-solid fa-location-pin"></i>
              Acme Inc,Street,State,Postal Code 
              </h3><br />
              <h3><i class="fa-solid fa-phone"></i> +44 1234567890
              </h3><br />
              <h3><i class="fa-regular fa-message"></i> info@flipkart.com</h3>
          </div>
          <div className="form">
            <input type="text" placeholder="Full Name"/>
            <input type="text" placeholder="Email"/>
            <input type="Number" placeholder="Telephone Number"/>
            <button type="submit" className="submit">Submit</button>
          </div>
      </div>
      
    </>
  )
}
export default Contact