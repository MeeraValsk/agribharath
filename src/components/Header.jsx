import { Link, useLocation } from 'react-router-dom'

function Header() {
  const location = useLocation()
  
  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/'
    }
    return location.pathname.startsWith(path)
  }
  
  const linkClass = (path) => {
    const active = isActive(path)
    return `px-4 py-2 rounded-md font-semibold transition-all ${
      active 
        ? 'bg-green-600 text-white' 
        : 'text-white hover:text-green-500 hover:bg-gray-800'
    }`
  }
  
  return (
    <header className="fixed top-0 w-full bg-black/95 backdrop-blur-sm z-50 shadow-lg">
      <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center">
            <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">BHARATH</h1>
            <p className="text-xs text-green-500 tracking-wider">AGRIBRIDGE</p>
          </div>
        </Link>
        <div className="hidden md:flex items-center space-x-4">
          <Link to="/" className={linkClass('/')}>HOME</Link>
          <Link to="/about" className={linkClass('/about')}>ABOUT US</Link>
          <Link to="/services" className={linkClass('/services')}>SERVICES</Link>
          <Link to="/features" className={linkClass('/features')}>FEATURES</Link>
          <Link to="/contact" className={linkClass('/contact')}>CONTACT US</Link>
          <button className="bg-green-600 text-white px-6 py-2 rounded-md font-bold hover:bg-green-700 transition-colors">LOGIN</button>
        </div>
        <button className="md:hidden text-white">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </nav>
    </header>
  )
}

export default Header

