import Header from '../components/Header'
import Footer from '../components/Footer'
import cascadeImage from '../assets/clean-cascade-scenery-green-shore-tourism.jpg'
import landscapeImage from '../assets/stunning-natural-landscape.jpg'

function About() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-green-50 to-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">
              ABOUT <span className="text-green-600">BHARATH AGRIBRIDGE</span>
            </h1>
            <div className="flex justify-center items-center space-x-2 mb-4">
              <div className="w-16 h-1 bg-orange-500"></div>
              <div className="w-16 h-1 bg-black"></div>
            </div>
            <p className="text-gray-700 text-xl max-w-3xl mx-auto">
              Empowering Indian Agriculture Through Technology and Transparency
            </p>
          </div>
        </div>
      </section>
      
      {/* Who We Are Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="order-2 md:order-1">
              <div className="relative rounded-lg overflow-hidden shadow-xl">
                <img 
                  src="https://images.unsplash.com/photo-1593113598332-cd288d649433?w=800" 
                  alt="Indian farmers in field" 
                  className="w-full h-[500px] object-cover"
                />
              </div>
            </div>
            
            <div className="order-1 md:order-2 space-y-6">
              <h2 className="text-4xl font-bold mb-4 text-black">Who We Are</h2>
              <p className="text-gray-700 text-lg leading-relaxed">
                <span className="font-bold text-green-600">Bharath AgriBridge</span> is India's leading full-stack agricultural supply chain platform, revolutionizing how farmers and vendors connect. We are passionate about transforming India's agricultural sector by eliminating intermediaries, ensuring fair prices, and creating transparent marketplaces.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed">
                Founded with a vision to empower farmers and vendors alike, Bharath AgriBridge combines cutting-edge technology with deep agricultural expertise. Our platform bridges the gap between farmers who produce high-quality crops and vendors who need reliable, consistent supply.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed">
                We understand the challenges faced by Indian farmers - from price exploitation by middlemen to lack of market access, delayed payments, and information asymmetry. Similarly, vendors struggle with inconsistent supply, price opacity, and quality uncertainty. Bharath AgriBridge addresses these challenges comprehensively.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-8 text-center text-black">
              Our <span className="text-green-600">Story</span>
            </h2>
            <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
              <p>
                Bharath AgriBridge was born from a simple observation: <span className="font-semibold text-black">farmers were receiving only 20-30% of the final market price</span>, while middlemen were taking excessive margins. At the same time, vendors were struggling to find reliable suppliers and maintain quality standards.
              </p>
              <p>
                We realized that the traditional agricultural supply chain had multiple pain points that technology could solve. By creating a direct connection between farmers and vendors, implementing transparent pricing, ensuring quality control, and providing integrated logistics, we could transform the entire ecosystem.
              </p>
              <p>
                Today, Bharath AgriBridge serves thousands of farmers and vendors across India, facilitating millions of transactions annually. We've helped farmers increase their income by 30-40% while ensuring vendors get consistent, quality supply at transparent prices.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="bg-gradient-to-br from-green-50 to-white p-8 rounded-lg shadow-lg border-l-4 border-green-600">
              <div className="flex items-center mb-4">
                <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mr-4">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                  </svg>
                </div>
                <h3 className="text-3xl font-bold text-green-600">Our Vision</h3>
              </div>
              <p className="text-gray-700 text-lg leading-relaxed">
                To build India's most trusted and comprehensive farm-to-market bridge, connecting farmers directly with vendors through cutting-edge technology, complete transparency, and fair practices. We envision an agricultural ecosystem where farmers receive fair compensation for their produce, vendors get consistent quality supply, and the entire supply chain operates with efficiency and integrity.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-green-50 to-white p-8 rounded-lg shadow-lg border-l-4 border-green-600">
              <div className="flex items-center mb-4">
                <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mr-4">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                  </svg>
                </div>
                <h3 className="text-3xl font-bold text-green-600">Our Mission</h3>
              </div>
              <p className="text-gray-700 text-lg leading-relaxed">
                To empower farmers with technology, transparency, and fair pricing while ensuring vendors receive consistent, quality supply. We are committed to eliminating middlemen, reducing transaction costs, ensuring timely payments, and maintaining quality standards throughout the supply chain. Our mission is to create a win-win ecosystem where both farmers and vendors thrive.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Flow Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-black">
              How Our <span className="text-green-600">Platform Works</span>
            </h2>
            <div className="w-24 h-1 bg-green-600 mx-auto mb-8"></div>
          </div>
          
          <div className="bg-white p-8 rounded-lg shadow-lg mb-8">
            <div className="flex flex-wrap justify-center items-center gap-4 md:gap-6 text-lg mb-8">
              <div className="bg-green-600 text-white px-6 py-4 rounded-lg shadow-md font-bold">
                Farmer
              </div>
              <span className="text-3xl text-green-600">→</span>
              <div className="bg-green-600 text-white px-6 py-4 rounded-lg shadow-md font-bold">
                App Upload
              </div>
              <span className="text-3xl text-green-600">→</span>
              <div className="bg-green-600 text-white px-6 py-4 rounded-lg shadow-md font-bold">
                Vendor Order
              </div>
              <span className="text-3xl text-green-600">→</span>
              <div className="bg-green-600 text-white px-6 py-4 rounded-lg shadow-md font-bold">
                AgriBridge Logistics
              </div>
              <span className="text-3xl text-green-600">→</span>
              <div className="bg-green-600 text-white px-6 py-4 rounded-lg shadow-md font-bold">
                Delivery
              </div>
              <span className="text-3xl text-green-600">→</span>
              <div className="bg-green-600 text-white px-6 py-4 rounded-lg shadow-md font-bold">
                Payment
              </div>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center p-6 bg-gray-50 rounded-lg">
                <div className="text-4xl mb-4">👨‍🌾</div>
                <h4 className="font-bold text-lg mb-2 text-black">Farmers Upload Produce</h4>
                <p className="text-gray-600 text-sm">Farmers list their produce with quality details, quantity, and competitive pricing directly on the app</p>
              </div>
              <div className="text-center p-6 bg-gray-50 rounded-lg">
                <div className="text-4xl mb-4">🛒</div>
                <h4 className="font-bold text-lg mb-2 text-black">Vendors Place Orders</h4>
                <p className="text-gray-600 text-sm">Vendors browse, compare prices, check quality ratings, and place orders from verified farmers</p>
              </div>
              <div className="text-center p-6 bg-gray-50 rounded-lg">
                <div className="text-4xl mb-4">🚚</div>
                <h4 className="font-bold text-lg mb-2 text-black">Logistics & Delivery</h4>
                <p className="text-gray-600 text-sm">Our integrated logistics network ensures timely pickup from farms and delivery to vendors with quality control</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-black">
              Our Core <span className="text-green-600">Values</span>
            </h2>
            <div className="w-24 h-1 bg-green-600 mx-auto"></div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-gray-50 rounded-lg">
              <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/>
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-black">Transparency</h3>
              <p className="text-gray-700">
                Complete transparency in pricing, quality, and transactions. No hidden fees, no surprises - just honest, clear communication at every step.
              </p>
            </div>
            
            <div className="text-center p-8 bg-gray-50 rounded-lg">
              <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-black">Quality</h3>
              <p className="text-gray-700">
                Uncompromising commitment to quality. Every product is verified, graded, and tracked to ensure the highest standards for both farmers and vendors.
              </p>
            </div>
            
            <div className="text-center p-8 bg-gray-50 rounded-lg">
              <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"/>
                  <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd"/>
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-black">Innovation</h3>
              <p className="text-gray-700">
                Leveraging technology to solve age-old problems in agriculture. Our platform continuously evolves to better serve farmers and vendors.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default About
