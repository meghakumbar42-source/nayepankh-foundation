import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight, ChevronDown, Heart, Users, BookOpen,
  Utensils, Shirt, Droplets, PawPrint, Zap, Award
} from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'
import CounterNumber from '../components/CounterNumber'

const trustStats = [
  { value: '200000', display: '2,00,000+', label: 'Lives Impacted', icon: Heart, color: 'text-orange-500' },
  { value: '2021', display: '2021', label: 'Officially Founded', icon: Award, color: 'text-primary-700' },
  { value: '7', display: '7', label: 'Core Programs', icon: Zap, color: 'text-emerald-500' },
  { value: '', display: 'UP Govt', label: 'Registered NGO', icon: Award, color: 'text-orange-500' },
]

const programs = [
  { icon: BookOpen, title: 'Education Support', desc: 'Empowering children through quality education and academic mentoring.', color: 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400' },
  { icon: Utensils, title: 'Hunger Relief', desc: 'Combating food insecurity by providing nutritious meals to those in need.', color: 'bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400' },
  { icon: Shirt, title: 'Clothing Distribution', desc: 'Distributing clothing essentials to underprivileged families across communities.', color: 'bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400' },
  { icon: Droplets, title: 'Hygiene Awareness', desc: "Promoting women's health and hygiene through awareness campaigns.', color: 'bg-teal-50 dark:bg-teal-900/20 text-teal-600 dark:text-teal-400" },
  { icon: PawPrint, title: 'Animal Welfare', desc: 'Caring for stray and injured animals through feeding and medical support.', color: 'bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400' },
  { icon: Users, title: 'Youth Empowerment', desc: 'Building leadership skills and confidence in young changemakers.', color: 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400' },
]

export default function Home() {
  return (
    <div>
      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=1600&auto=format&fit=crop"
            alt="Children learning"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/40 to-black/60" />
        </div>

        {/* Floating Decorative Elements */}
        <motion.div
          animate={{ y: [-12, 12, -12], rotate: [0, 5, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-32 left-10 w-16 h-16 rounded-full bg-orange-500/20 backdrop-blur-sm border border-orange-400/30 hidden lg:block"
        />
        <motion.div
          animate={{ y: [12, -12, 12], rotate: [0, -5, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-40 right-16 w-24 h-24 rounded-full bg-emerald-500/20 backdrop-blur-sm border border-emerald-400/30 hidden lg:block"
        />
        <motion.div
          animate={{ y: [-8, 8, -8] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/2 right-8 w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 hidden lg:block"
        />

        {/* Hero Content */}
        <div className="relative z-10 container-max px-4 sm:px-6 lg:px-8 py-32 text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 bg-orange-500/20 border border-orange-400/40 text-orange-300 text-sm font-medium px-5 py-2 rounded-full mb-8 backdrop-blur-sm"
          >
            <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />
            Student-Led NGO Since 2021
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="font-display text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-tight mb-6"
          >
            Giving Wings To{' '}
            <span className="text-orange-400">Uplift</span>
            <br />The Underprivileged
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="text-lg text-primary-100 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Born during the COVID-19 pandemic, NayePankh Foundation is a student-led NGO supporting communities through education, hunger relief, hygiene awareness, clothing support, animal welfare, and youth empowerment.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              to="/volunteer"
              className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-400 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all hover:shadow-2xl hover:shadow-orange-500/40 hover:-translate-y-1"
            >
              <Heart className="w-5 h-5" />
              Become a Volunteer
            </Link>
            <Link
              to="/programs"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/30 px-8 py-4 rounded-xl font-semibold text-lg transition-all backdrop-blur-sm hover:-translate-y-1"
            >
              Explore Programs
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/60"
        >
          <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ChevronDown className="w-5 h-5" />
          </motion.div>
        </motion.div>
      </section>

      {/* TRUST STATS */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-950">
        <div className="container-max">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {trustStats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="relative bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-lg shadow-gray-100 dark:shadow-none border border-gray-100 dark:border-gray-800 text-center overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary-50 to-transparent dark:from-primary-900/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className={`inline-flex p-3 rounded-xl mb-4 ${stat.color} bg-current/10`}>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
                <div className={`font-display text-3xl font-bold mb-1 ${stat.color}`}>
                  {stat.value ? (
                    <CounterNumber end={stat.value} suffix={stat.display.includes('+') ? '+' : ''} />
                  ) : (
                    stat.display
                  )}
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* MISSION SECTION */}
      <section className="section-padding bg-gray-50 dark:bg-gray-900">
        <div className="container-max">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection>
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1509099836639-18ba1795216d?w=800&auto=format&fit=crop"
                  alt="Volunteers helping community"
                  className="rounded-3xl shadow-2xl w-full object-cover h-[480px]"
                />
                <div className="absolute -bottom-6 -right-6 bg-white dark:bg-gray-900 rounded-2xl p-5 shadow-xl border border-gray-100 dark:border-gray-800">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center">
                      <Heart className="w-6 h-6 text-orange-500 fill-orange-500" />
                    </div>
                    <div>
                      <p className="font-display font-bold text-xl text-primary-900 dark:text-white">2,00,000+</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Lives Touched</p>
                    </div>
                  </div>
                </div>
                <div className="absolute -top-6 -left-6 bg-orange-500 rounded-2xl p-4 text-white shadow-xl">
                  <p className="font-bold text-lg">Est. 2021</p>
                  <p className="text-xs opacity-80">28 March</p>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <span className="text-orange-500 font-semibold text-sm tracking-widest uppercase">Our Story</span>
              <h2 className="font-display text-4xl font-bold text-primary-900 dark:text-white mt-3 mb-6">
                Born From Crisis,<br />Built With Purpose
              </h2>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-5">
                During the COVID-19 pandemic, a group of passionate students witnessed unprecedented suffering around them. Rather than standing idle, they came together to create meaningful change — and NayePankh Foundation was born.
              </p>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
                Officially launched on <strong className="text-primary-900 dark:text-white">28 March 2021</strong>, we have grown from a small student initiative into a UP Government registered NGO with thousands of lives impacted across multiple programs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 bg-primary-900 hover:bg-primary-800 text-white px-6 py-3.5 rounded-xl font-semibold transition-all hover:-translate-y-0.5 hover:shadow-lg"
                >
                  Our Full Story
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/programs"
                  className="inline-flex items-center gap-2 border-2 border-primary-900 dark:border-primary-400 text-primary-900 dark:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-900/20 px-6 py-3.5 rounded-xl font-semibold transition-all"
                >
                  View Programs
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* PROGRAMS PREVIEW */}
      <section className="section-padding bg-white dark:bg-gray-950">
        <div className="container-max">
          <AnimatedSection className="text-center mb-14">
            <span className="text-orange-500 font-semibold text-sm tracking-widest uppercase">What We Do</span>
            <h2 className="font-display text-4xl font-bold text-primary-900 dark:text-white mt-3 mb-4">
              Our Core Programs
            </h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
              Six pillars of change that address the most pressing needs of underprivileged communities.
            </p>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {programs.map((prog, i) => (
              <motion.div
                key={prog.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-xl transition-shadow group"
              >
                <div className={`inline-flex p-3 rounded-xl mb-4 ${prog.color}`}>
                  <prog.icon className="w-6 h-6" />
                </div>
                <h3 className="font-display font-semibold text-lg text-gray-900 dark:text-white mb-2">{prog.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{prog.desc}</p>
              </motion.div>
            ))}
          </div>

          <AnimatedSection className="text-center mt-12">
            <Link
              to="/programs"
              className="inline-flex items-center gap-2 bg-primary-900 hover:bg-primary-800 text-white px-8 py-4 rounded-xl font-semibold transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary-900/20"
            >
              View All Programs
              <ArrowRight className="w-5 h-5" />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* IMPACT BANNER */}
      <section className="section-padding bg-gradient-to-r from-primary-900 via-primary-800 to-primary-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-8 left-8 w-48 h-48 rounded-full border border-white" />
          <div className="absolute bottom-8 right-8 w-64 h-64 rounded-full border border-white" />
        </div>
        <div className="container-max relative text-center">
          <AnimatedSection>
            <h2 className="font-display text-4xl font-bold mb-4">Join the Movement</h2>
            <p className="text-primary-200 text-lg max-w-xl mx-auto mb-8">
              Every volunteer brings us closer to a world where every child has the opportunity to grow, learn, and thrive.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/volunteer"
                className="bg-orange-500 hover:bg-orange-400 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all hover:shadow-2xl hover:shadow-orange-500/30 hover:-translate-y-1"
              >
                Volunteer Today
              </Link>
              <Link
                to="/community-impact"
                className="bg-white/10 hover:bg-white/20 text-white border border-white/30 px-8 py-4 rounded-xl font-semibold text-lg transition-all backdrop-blur-sm"
              >
                See Our Impact
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
}
