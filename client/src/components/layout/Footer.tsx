export default function Footer() {
  return (
    <footer>
      <div className="ft">
        <div className="ft-brand">
          <div className="fl">
            <img src="/logo.svg" alt="Ronsho" />
          </div>
          <p className="fd">Nigeria&rsquo;s premier tailoring marketplace &mdash; connecting you with skilled artisans.</p>
        </div>
        <div className="ft-links">
          <div className="fc">
            <h4>Company</h4>
            <ul>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Our Team</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Press</a></li>
            </ul>
          </div>
          <div className="fc">
            <h4>Services</h4>
            <ul>
              <li><a href="#">Find a Tailor</a></li>
              <li><a href="#">Ready Made</a></li>
              <li><a href="#">Fabrics</a></li>
              <li><a href="#">Become a Vendor</a></li>
            </ul>
          </div>
          <div className="fc">
            <h4>Support</h4>
            <ul>
              <li><a href="#">Help Center</a></li>
              <li><a href="#">Contact Us</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Use</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="fb">
        <p>&copy; 2026 Ronsho. All rights reserved.</p>
        <p>Made with &hearts; in Nigeria</p>
      </div>
    </footer>
  )
}
