import Header from '../components/Header'
import Footer from '../components/Footer'

function Services() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <section className="pt-32 pb-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-3">
              <span className="text-black">OUR CORE</span>{' '}
              <span className="text-green-600">SERVICES</span>
            </h2>
            <div className="w-24 h-1 bg-red-500 mx-auto mb-4"></div>
            <p className="text-gray-700 text-lg max-w-3xl mx-auto">
              Comprehensive solutions designed to empower farmers and serve vendors through technology and transparency
            </p>
          </div>
          
          {/* Main Services Grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {/* Farmer Services */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow border-t-4 border-green-600">
              <div className="h-64 bg-cover bg-center" style={{backgroundImage: `url(https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800)`}}></div>
              <div className="p-6">
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3z"/>
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2 text-black">Farmer Services</h3>
                <p className="text-green-600 font-semibold mb-3">Better Prices, Direct Buyers, Assured Payments</p>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2 font-bold">•</span>
                    <span>Direct access to verified vendors nationwide, eliminating middlemen</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2 font-bold">•</span>
                    <span>30-40% higher price realization compared to traditional markets</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2 font-bold">•</span>
                    <span>Assured payments through digital escrow system - no payment delays</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2 font-bold">•</span>
                    <span>Easy product listing with photos, quality details, and competitive pricing</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2 font-bold">•</span>
                    <span>Real-time market price information to make informed decisions</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2 font-bold">•</span>
                    <span>Quality grading system to showcase your product quality</span>
                  </li>
                </ul>
              </div>
            </div>
            
            {/* Vendor Services */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow border-t-4 border-green-600">
              <div className="h-64 bg-cover bg-center" style={{backgroundImage: `url(https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=800)`}}></div>
              <div className="p-6">
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3z"/>
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2 text-black">Vendor Services</h3>
                <p className="text-green-600 font-semibold mb-3">Consistent Supply, Transparent Pricing, Quality Products</p>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2 font-bold">•</span>
                    <span>Access to verified farmers ensuring reliable and consistent supply</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2 font-bold">•</span>
                    <span>Transparent pricing with real-time market rates and price comparison</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2 font-bold">•</span>
                    <span>Quality-graded products with standardized assessment and certification</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2 font-bold">•</span>
                    <span>Real-time order tracking from farm to your location</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2 font-bold">•</span>
                    <span>Wide selection of farmers and products to choose from</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2 font-bold">•</span>
                    <span>Quality assurance and dispute resolution for peace of mind</span>
                  </li>
                </ul>
              </div>
            </div>
            
            {/* Logistics & Quality Services */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow border-t-4 border-green-600">
              <div className="h-64 bg-cover bg-center" style={{backgroundImage: `url(https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800)`}}></div>
              <div className="p-6">
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z"/>
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2 text-black">Logistics & Quality Control</h3>
                <p className="text-green-600 font-semibold mb-3">Complete Supply Chain Management</p>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2 font-bold">•</span>
                    <span>Integrated logistics network ensuring timely pickup and delivery</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2 font-bold">•</span>
                    <span>Quality grading system maintaining consistent standards</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2 font-bold">•</span>
                    <span>Real-time tracking throughout the entire supply chain</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2 font-bold">•</span>
                    <span>Quality control at multiple checkpoints - farm, warehouse, and delivery</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2 font-bold">•</span>
                    <span>Cold chain management for perishable produce</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2 font-bold">•</span>
                    <span>Efficient route optimization to reduce delivery time and costs</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          
          {/* Additional Services */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="bg-gradient-to-br from-green-50 to-white p-8 rounded-lg shadow-lg">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mr-4">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M3 3a1 1 0 000 2v8a2 2 0 002 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L10 15.414l2.293 2.293a1 1 0 001.414-1.414L12.414 15H15a2 2 0 002-2V5a1 1 0 100-2H3zm11 4a1 1 0 10-2 0v4a1 1 0 102 0V7zm-3 1a1 1 0 10-2 0v3a1 1 0 102 0V8zM8 9a1 1 0 00-2 0v2a1 1 0 102 0V9z" clipRule="evenodd"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-green-600">Live Price Dashboard</h3>
              </div>
              <p className="text-gray-700 mb-4">
                Our real-time price dashboard provides comprehensive market intelligence for both farmers and vendors.
              </p>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3"></div>
                  <span>Current market prices across all regions and crops</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3"></div>
                  <span>Historical price trends and seasonal patterns</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3"></div>
                  <span>Price alerts and notifications for favorable market conditions</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3"></div>
                  <span>Market demand analysis and forecasting</span>
                </li>
              </ul>
            </div>
            
            <div className="bg-gradient-to-br from-green-50 to-white p-8 rounded-lg shadow-lg">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mr-4">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z"/>
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-green-600">Digital Payment Solutions</h3>
              </div>
              <p className="text-gray-700 mb-4">
                Secure, fast, and transparent payment processing with multiple payment options.
              </p>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3"></div>
                  <span>Digital escrow system protecting both farmers and vendors</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3"></div>
                  <span>Instant payment processing upon delivery confirmation</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3"></div>
                  <span>Multiple payment methods - UPI, bank transfer, digital wallets</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3"></div>
                  <span>Automatic invoice generation and transaction records</span>
                </li>
              </ul>
            </div>
          </div>
          
          {/* How Our Platform Works Section */}
          <div className="py-20 bg-gray-50">
            <div className="container mx-auto px-4">
              <div className="text-center mb-12">
                <h2 className="text-4xl md:text-5xl font-bold mb-4 text-black">
                  How Our <span className="text-green-600">Platform Works</span>
                </h2>
                <div className="w-24 h-1 bg-green-600 mx-auto mb-8"></div>
                <p className="text-gray-700 text-lg max-w-3xl mx-auto">
                  A simple, transparent flow connecting farmers directly with vendors
                </p>
              </div>
              
              <div className="max-w-5xl mx-auto">
                <div className="bg-gradient-to-r from-green-50 to-gray-50 p-8 rounded-lg mb-8">
                  <div className="flex flex-wrap justify-center items-center gap-4 md:gap-6 text-lg">
                    <div className="bg-white px-6 py-4 rounded-lg shadow-md border-2 border-green-600">
                      <span className="font-bold text-green-600">Farmer</span>
                    </div>
                    <span className="text-3xl text-green-600">→</span>
                    <div className="bg-white px-6 py-4 rounded-lg shadow-md border-2 border-green-600">
                      <span className="font-bold text-green-600">App Upload</span>
                    </div>
                    <span className="text-3xl text-green-600">→</span>
                    <div className="bg-white px-6 py-4 rounded-lg shadow-md border-2 border-green-600">
                      <span className="font-bold text-green-600">Vendor Order</span>
                    </div>
                    <span className="text-3xl text-green-600">→</span>
                    <div className="bg-white px-6 py-4 rounded-lg shadow-md border-2 border-green-600">
                      <span className="font-bold text-green-600">AgriBridge Logistics</span>
                    </div>
                    <span className="text-3xl text-green-600">→</span>
                    <div className="bg-white px-6 py-4 rounded-lg shadow-md border-2 border-green-600">
                      <span className="font-bold text-green-600">Delivery</span>
                    </div>
                    <span className="text-3xl text-green-600">→</span>
                    <div className="bg-white px-6 py-4 rounded-lg shadow-md border-2 border-green-600">
                      <span className="font-bold text-green-600">Payment</span>
                    </div>
                  </div>
                </div>
                
                <div className="grid md:grid-cols-3 gap-6 mt-8">
                  <div className="text-center p-6 bg-white rounded-lg shadow-md">
                    <div className="text-4xl mb-4">👨‍🌾</div>
                    <h4 className="font-bold text-lg mb-2 text-black">Step 1: Farmer Upload</h4>
                    <p className="text-gray-700 text-sm">Farmers list their produce with quality details, quantity, and pricing on the app</p>
                  </div>
                  <div className="text-center p-6 bg-white rounded-lg shadow-md">
                    <div className="text-4xl mb-4">🛒</div>
                    <h4 className="font-bold text-lg mb-2 text-black">Step 2: Vendor Orders</h4>
                    <p className="text-gray-700 text-sm">Vendors browse, compare prices, and place orders directly from verified farmers</p>
                  </div>
                  <div className="text-center p-6 bg-white rounded-lg shadow-md">
                    <div className="text-4xl mb-4">🚚</div>
                    <h4 className="font-bold text-lg mb-2 text-black">Step 3: Logistics</h4>
                    <p className="text-gray-700 text-sm">Our integrated logistics network ensures timely pickup and delivery</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* CTA Section */}
          <div className="bg-gradient-to-r from-green-600 to-green-700 p-12 rounded-lg text-white text-center">
            <h2 className="text-4xl font-bold mb-4">Ready to Transform Your Agricultural Business?</h2>
            <p className="text-xl mb-8 text-green-100">
              Join thousands of farmers and vendors already benefiting from Bharath AgriBridge
            </p>
            <div className="flex justify-center space-x-4">
              <button className="bg-white text-green-600 px-8 py-3 rounded-md font-bold text-lg hover:bg-gray-100 transition-colors">
                Register as Farmer
              </button>
              <button className="bg-green-800 text-white px-8 py-3 rounded-md font-bold text-lg hover:bg-green-900 transition-colors border-2 border-white">
                Register as Vendor
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Services
