import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-300 py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* ABOUT US Column */}
          <div>
            <h4 className="font-bold mb-4 text-white text-lg uppercase">About Us</h4>
            <p className="text-gray-400 text-sm leading-relaxed">
              We are passionate about empowering the agricultural community by providing premium products and a range of integrated services. Founded with the vision of promoting sustainable farming, rural tourism, and secure investments in agriculture, Bharath AgriBridge is a trusted name among farmers, investors, and agri-enthusiasts across India.
            </p>
          </div>
          
          {/* USEFULL LINKS Column */}
          <div>
            <h4 className="font-bold mb-4 text-white text-lg uppercase">Usefull Links</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/about" className="text-gray-400 hover:text-green-500 transition-colors flex items-center">
                  <svg className="w-3 h-3 mr-2 text-gray-600" fill="currentColor" viewBox="0 0 8 8">
                    <path d="M0 4l3-3 3 3H5v1h1v1H3V4H0z"/>
                  </svg>
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-400 hover:text-green-500 transition-colors flex items-center">
                  <svg className="w-3 h-3 mr-2 text-gray-600" fill="currentColor" viewBox="0 0 8 8">
                    <path d="M0 4l3-3 3 3H5v1h1v1H3V4H0z"/>
                  </svg>
                  Products
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-400 hover:text-green-500 transition-colors flex items-center">
                  <svg className="w-3 h-3 mr-2 text-gray-600" fill="currentColor" viewBox="0 0 8 8">
                    <path d="M0 4l3-3 3 3H5v1h1v1H3V4H0z"/>
                  </svg>
                  Services
                </Link>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-green-500 transition-colors flex items-center">
                  <svg className="w-3 h-3 mr-2 text-gray-600" fill="currentColor" viewBox="0 0 8 8">
                    <path d="M0 4l3-3 3 3H5v1h1v1H3V4H0z"/>
                  </svg>
                  Login
                </a>
              </li>
            </ul>
          </div>
          
          {/* GET IN TOUCH Column */}
          <div>
            <h4 className="font-bold mb-4 text-white text-lg uppercase">Get In Touch</h4>
            <ul className="space-y-4">
              <li className="flex items-start">
                <svg className="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/>
                </svg>
                <span className="text-gray-400 text-sm">
                  Address: No. 184/168/1, 1st Floor, Above Divaya Medicals, Kenchanapura Cross, Jaga Jyothi Layout, Nagadevanahalli, Bangalore - 560056
                </span>
              </li>
              <li className="flex items-center">
                <svg className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
                </svg>
                <a href="tel:9108152970" className="text-gray-400 hover:text-green-500 transition-colors text-sm">
                  Phone: 9108152970
                </a>
              </li>
              <li className="flex items-center">
                <svg className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
                </svg>
                <a href="mailto:support@bharathagribridge.com" className="text-gray-400 hover:text-green-500 transition-colors text-sm">
                  Email: support@bharathagribridge.com
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        {/* Copyright Section */}
        <div className="border-t border-gray-700 pt-6 mt-8">
          <p className="text-center text-green-500 text-sm">
            Copyrights © 2025 All Rights Reserved | Bharath AgriBridge
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

