import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  BookOpen, Utensils, Shirt, Droplets, PawPrint, Users,
  X, ArrowRight, Heart, ChevronRight
} from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'

const programs = [
  {
    icon: BookOpen,
    title: 'Education Support',
    tagline: 'Every child deserves to learn',
    color: 'blue',
    bgColor: 'bg-blue-50 dark:bg-blue-900/20',
    iconColor: 'text-blue-600 dark:text-blue-400',
    borderColor: 'border-blue-200 dark:border-blue-800',
    image: 'https://images.unsplash.com/photo-1497375638960-ca368c7231e4?w=800&auto=format&fit=crop',
    desc: 'Providing free tutoring, books, and academic mentoring to children from underprivileged families. We believe education is the single most powerful tool to break the cycle of poverty.',
    activities: ['Free tutoring sessions', 'Book and stationery distribution', 'Digital literacy workshops', 'Exam preparation support', 'Scholarship guidance'],
  },
  {
    icon: Utensils,
    title: 'Hunger Relief',
    tagline: 'No one should go to bed hungry',
    color: 'orange',
    bgColor: 'bg-orange-50 dark:bg-orange-900/20',
    iconColor: 'text-orange-600 dark:text-orange-400',
    borderColor: 'border-orange-200 dark:border-orange-800',
    image: 'https://images.unsplash.com/photo-1593113646773-028c64a8f1b8?w=800&auto=format&fit=crop',
    desc: 'Running regular meal distribution drives that provide hot, nutritious food to migrant workers, daily wage laborers, and homeless individuals who face food insecurity daily.',
    activities: ['Daily meal drives', 'Ration kit distribution', 'Festival food camps', 'Partnering with local restaurants', 'Emergency hunger relief'],
  },
  {
    icon: Utensils,
    title: 'Food Distribution',
    tagline: 'Nutrition for every family',
    color: 'amber',
    bgColor: 'bg-amber-50 dark:bg-amber-900/20',
    iconColor: 'text-amber-600 dark:text-amber-400',
    borderColor: 'border-amber-200 dark:border-amber-800',
    image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&auto=format&fit=crop',
    desc: 'Organizing large-scale food distribution events during festivals, disasters, and community gatherings to ensure families across the region have access to nutritious food.',
    activities: ['Festival food camps', 'Grocery kit drives', 'Monthly distribution events', 'Rural outreach programs', 'Nutrition awareness sessions'],
  },
  {
    icon: Shirt,
    title: 'Clothing Distribution',
    tagline: 'Warmth and dignity for all',
    color: 'purple',
    bgColor: 'bg-purple-50 dark:bg-purple-900/20',
    iconColor: 'text-purple-600 dark:text-purple-400',
    borderColor: 'border-purple-200 dark:border-purple-800',
    image: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=800&auto=format&fit=crop',
    desc: 'Collecting and distributing quality clothing to children, elderly individuals, and families living in poverty, ensuring everyone has access to the basic dignity of appropriate clothing.',
    activities: ['Winter clothing drives', 'School uniform distribution', 'Blanket drives in winter', 'Clothing collection camps', 'Festival dress donations'],
  },
  {
    icon: Droplets,
    title: "Hygiene & Women's Health",
    tagline: 'Health awareness that empowers',
    color: 'teal',
    bgColor: 'bg-teal-50 dark:bg-teal-900/20',
    iconColor: 'text-teal-600 dark:text-teal-400',
    borderColor: 'border-teal-200 dark:border-teal-800',
    image: 'https://images.unsplash.com/photo-1584515933487-779824d29309?w=800&auto=format&fit=crop',
    desc: "Conducting awareness workshops on menstrual health, personal hygiene, and sanitation for women and girls in rural communities where these topics remain taboo.",
    activities: ['Menstrual hygiene workshops', 'Sanitary pad distribution', 'Handwashing campaigns', 'School health programs', 'Community health camps'],
  },
  {
    icon: PawPrint,
    title: 'Animal Welfare',
    tagline: 'Compassion for all living beings',
    color: 'emerald',
    bgColor: 'bg-emerald-50 dark:bg-emerald-900/20',
    iconColor: 'text-emerald-600 dark:text-emerald-400',
    borderColor: 'border-emerald-200 dark:border-emerald-800',
    image: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=800&auto=format&fit=crop',
    desc: 'Caring for stray and injured animals in our communities through regular feeding drives, medical assistance, and adoption awareness campaigns.',
    activities: ['Daily stray animal feeding', 'Veterinary care camps', 'Adoption drives', 'Anti-cruelty awareness', 'Emergency animal rescue'],
  },
  {
    icon: Users,
    title: 'Youth Empowerment',
    tagline: 'Building tomorrow\'s leaders today',
    color: 'rose',
    bgColor: 'bg-rose-50 dark:bg-rose-900/20',
    iconColor: 'text-rose-600 dark:text-rose-400',
    borderColor: 'border-rose-200 dark:border-rose-800',
    image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&auto=format&fit=crop',
    desc: 'Organizing leadership workshops, skill-building sessions, and mentorship programs that prepare young people to become agents of positive change in their communities.',
    activities: ['Leadership workshops', 'Skill development sessions', 'Mentorship programs', 'Internship placements', 'Confidence building camps'],
  },
]

export default function Programs() {
  const [selected, setSelected] = useState(null)

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary-900 to-primary-800 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-20 -left-20 w-96 h-96 rounded-full bg-white" />
          <div className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full bg-orange-500" />
        </div>
        <div className="relative container-max text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-orange-400 font-semibold text-sm tracking-widest uppercase">What We Do</span>
            <h1 className="font-display text-5xl font-bold mt-3 mb-5">Our Programs</h1>
            <p className="text-primary-200 text-lg max-w-2xl mx-auto">
              Seven focused programs addressing education, nutrition, health, clothing, animal welfare, and youth development.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="section-padding bg-gray-50 dark:bg-gray-950">
        <div className="container-max">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {programs.map((prog, i) => (
              <motion.div
                key={prog.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                whileHover={{ y: -6 }}
                className="bg-white dark:bg-gray-900 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-xl transition-all cursor-pointer group"
                onClick={() => setSelected(prog)}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={prog.image}
                    alt={prog.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className={`absolute top-4 left-4 p-2.5 rounded-xl ${prog.bgColor} border ${prog.borderColor}`}>
                    <prog.icon className={`w-5 h-5 ${prog.iconColor}`} />
                  </div>
                </div>
                <div className="p-6">
                  <p className={`text-xs font-semibold uppercase tracking-wider mb-2 ${prog.iconColor}`}>{prog.tagline}</p>
                  <h3 className="font-display font-bold text-lg text-gray-900 dark:text-white mb-3">{prog.title}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed line-clamp-3">{prog.desc}</p>
                  <button className={`mt-4 inline-flex items-center gap-1.5 text-sm font-semibold ${prog.iconColor} group-hover:gap-2.5 transition-all`}>
                    Learn More <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-white dark:bg-gray-950">
        <div className="container-max text-center">
          <AnimatedSection>
            <h2 className="font-display text-3xl font-bold text-primary-900 dark:text-white mb-4">
              Want to Support These Programs?
            </h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto mb-8">
              Your time, skills, or support can directly power one of our seven programs. Join us as a volunteer.
            </p>
            <Link
              to="/volunteer"
              className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all hover:shadow-xl hover:shadow-orange-500/30 hover:-translate-y-0.5"
            >
              <Heart className="w-5 h-5" />
              Volunteer for a Program
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* MODAL */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: 'spring', damping: 25 }}
              className="bg-white dark:bg-gray-900 rounded-3xl overflow-hidden max-w-lg w-full shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-56">
                <img src={selected.image} alt={selected.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <button
                  onClick={() => setSelected(null)}
                  className="absolute top-4 right-4 w-9 h-9 bg-white/20 hover:bg-white/40 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="absolute bottom-4 left-4">
                  <h2 className="font-display text-2xl font-bold text-white">{selected.title}</h2>
                  <p className="text-white/80 text-sm">{selected.tagline}</p>
                </div>
              </div>
              <div className="p-6">
                <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-5">{selected.desc}</p>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3 text-sm">Key Activities:</h4>
                <ul className="space-y-2 mb-6">
                  {selected.activities.map((act) => (
                    <li key={act} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <ArrowRight className={`w-3.5 h-3.5 shrink-0 ${selected.iconColor}`} />
                      {act}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/volunteer"
                  onClick={() => setSelected(null)}
                  className="block w-full text-center bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-xl font-semibold transition-colors"
                >
                  Volunteer for This Program
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
