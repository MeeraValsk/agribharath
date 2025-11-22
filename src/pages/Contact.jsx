import Header from '../components/Header'
import Footer from '../components/Footer'

function Contact() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <section className="pt-32 pb-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-3">
              <span className="text-black">CONTACT</span>{' '}
              <span className="text-green-600">US</span>
            </h2>
            <div className="w-24 h-1 bg-red-500 mx-auto"></div>
          </div>
          
          <div className="max-w-2xl mx-auto">
            <div className="bg-white p-8 rounded-lg shadow-lg text-center">
              <div className="mb-6">
                <svg className="w-16 h-16 text-green-600 mx-auto mb-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-black">Get in Touch</h3>
              <p className="text-gray-700 mb-8">
                Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
              </p>
              <div className="space-y-6 text-left">
                <div className="flex items-start">
                  <svg className="w-6 h-6 text-green-600 mr-4 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z"/>
                  </svg>
                  <div>
                    <h4 className="font-bold text-gray-800 mb-1">Address</h4>
                    <p className="text-gray-600">
                      No. 184/168/1, 1st Floor, Above Divaya Medicals, Kenchanapura Cross, Jaga Jyothi Layout, Nagadevanahalli, Bangalore - 560056
                    </p>
                  </div>
                </div>
                <div className="flex items-center">
                  <svg className="w-6 h-6 text-green-600 mr-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
                  </svg>
                  <div>
                    <h4 className="font-bold text-gray-800 mb-1">Phone</h4>
                    <a href="tel:9108152970" className="text-green-600 hover:underline">
                      9108152970
                    </a>
                  </div>
                </div>
                <div className="flex items-center">
                  <svg className="w-6 h-6 text-green-600 mr-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
                  </svg>
                  <div>
                    <h4 className="font-bold text-gray-800 mb-1">Email</h4>
                    <a href="mailto:support@bharathagribridge.com" className="text-green-600 hover:underline">
                      support@bharathagribridge.com
                    </a>
                  </div>
                </div>
              </div>
              <div className="mt-8 flex justify-center space-x-4">
                <button className="bg-green-600 text-white px-8 py-3 rounded-md font-bold hover:bg-green-700 transition-colors">
                  Join as Farmer
                </button>
                <button className="bg-black text-white px-8 py-3 rounded-md font-bold hover:bg-gray-800 transition-colors">
                  Join as Vendor
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Contact

