import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Wind, Mail, Phone, MapPin, Heart, ExternalLink } from 'lucide-react'

const quickLinks = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Programs', path: '/programs' },
  { name: 'Community Impact', path: '/community-impact' },
  { name: 'Volunteer', path: '/volunteer' },
]

const programs = [
  'Education Support',
  'Hunger Relief',
  'Food Distribution',
  'Clothing Distribution',
  'Hygiene Awareness',
  'Animal Welfare',
]

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-300">
      {/* CTA Band */}
      <div className="bg-gradient-to-r from-primary-900 via-primary-800 to-primary-900 py-12 px-4">
        <div className="container-max text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-3xl font-bold text-white mb-3">
              Ready to Make a Difference?
            </h2>
            <p className="text-primary-200 mb-6">
              Join thousands of volunteers who are changing lives every day.
            </p>
            <Link
              to="/volunteer"
              className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-400 text-white px-8 py-3.5 rounded-xl font-semibold transition-all hover:shadow-xl hover:shadow-orange-500/30 hover:-translate-y-0.5"
            >
              <Heart className="w-4 h-4" />
              Become a Volunteer
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="section-padding !py-16">
        <div className="container-max grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 bg-gradient-to-br from-primary-700 to-primary-900 rounded-xl flex items-center justify-center">
                <Wind className="text-white w-5 h-5" />
              </div>
              <div>
                <span className="font-display font-bold text-white text-lg leading-none block">NayePankh</span>
                <span className="text-[10px] text-orange-400 tracking-widest uppercase">Foundation</span>
              </div>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed mb-5">
              A student-led NGO born during COVID-19, officially launched in 2021. Giving wings to the underprivileged through education, nutrition, and community care.
            </p>
            <div className="flex flex-wrap gap-2">
              {['UP Govt Registered', '80G Certified', '12A Certified'].map((cert) => (
                <span key={cert} className="text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-1 rounded-full">
                  ✓ {cert}
                </span>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-semibold text-white mb-5">Quick Links</h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-gray-400 hover:text-orange-400 transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-orange-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h3 className="font-display font-semibold text-white mb-5">Our Programs</h3>
            <ul className="space-y-2.5">
              {programs.map((p) => (
                <li key={p}>
                  <Link
                    to="/programs"
                    className="text-sm text-gray-400 hover:text-orange-400 transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-orange-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {p}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display font-semibold text-white mb-5">Contact Us</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="mailto:contact@nayepankh.com"
                  className="flex items-start gap-3 text-sm text-gray-400 hover:text-orange-400 transition-colors group"
                >
                  <Mail className="w-4 h-4 mt-0.5 text-orange-500 shrink-0" />
                  contact@nayepankh.com
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-gray-400">
                <Phone className="w-4 h-4 mt-0.5 text-orange-500 shrink-0" />
                <span>Available on Official Website</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-gray-400">
                <MapPin className="w-4 h-4 mt-0.5 text-orange-500 shrink-0" />
                Uttar Pradesh, India
              </li>
            </ul>

            <a
              href="https://nayepankh.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-5 text-sm text-primary-400 hover:text-orange-400 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Visit Official Website
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 py-6 px-4">
        <div className="container-max flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} NayePankh Foundation. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Made with <Heart className="w-3 h-3 text-orange-500 fill-orange-500" /> for a better tomorrow
          </p>
        </div>
      </div>
    </footer>
  )
}
