import './App.css'
import {motion, scale} from 'motion/react';

function App() {

  return (
    <>
     <div className="parent">
        <div className="video-container">
          <div className='header'>
              <motion.h1 whileHover={{scaleX:1.2}}>Jewellery</motion.h1>
              <motion.a href="#" whileHover={{scale:1.1, transition:0.5}} className='link'>Our brands</motion.a>
              <motion.a href="#" whileHover={{scale:1.1, transition:0.5}} className='link'>Shop online</motion.a>
              <motion.a href="#" whileHover={{scale:1.1, transition:0.5}} className='link'>Jewellery</motion.a>
              <motion.a href="#" whileHover={{scale:1.1, transition:0.5}} className='link'>Gift card</motion.a>
              <motion.a href="#" whileHover={{scale:1.1, transition:0.5}} className='link'>Explore Now</motion.a>
              <motion.button whileHover={{scale:1.1, transition:0.1}} className='btn-header'>Login</motion.button>
          </div>
          <p className='title-1'>THE GOLDEN TOUCH</p>
          <p className='title-2'>Discover exquisite designs made for elegance, beauty, and lasting memories.</p>
          <p className='title-3'>Timeless Jewellery Crafted to Shine Forever</p>
          <motion.button whileHover={{scale:1.2}} animate={{rotate:360}} transition={{duration:2, delay:2}}  className='btn-explore'>Explore Now</motion.button>
       
          <video autoPlay loop muted className='video'>
            `<source src="public/jewellery.mp4" type="video/mp4" /> 
          </video>`
        </div>
      </div>
      <div className='ourbrands'>
            <div className='brands'>
              <h2 className='collec-title'>Collections</h2>
              <div className='cards'>
                <motion.div whileHover={{scale:1.2}} className='card'>
                  <img src="public/jewell1.jpg" alt="Necklace" className='card-image' />
                  <h3 className='card-title'>Necklaces</h3>
                  </motion.div>
                <motion.div whileHover={{scale:1.2}} className='card'>
                  <img src="public/jewel2.jpg" alt="Necklace" className='card-image' />
                  <h3 className='card-title'>Necklaces</h3>
                </motion.div>
                 <motion.div whileHover={{scale:1.2}} className='card'>
                  <img src="public/jewel3.png " alt="Necklace" className='card-image' />
                  <h3 className='card-title'>Necklaces</h3>
                </motion.div>
                  <motion.div whileHover={{scale:1.2}} className='card'>
                  <img src="public/jewel4.jpg " alt="Necklace" className='card-image' />
                  <h3 className='card-title'>Necklaces</h3>
                </motion.div>
              </div>
            </div>
            <div className='ourtrends'>
                <h2 className='trend-title'>Todays Trend</h2>
                <h3 className='trend-title-1'> A companion of every occasion</h3>
            </div>
            <div className='trending-cards'>
                <div className='trends-cards'>
                    <div className='card-trend-left'>
                      <img src="public/jewel6.webp" alt="Ring" className='trend-image' />
                    </div>
                     <div className="card-trend-right">
                        <div className="card-trend2">
                          <img src="public/jewel7.jpg" alt="Trend 1" className="trend-image" />
                        </div>

                        <div className="card-trend3">
                          <img src="public/jewel5.webp" alt="Trend 2" className="trend-image" />
                        </div>
                      </div>
                </div>
            </div>
            <div className='footer'>
                <div class="footer-container">

                  <div class="footer-section">
                    <h3 class="footer-logo">Jewellery</h3>
                    <p class="footer-text">
                      Timeless jewellery crafted with elegance, purity, and passion.
                      Designed to celebrate every precious moment of your life.
                    </p>
                  </div>

                  <div class="footer-section">
                    <h4>Quick Links</h4>
                    <ul>
                      <li><a href="#">Shop Online</a></li>
                      <li><a href="#">Our Brands</a></li>
                      <li><a href="#">Collections</a></li>
                      <li><a href="#">Gift Cards</a></li>
                    </ul>
                  </div>

                  <div class="footer-section">
                    <h4>Customer Care</h4>
                    <ul>
                      <li><a href="#">Contact Us</a></li>
                      <li><a href="#">Shipping & Delivery</a></li>
                      <li><a href="#">Returns & Exchange</a></li>
                      <li><a href="#">Privacy Policy</a></li>
                    </ul>
                  </div>

                  <div class="footer-section">
                    <h4>Contact</h4>
                    <p>Email: support@jewellery.com</p>
                    <p>Phone: +91 98765 43210</p>
                    <p>Location: Mumbai, India</p>
                  </div>

                </div>

                <div class="footer-bottom">
                  © 2026 Jewellery. All Rights Reserved.
                </div>
            </div>
           
            
      </div>
    </>
  )
}

export default App
