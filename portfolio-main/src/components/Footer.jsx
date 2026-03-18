import { siteData } from '../data/portfolioData'

const Footer = () => {
  const { brand, contact } = siteData
  const navLinks = [
    { label: 'How It Works', href: '#process' },
    { label: 'Benefits', href: '#about' },
    { label: 'Features', href: '#projects' },
    { label: 'Team', href: '#contact' }
  ]

  return (
    <footer id="contact" className="relative bg-[#05070b] py-20 sm:py-32">
      <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-black/10 to-transparent" />
      <div className="section-shell">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Left Side: Contact Info & Heading */}
          <div>
            <p className="text-sm font-medium text-blue-400/80 mb-4">+ Contact Us</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight tracking-tighter max-w-lg">
              Interested in working together, trying our platform or simply learning more?
            </h2>
            <div className="mt-10">
              <p className="text-sm text-slate-400">Contact {brand} at:</p>
              <a 
                href={`mailto:${contact.email}`}
                className="text-lg font-semibold text-white hover:text-blue-400 transition-colors duration-300 group inline-block mt-2"
              >
                {contact.email}
                <span className="inline-block transition-transform duration-300 group-hover:translate-x-1"> ↗</span>
              </a>
            </div>
          </div>

          {/* Right Side: Navigation */}
          <div className="flex justify-end items-end">
            <div className="flex gap-10">
              {navLinks.map(link => (
                <a key={link.label} href={link.href} className="text-base font-medium text-slate-400 hover:text-white transition-colors">
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
