import { useState, useEffect } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import cascadeImage from '../assets/clean-cascade-scenery-green-shore-tourism.jpg'
import landscapeImage from '../assets/stunning-natural-landscape.jpg'

function Home() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    {
      image: 'https://www.agribaratha.com/images/slider/7.png',
      title: 'Where Farmers and Markets Meet',
      subtitle: 'Direct Farmer-to-Vendor Supply Chain Platform'
    },
    {
      image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=1200',
      title: 'Empowering Indian Agriculture',
      subtitle: 'Transparent Pricing, Assured Payments, Quality Guaranteed'
    },
    {
      image: 'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=1200',
      title: 'Building India\'s Most Trusted Farm-to-Market Bridge',
      subtitle: 'Technology, Transparency, and Fair Pricing for All'
    }
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [slides.length])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Carousel Section */}
      <section id="home" className="relative mt-16 h-[600px] overflow-hidden">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div
              className="w-full h-full bg-cover bg-center relative"
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              <div className="absolute inset-0 bg-black/50"></div>
              <div className="relative z-10 container mx-auto px-4 h-full flex items-center">
                <div className="max-w-3xl text-white">
                  <h2 className="text-5xl md:text-7xl font-bold mb-4 drop-shadow-2xl">
                    {slide.title}
                  </h2>
                  <p className="text-xl md:text-2xl mb-8 drop-shadow-lg">
                    {slide.subtitle}
                  </p>
                  <div className="flex space-x-4">
                    <button className="bg-green-600 text-white px-8 py-3 rounded-md font-bold text-lg hover:bg-green-700 transition-colors">
                      Join as Farmer
                    </button>
                    <button className="bg-transparent border-2 border-green-600 text-white px-8 py-3 rounded-md font-bold text-lg hover:bg-green-600 hover:text-white transition-colors">
                      Join as Vendor
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-black/50 text-white p-3 rounded-full hover:bg-black/70 transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-black/50 text-white p-3 rounded-full hover:bg-black/70 transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex space-x-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentSlide ? 'bg-green-600 w-8' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Farmer Problems Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-black">
              Challenges Facing <span className="text-green-600">Indian Farmers</span>
            </h2>
            <div className="w-24 h-1 bg-green-600 mx-auto"></div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-6 rounded-lg border-l-4 border-red-500">
              <div className="flex items-start space-x-3 mb-3">
                <span className="text-2xl">🔴</span>
                <h3 className="text-xl font-bold text-black">Too Many Middlemen</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                Multiple intermediaries between farmers and end consumers take excessive margins, leaving farmers with minimal profits. Each middleman adds their commission, significantly reducing the farmer's final earnings.
              </p>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-lg border-l-4 border-red-500">
              <div className="flex items-start space-x-3 mb-3">
                <span className="text-2xl">🔴</span>
                <h3 className="text-xl font-bold text-black">Low Price Realization</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                Farmers receive only 20-30% of the final market price. Price exploitation by middlemen and lack of direct market access forces farmers to sell at distress prices, especially during harvest season when supply is high.
              </p>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-lg border-l-4 border-red-500">
              <div className="flex items-start space-x-3 mb-3">
                <span className="text-2xl">🔴</span>
                <h3 className="text-xl font-bold text-black">Delayed or Uncertain Payments</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                Farmers face payment delays ranging from weeks to months. Cash transactions and lack of formal contracts lead to disputes and unpaid bills, affecting their cash flow and ability to invest in next season's crops.
              </p>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-lg border-l-4 border-red-500">
              <div className="flex items-start space-x-3 mb-3">
                <span className="text-2xl">🔴</span>
                <h3 className="text-xl font-bold text-black">Lack of Market Information</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                Farmers lack real-time information about market prices, demand trends, and buyer requirements. This information asymmetry forces them to make decisions based on incomplete data, leading to poor pricing decisions.
              </p>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-lg border-l-4 border-red-500">
              <div className="flex items-start space-x-3 mb-3">
                <span className="text-2xl">🔴</span>
                <h3 className="text-xl font-bold text-black">Limited Buyer Network</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                Farmers rely on a limited network of local traders and middlemen. Limited access to diverse buyers prevents them from exploring better pricing options and expanding their market reach beyond local areas.
              </p>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-lg border-l-4 border-red-500">
              <div className="flex items-start space-x-3 mb-3">
                <span className="text-2xl">🔴</span>
                <h3 className="text-xl font-bold text-black">Logistics Challenges</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                High transportation costs and lack of proper storage facilities result in post-harvest losses. Farmers struggle with arranging timely transport and maintaining product quality during transit, especially for perishable produce.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vendor Problems Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-black">
              Challenges Facing <span className="text-green-600">Vendors & Buyers</span>
            </h2>
            <div className="w-24 h-1 bg-green-600 mx-auto"></div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg border-l-4 border-orange-500">
              <div className="flex items-start space-x-3 mb-3">
                <span className="text-2xl">🟠</span>
                <h3 className="text-xl font-bold text-black">Inconsistent Supply</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                Vendors struggle to find reliable suppliers who can consistently deliver quality produce. Seasonal variations and supplier dropouts create uncertainty in inventory planning and business operations.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg border-l-4 border-orange-500">
              <div className="flex items-start space-x-3 mb-3">
                <span className="text-2xl">🟠</span>
                <h3 className="text-xl font-bold text-black">Price Opacity</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                Lack of transparent pricing makes it difficult to compare costs and negotiate fair deals. Hidden charges, fluctuating prices without clear reasons, and lack of price history affect budgeting and profitability.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg border-l-4 border-orange-500">
              <div className="flex items-start space-x-3 mb-3">
                <span className="text-2xl">🟠</span>
                <h3 className="text-xl font-bold text-black">Quality Uncertainty</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                No standardized quality grading system leads to receiving inconsistent quality produce. Vendors cannot verify product quality before purchase, leading to losses and customer dissatisfaction.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg border-l-4 border-orange-500">
              <div className="flex items-start space-x-3 mb-3">
                <span className="text-2xl">🟠</span>
                <h3 className="text-xl font-bold text-black">Limited Supplier Options</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                Restricted access to a diverse network of farmers limits choice and bargaining power. Dependency on a few suppliers creates business risk and prevents exploring better alternatives.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg border-l-4 border-orange-500">
              <div className="flex items-start space-x-3 mb-3">
                <span className="text-2xl">🟠</span>
                <h3 className="text-xl font-bold text-black">Logistics Inefficiency</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                Coordinating multiple suppliers and managing separate logistics for each creates operational complexity. High transportation costs and delivery delays affect business efficiency and customer service.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg border-l-4 border-orange-500">
              <div className="flex items-start space-x-3 mb-3">
                <span className="text-2xl">🟠</span>
                <h3 className="text-xl font-bold text-black">Payment Risks</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                Dealing with cash transactions and informal agreements creates payment risks. Lack of payment guarantees and dispute resolution mechanisms affects trust and business relationships.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Solutions Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-black">
              How <span className="text-green-600">Bharath AgriBridge</span> Solves These Problems
            </h2>
            <div className="w-24 h-1 bg-green-600 mx-auto"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="bg-gradient-to-br from-green-50 to-white p-8 rounded-lg shadow-lg border-t-4 border-green-600">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10.894 2.553a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3z"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-black">Direct Farmer-to-Vendor Marketplace</h3>
              </div>
              <p className="text-gray-700 text-lg leading-relaxed mb-4">
                We eliminate middlemen by connecting farmers directly with vendors. This creates a transparent supply chain where:
              </p>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  <span>Farmers get better prices by bypassing multiple intermediaries</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  <span>Vendors access a large network of verified farmers</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  <span>Both parties benefit from reduced transaction costs</span>
                </li>
              </ul>
            </div>
            
            <div className="bg-gradient-to-br from-green-50 to-white p-8 rounded-lg shadow-lg border-t-4 border-green-600">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M3 3a1 1 0 000 2v8a2 2 0 002 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L10 15.414l2.293 2.293a1 1 0 001.414-1.414L12.414 15H15a2 2 0 002-2V5a1 1 0 100-2H3z" clipRule="evenodd"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-black">Transparent Pricing</h3>
              </div>
              <p className="text-gray-700 text-lg leading-relaxed mb-4">
                Our real-time price dashboard provides complete pricing transparency:
              </p>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  <span>Farmers see current market rates before listing their produce</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  <span>Vendors compare prices from multiple farmers instantly</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  <span>Price history and trends help in decision making</span>
                </li>
              </ul>
            </div>
            
            <div className="bg-gradient-to-br from-green-50 to-white p-8 rounded-lg shadow-lg border-t-4 border-green-600">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-black">Integrated Logistics & Quality Tracking</h3>
              </div>
              <p className="text-gray-700 text-lg leading-relaxed mb-4">
                Complete supply chain management with quality assurance:
              </p>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  <span>End-to-end logistics network ensures timely delivery</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  <span>Quality grading system ensures consistent standards</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  <span>Real-time tracking from farm to market</span>
                </li>
              </ul>
            </div>
            
            <div className="bg-gradient-to-br from-green-50 to-white p-8 rounded-lg shadow-lg border-t-4 border-green-600">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z"/>
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-black">Digital Payments</h3>
              </div>
              <p className="text-gray-700 text-lg leading-relaxed mb-4">
                Secure and assured payment processing:
              </p>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  <span>Instant digital payments eliminate payment delays</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  <span>Escrow system ensures farmers get paid on time</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  <span>Transparent transaction records and invoices</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-black">
              Value <span className="text-green-600">Proposition</span>
            </h2>
            <div className="w-24 h-1 bg-green-600 mx-auto"></div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-lg text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z"/>
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-black">For Farmers</h3>
              <ul className="text-left space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="text-green-600 mr-2 font-bold">•</span>
                  <span className="font-semibold">Better Prices:</span> Direct access to vendors eliminates middlemen, ensuring 30-40% higher price realization
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2 font-bold">•</span>
                  <span className="font-semibold">Direct Buyers:</span> Connect with verified vendors nationwide, expanding market reach beyond local boundaries
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2 font-bold">•</span>
                  <span className="font-semibold">Assured Payments:</span> Digital payment system with escrow ensures timely and guaranteed payments
                </li>
              </ul>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-lg text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3z"/>
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-black">For Vendors</h3>
              <ul className="text-left space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="text-green-600 mr-2 font-bold">•</span>
                  <span className="font-semibold">Consistent Supply:</span> Access to verified farmers ensuring reliable and continuous product availability
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2 font-bold">•</span>
                  <span className="font-semibold">Transparent Pricing:</span> Real-time price dashboard with complete pricing transparency and historical data
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2 font-bold">•</span>
                  <span className="font-semibold">Quality Assurance:</span> Standardized quality grading system ensures consistent product quality
                </li>
              </ul>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-lg text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"/>
                  <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd"/>
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-black">Platform Benefits</h3>
              <ul className="text-left space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="text-green-600 mr-2 font-bold">•</span>
                  <span className="font-semibold">Logistics:</span> Integrated logistics network ensuring efficient and timely delivery from farm to market
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2 font-bold">•</span>
                  <span className="font-semibold">Quality:</span> Comprehensive quality control and grading system maintaining product standards
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2 font-bold">•</span>
                  <span className="font-semibold">Digital Payments:</span> Secure payment gateway with escrow services ensuring transaction security
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Flow Section */}
      <section className="py-20 bg-white">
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
              <div className="text-center p-6 bg-gray-50 rounded-lg">
                <div className="text-4xl mb-4">📱</div>
                <h4 className="font-bold text-lg mb-2">Step 1: Farmer Upload</h4>
                <p className="text-gray-700 text-sm">Farmers list their produce with quality details, quantity, and pricing on the app</p>
              </div>
              <div className="text-center p-6 bg-gray-50 rounded-lg">
                <div className="text-4xl mb-4">🛒</div>
                <h4 className="font-bold text-lg mb-2">Step 2: Vendor Orders</h4>
                <p className="text-gray-700 text-sm">Vendors browse, compare prices, and place orders directly from verified farmers</p>
              </div>
              <div className="text-center p-6 bg-gray-50 rounded-lg">
                <div className="text-4xl mb-4">🚚</div>
                <h4 className="font-bold text-lg mb-2">Step 3: Logistics</h4>
                <p className="text-gray-700 text-sm">Our integrated logistics network ensures timely pickup and delivery</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Bharath AgriBridge Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-black">
              Why Choose <span className="text-green-600">Bharath AgriBridge</span>
            </h2>
            <div className="w-24 h-1 bg-green-600 mx-auto mb-8"></div>
            <p className="text-gray-700 text-lg max-w-3xl mx-auto">
              We are India's only full-stack agricultural supply chain platform that combines technology, transparency, and logistics to bridge the gap between farmers and vendors
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="h-64 bg-cover bg-center" style={{backgroundImage: `url(https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=800)`}}></div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 text-black">Full-Stack Agri Supply Chain</h3>
                <p className="text-gray-700 mb-4">
                  Unlike other platforms that only provide marketplace features, Bharath AgriBridge offers a complete end-to-end solution. We handle everything from product listing to final delivery and payment.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2 font-bold">✓</span>
                    <span className="text-gray-700">Complete supply chain management from farm to market</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2 font-bold">✓</span>
                    <span className="text-gray-700">Integrated logistics network with nationwide coverage</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2 font-bold">✓</span>
                    <span className="text-gray-700">Quality control at every stage of the process</span>
                  </li>
                </ul>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="h-64 bg-cover bg-center" style={{backgroundImage: `url(https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=800)`}}></div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 text-black">Complete Price Transparency</h3>
                <p className="text-gray-700 mb-4">
                  Our real-time price dashboard eliminates information asymmetry. Farmers and vendors can see current market rates, price history, and make informed decisions.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2 font-bold">✓</span>
                    <span className="text-gray-700">Real-time market price updates across all regions</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2 font-bold">✓</span>
                    <span className="text-gray-700">Historical price trends and market analysis</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2 font-bold">✓</span>
                    <span className="text-gray-700">No hidden charges or surprise fees</span>
                  </li>
                </ul>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="h-64 bg-cover bg-center" style={{backgroundImage: `url(https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=800)`}}></div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 text-black">Quality Assurance System</h3>
                <p className="text-gray-700 mb-4">
                  We maintain strict quality standards through our comprehensive grading system. Every product is verified, graded, and tracked throughout the supply chain.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2 font-bold">✓</span>
                    <span className="text-gray-700">Standardized quality grading for all produce</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2 font-bold">✓</span>
                    <span className="text-gray-700">Quality verification at multiple checkpoints</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2 font-bold">✓</span>
                    <span className="text-gray-700">Quality certificates and detailed product information</span>
                  </li>
                </ul>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="h-64 bg-cover bg-center" style={{backgroundImage: `url(https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800)`}}></div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 text-black">Assured Payments & Trust</h3>
                <p className="text-gray-700 mb-4">
                  Our digital payment system with escrow services ensures farmers get paid on time and vendors receive quality products. Building trust through transparency and reliability.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2 font-bold">✓</span>
                    <span className="text-gray-700">Digital escrow system protects both parties</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2 font-bold">✓</span>
                    <span className="text-gray-700">Instant payment processing upon delivery confirmation</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2 font-bold">✓</span>
                    <span className="text-gray-700">Reliability scoring builds trust in the platform</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          
          {/* Comparison Table */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="bg-green-600 text-white p-6">
              <h3 className="text-2xl font-bold text-center">How We Compare</h3>
            </div>
            <div className="p-6">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="px-6 py-4 text-left font-bold text-black">Features</th>
                      <th className="px-6 py-4 text-center font-bold text-green-600">Bharath AgriBridge</th>
                      <th className="px-6 py-4 text-center font-bold text-gray-600">Traditional Mandis</th>
                      <th className="px-6 py-4 text-center font-bold text-gray-600">Middlemen</th>
                      <th className="px-6 py-4 text-center font-bold text-gray-600">Other Apps</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    <tr>
                      <td className="px-6 py-4 font-semibold text-black">Full-Stack Solution</td>
                      <td className="px-6 py-4 text-center text-green-600 font-bold">✓</td>
                      <td className="px-6 py-4 text-center text-red-600">✗</td>
                      <td className="px-6 py-4 text-center text-red-600">✗</td>
                      <td className="px-6 py-4 text-center text-yellow-600">Partial</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="px-6 py-4 font-semibold text-black">Price Transparency</td>
                      <td className="px-6 py-4 text-center text-green-600 font-bold">✓</td>
                      <td className="px-6 py-4 text-center text-red-600">✗</td>
                      <td className="px-6 py-4 text-center text-red-600">✗</td>
                      <td className="px-6 py-4 text-center text-yellow-600">Limited</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 font-semibold text-black">Integrated Logistics</td>
                      <td className="px-6 py-4 text-center text-green-600 font-bold">✓</td>
                      <td className="px-6 py-4 text-center text-red-600">✗</td>
                      <td className="px-6 py-4 text-center text-red-600">✗</td>
                      <td className="px-6 py-4 text-center text-yellow-600">Limited</td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="px-6 py-4 font-semibold text-black">Quality Assurance</td>
                      <td className="px-6 py-4 text-center text-green-600 font-bold">✓</td>
                      <td className="px-6 py-4 text-center text-yellow-600">Partial</td>
                      <td className="px-6 py-4 text-center text-red-600">✗</td>
                      <td className="px-6 py-4 text-center text-yellow-600">Basic</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 font-semibold text-black">Assured Payments</td>
                      <td className="px-6 py-4 text-center text-green-600 font-bold">✓</td>
                      <td className="px-6 py-4 text-center text-red-600">✗</td>
                      <td className="px-6 py-4 text-center text-red-600">✗</td>
                      <td className="px-6 py-4 text-center text-yellow-600">Partial</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-3">
              <span className="text-black">OUR CORE</span>{' '}
              <span className="text-green-600">SERVICES</span>
            </h2>
            <div className="w-24 h-1 bg-red-500 mx-auto"></div>
            <p className="text-gray-700 text-lg mt-4 max-w-3xl mx-auto">
              Comprehensive solutions designed to address the unique challenges faced by farmers and vendors in the agricultural supply chain
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow border-t-4 border-green-600">
              <div className="h-64 bg-cover bg-center" style={{backgroundImage: `url(https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=800)`}}></div>
              <div className="p-6">
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3z"/>
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2 text-black">Farmer Services</h3>
                <p className="text-green-600 font-semibold mb-3">Better Prices & Direct Buyers</p>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">•</span>
                    <span>Direct access to verified vendors eliminating middlemen</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">•</span>
                    <span>30-40% higher price realization than traditional markets</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">•</span>
                    <span>Assured payments through digital escrow system</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">•</span>
                    <span>Easy product listing with quality grading</span>
                  </li>
                </ul>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow border-t-4 border-green-600">
              <div className="h-64 bg-cover bg-center" style={{backgroundImage: `url(https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=800)`}}></div>
              <div className="p-6">
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3z"/>
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2 text-black">Vendor Services</h3>
                <p className="text-green-600 font-semibold mb-3">Consistent Supply & Quality</p>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">•</span>
                    <span>Access to verified farmers ensuring reliable supply</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">•</span>
                    <span>Transparent pricing with real-time market rates</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">•</span>
                    <span>Quality-graded products with standardized assessment</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">•</span>
                    <span>Real-time order tracking from farm to market</span>
                  </li>
                </ul>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow border-t-4 border-green-600">
              <div className="h-64 bg-cover bg-center" style={{backgroundImage: `url(https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=800)`}}></div>
              <div className="p-6">
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z"/>
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2 text-black">Logistics & Quality</h3>
                <p className="text-green-600 font-semibold mb-3">Complete Supply Chain Management</p>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">•</span>
                    <span>Integrated logistics network ensuring timely delivery</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">•</span>
                    <span>Quality grading system maintaining standards</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">•</span>
                    <span>Real-time tracking throughout the supply chain</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">•</span>
                    <span>Quality control at every step</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Home

