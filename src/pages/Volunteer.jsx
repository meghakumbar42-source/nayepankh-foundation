import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Award, Users, Heart, Briefcase, Network, CheckCircle, Send, Loader
} from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'

const benefits = [
  { icon: Briefcase, title: 'Practical Experience', desc: 'Gain hands-on NGO management, event planning, and community outreach experience that stands out on your resume.' },
  { icon: Users, title: 'Leadership Development', desc: 'Step into leadership roles, lead drives, mentor juniors, and develop skills that shape future leaders.' },
  { icon: Heart, title: 'Community Impact', desc: 'Know that your every hour directly translates to meals served, children taught, and lives improved.' },
  { icon: Network, title: 'Networking Opportunities', desc: 'Connect with like-minded changemakers, social entrepreneurs, and NGO professionals across India.' },
  { icon: Award, title: 'Certificates & Recognition', desc: 'Receive official certificates of appreciation recognized by our UP Government registered NGO.' },
]

const areasOfInterest = [
  'Education Support',
  'Food & Hunger Relief',
  'Clothing Distribution',
  "Hygiene & Women's Health",
  'Animal Welfare',
  'Youth Empowerment',
  'Event Management',
  'Social Media & Marketing',
  'Fundraising',
  'Photography & Documentation',
]

const initialForm = {
  fullName: '',
  email: '',
  phone: '',
  city: '',
  areaOfInterest: '',
  message: '',
}

export default function Volunteer() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | loading | success

  const validate = () => {
    const errs = {}
    if (!form.fullName.trim()) errs.fullName = 'Full name is required'
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) errs.email = 'Enter a valid email'
    if (!form.phone.match(/^[6-9]\d{9}$/)) errs.phone = 'Enter a valid 10-digit Indian mobile number'
    if (!form.city.trim()) errs.city = 'City is required'
    if (!form.areaOfInterest) errs.areaOfInterest = 'Please select an area of interest'
    return errs
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' })
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    setStatus('loading')
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1800))
    setStatus('success')
  }

  const handleReset = () => {
    setForm(initialForm)
    setErrors({})
    setStatus('idle')
  }

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-orange-600 to-orange-500 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200&auto=format&fit=crop"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative container-max text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="bg-white/20 text-white font-semibold text-sm tracking-widest uppercase px-4 py-1.5 rounded-full inline-block mb-5 backdrop-blur-sm">
              Join the Family
            </span>
            <h1 className="font-display text-5xl font-bold mt-1 mb-5">Become a Volunteer</h1>
            <p className="text-orange-100 text-lg max-w-2xl mx-auto">
              Your time and passion can change lives. Fill in the form below and our team will reach out to help you find the perfect way to contribute.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section-padding bg-white dark:bg-gray-950">
        <div className="container-max">
          <AnimatedSection className="text-center mb-12">
            <span className="text-orange-500 font-semibold text-sm tracking-widest uppercase">Why Volunteer</span>
            <h2 className="font-display text-4xl font-bold text-primary-900 dark:text-white mt-3">
              What You Gain
            </h2>
          </AnimatedSection>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {benefits.map((b, i) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -5 }}
                className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-6 text-center border border-gray-100 dark:border-gray-800 hover:shadow-xl transition-all"
              >
                <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <b.icon className="w-6 h-6 text-orange-500" />
                </div>
                <h3 className="font-display font-semibold text-sm text-gray-900 dark:text-white mb-2">{b.title}</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">{b.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="section-padding bg-gray-50 dark:bg-gray-900">
        <div className="container-max max-w-3xl">
          <AnimatedSection className="text-center mb-12">
            <span className="text-orange-500 font-semibold text-sm tracking-widest uppercase">Apply Now</span>
            <h2 className="font-display text-4xl font-bold text-primary-900 dark:text-white mt-3">
              Volunteer Application
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mt-3">
              Fill in your details below. Our volunteer coordinator will contact you within 48 hours.
            </p>
          </AnimatedSection>

          <AnimatePresence mode="wait">
            {status === 'success' ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="bg-white dark:bg-gray-900 rounded-3xl p-12 text-center border border-gray-100 dark:border-gray-800 shadow-lg"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', damping: 15, delay: 0.2 }}
                  className="w-20 h-20 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mx-auto mb-6"
                >
                  <CheckCircle className="w-10 h-10 text-emerald-500" />
                </motion.div>
                <h3 className="font-display text-3xl font-bold text-gray-900 dark:text-white mb-4">
                  Application Submitted!
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-3 max-w-md mx-auto">
                  Thank you, <strong>{form.fullName}</strong>! We've received your volunteer application for <strong>{form.areaOfInterest}</strong>.
                </p>
                <p className="text-gray-500 dark:text-gray-400 text-sm mb-8">
                  Our team will reach out to <strong>{form.email}</strong> within 48 hours with next steps.
                </p>
                <button
                  onClick={handleReset}
                  className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-xl font-semibold transition-colors"
                >
                  Submit Another Application
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <form
                  onSubmit={handleSubmit}
                  className="bg-white dark:bg-gray-900 rounded-3xl p-8 sm:p-10 border border-gray-100 dark:border-gray-800 shadow-lg space-y-6"
                  noValidate
                >
                  <div className="grid sm:grid-cols-2 gap-6">
                    {/* Full Name */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                        Full Name <span className="text-orange-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        value={form.fullName}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className={`w-full px-4 py-3 rounded-xl border text-sm transition-colors bg-gray-50 dark:bg-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500/40 ${
                          errors.fullName
                            ? 'border-red-400 bg-red-50 dark:bg-red-900/20'
                            : 'border-gray-200 dark:border-gray-700 focus:border-orange-400'
                        }`}
                      />
                      {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                        Email Address <span className="text-orange-500">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className={`w-full px-4 py-3 rounded-xl border text-sm transition-colors bg-gray-50 dark:bg-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500/40 ${
                          errors.email
                            ? 'border-red-400 bg-red-50 dark:bg-red-900/20'
                            : 'border-gray-200 dark:border-gray-700 focus:border-orange-400'
                        }`}
                      />
                      {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                        Phone Number <span className="text-orange-500">*</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="10-digit mobile number"
                        maxLength={10}
                        className={`w-full px-4 py-3 rounded-xl border text-sm transition-colors bg-gray-50 dark:bg-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500/40 ${
                          errors.phone
                            ? 'border-red-400 bg-red-50 dark:bg-red-900/20'
                            : 'border-gray-200 dark:border-gray-700 focus:border-orange-400'
                        }`}
                      />
                      {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                    </div>

                    {/* City */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                        City <span className="text-orange-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="city"
                        value={form.city}
                        onChange={handleChange}
                        placeholder="Your city"
                        className={`w-full px-4 py-3 rounded-xl border text-sm transition-colors bg-gray-50 dark:bg-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500/40 ${
                          errors.city
                            ? 'border-red-400 bg-red-50 dark:bg-red-900/20'
                            : 'border-gray-200 dark:border-gray-700 focus:border-orange-400'
                        }`}
                      />
                      {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
                    </div>
                  </div>

                  {/* Area of Interest */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Area of Interest <span className="text-orange-500">*</span>
                    </label>
                    <select
                      name="areaOfInterest"
                      value={form.areaOfInterest}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl border text-sm transition-colors bg-gray-50 dark:bg-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500/40 ${
                        errors.areaOfInterest
                          ? 'border-red-400 bg-red-50 dark:bg-red-900/20'
                          : 'border-gray-200 dark:border-gray-700 focus:border-orange-400'
                      }`}
                    >
                      <option value="">Select an area...</option>
                      {areasOfInterest.map((area) => (
                        <option key={area} value={area}>{area}</option>
                      ))}
                    </select>
                    {errors.areaOfInterest && <p className="text-red-500 text-xs mt-1">{errors.areaOfInterest}</p>}
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Why do you want to volunteer?{' '}
                      <span className="text-gray-400 font-normal">(Optional)</span>
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Tell us a bit about yourself and why you'd like to volunteer with NayePankh Foundation..."
                      className="w-full px-4 py-3 rounded-xl border text-sm transition-colors bg-gray-50 dark:bg-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500/40 resize-none border-gray-200 dark:border-gray-700 focus:border-orange-400"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="w-full flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 disabled:opacity-70 text-white py-4 rounded-xl font-semibold text-base transition-all hover:shadow-xl hover:shadow-orange-500/30 hover:-translate-y-0.5 disabled:hover:translate-y-0"
                  >
                    {status === 'loading' ? (
                      <>
                        <Loader className="w-4 h-4 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Submit Application
                      </>
                    )}
                  </button>

                  <p className="text-xs text-center text-gray-400 dark:text-gray-500">
                    By submitting, you agree to be contacted by NayePankh Foundation regarding volunteering opportunities.
                  </p>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Bottom Image */}
      <section className="relative h-72 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1542810634-71277d95dcbb?w=1600&auto=format&fit=crop"
          alt="Volunteers"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary-900/70 flex items-center justify-center">
          <AnimatedSection className="text-center text-white px-4">
            <h2 className="font-display text-3xl font-bold mb-3">"The best way to find yourself is to lose yourself in the service of others."</h2>
            <p className="text-primary-200">— Mahatma Gandhi</p>
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
}
