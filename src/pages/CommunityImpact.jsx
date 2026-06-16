import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ZoomIn, Filter } from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'
import CounterNumber from '../components/CounterNumber'
import { Heart, Users, BookOpen, Utensils, Shirt, PawPrint } from 'lucide-react'

const categories = ['All', 'Education', 'Food & Nutrition', 'Clothing', 'Hygiene', 'Animal Welfare', 'Community']

const galleryItems = [
  { id: 1, category: 'Education', title: 'Children Learning Together', src: 'https://images.unsplash.com/photo-1497375638960-ca368c7231e4?w=600&auto=format&fit=crop', height: 'h-64' },
  { id: 2, category: 'Food & Nutrition', title: 'Community Meal Drive', src: 'https://images.unsplash.com/photo-1593113646773-028c64a8f1b8?w=600&auto=format&fit=crop', height: 'h-48' },
  { id: 3, category: 'Community', title: 'Volunteers In Action', src: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&auto=format&fit=crop', height: 'h-72' },
  { id: 4, category: 'Clothing', title: 'Winter Clothing Drive', src: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=600&auto=format&fit=crop', height: 'h-52' },
  { id: 5, category: 'Education', title: 'Outdoor Tutoring Session', src: 'https://images.unsplash.com/photo-1509099836639-18ba1795216d?w=600&auto=format&fit=crop', height: 'h-60' },
  { id: 6, category: 'Hygiene', title: 'Health Awareness Camp', src: 'https://images.unsplash.com/photo-1584515933487-779824d29309?w=600&auto=format&fit=crop', height: 'h-44' },
  { id: 7, category: 'Animal Welfare', title: 'Feeding Stray Animals', src: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=600&auto=format&fit=crop', height: 'h-64' },
  { id: 8, category: 'Community', title: 'Youth Leadership Workshop', src: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&auto=format&fit=crop', height: 'h-48' },
  { id: 9, category: 'Food & Nutrition', title: 'Ration Kit Distribution', src: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600&auto=format&fit=crop', height: 'h-56' },
  { id: 10, category: 'Education', title: 'Book Distribution Event', src: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&auto=format&fit=crop', height: 'h-72' },
  { id: 11, category: 'Community', title: 'Village Outreach Program', src: 'https://images.unsplash.com/photo-1542810634-71277d95dcbb?w=600&auto=format&fit=crop', height: 'h-48' },
  { id: 12, category: 'Clothing', title: 'Festival Clothing Drive', src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&auto=format&fit=crop', height: 'h-56' },
]

const impactHighlights = [
  { icon: BookOpen, label: 'Children Educated', value: '5000', suffix: '+', color: 'text-blue-500' },
  { icon: Utensils, label: 'Meals Distributed', value: '50000', suffix: '+', color: 'text-orange-500' },
  { icon: Shirt, label: 'Clothing Items', value: '10000', suffix: '+', color: 'text-purple-500' },
  { icon: PawPrint, label: 'Animals Cared For', value: '2000', suffix: '+', color: 'text-emerald-500' },
  { icon: Users, label: 'Active Volunteers', value: '500', suffix: '+', color: 'text-rose-500' },
  { icon: Heart, label: 'Lives Impacted', value: '200000', suffix: '+', color: 'text-red-500' },
]

export default function CommunityImpact() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [lightbox, setLightbox] = useState(null)

  const filtered = activeFilter === 'All'
    ? galleryItems
    : galleryItems.filter((item) => item.category === activeFilter)

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary-900 to-primary-800 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img
            src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1200&auto=format&fit=crop"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative container-max text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-orange-400 font-semibold text-sm tracking-widest uppercase">Real Change</span>
            <h1 className="font-display text-5xl font-bold mt-3 mb-5">Community Impact</h1>
            <p className="text-primary-200 text-lg max-w-2xl mx-auto">
              Every photo tells a story. Every story represents a life touched. Explore the real, on-ground impact of NayePankh Foundation across Uttar Pradesh.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Impact Numbers */}
      <section className="section-padding bg-white dark:bg-gray-950">
        <div className="container-max">
          <AnimatedSection className="text-center mb-14">
            <span className="text-orange-500 font-semibold text-sm tracking-widest uppercase">By The Numbers</span>
            <h2 className="font-display text-4xl font-bold text-primary-900 dark:text-white mt-3">
              Impact Overview
            </h2>
          </AnimatedSection>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
            {impactHighlights.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="text-center bg-gray-50 dark:bg-gray-900 rounded-2xl p-5 border border-gray-100 dark:border-gray-800"
              >
                <item.icon className={`w-7 h-7 mx-auto mb-3 ${item.color}`} />
                <div className={`font-display text-2xl font-bold ${item.color}`}>
                  <CounterNumber end={item.value} suffix={item.suffix} />
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{item.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="section-padding bg-gray-50 dark:bg-gray-900">
        <div className="container-max">
          <AnimatedSection className="text-center mb-10">
            <span className="text-orange-500 font-semibold text-sm tracking-widest uppercase">Activity Highlights</span>
            <h2 className="font-display text-4xl font-bold text-primary-900 dark:text-white mt-3 mb-4">
              Our Work In Action
            </h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
              Filter by program area to see specific activities and their real-world impact.
            </p>
          </AnimatedSection>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeFilter === cat
                    ? 'bg-primary-900 text-white shadow-lg shadow-primary-900/20'
                    : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:border-primary-300 dark:hover:border-primary-600'
                }`}
              >
                {cat === 'All' && <Filter className="w-3.5 h-3.5" />}
                {cat}
              </button>
            ))}
          </div>

          {/* Masonry Gallery */}
          <motion.div layout className="masonry-grid">
            <AnimatePresence>
              {filtered.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.35 }}
                  className="masonry-item group relative cursor-pointer rounded-2xl overflow-hidden"
                  onClick={() => setLightbox(item)}
                >
                  <div className={`${item.height} w-full`}>
                    <img
                      src={item.src}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                    <p className="text-white text-xs font-semibold uppercase tracking-wider text-orange-400 mb-1">{item.category}</p>
                    <p className="text-white font-semibold text-sm">{item.title}</p>
                    <div className="mt-2 w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                      <ZoomIn className="w-4 h-4 text-white" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filtered.length === 0 && (
            <div className="text-center py-16 text-gray-400 dark:text-gray-600">
              <p className="text-lg">No items in this category yet.</p>
            </div>
          )}
        </div>
      </section>

      {/* Community Stories Placeholder */}
      <section className="section-padding bg-white dark:bg-gray-950">
        <div className="container-max">
          <AnimatedSection className="text-center mb-12">
            <span className="text-orange-500 font-semibold text-sm tracking-widest uppercase">Volunteer Contributions</span>
            <h2 className="font-display text-4xl font-bold text-primary-900 dark:text-white mt-3 mb-4">
              Driven By Dedicated Volunteers
            </h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
              NayePankh Foundation runs entirely on the passion of student volunteers. Every meal, every book, every smile is made possible by young people who chose to give back.
            </p>
          </AnimatedSection>

          <div className="grid lg:grid-cols-3 gap-6">
            {[
              { title: 'Weekend Warriors', desc: 'Every weekend, volunteers take to the streets to distribute food, clothing, and care to communities in need.', icon: Heart },
              { title: 'Student Educators', desc: 'College students dedicate their free time to tutoring underprivileged children, bridging the education gap.', icon: BookOpen },
              { title: 'Community Champions', desc: 'Local volunteers who organize camp drives, collect donations, and mobilize their neighborhoods for good.', icon: Users },
            ].map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-gradient-to-br from-primary-50 to-blue-50 dark:from-primary-900/20 dark:to-blue-900/20 rounded-2xl p-7 border border-primary-100 dark:border-primary-900/30"
              >
                <div className="w-12 h-12 bg-primary-900 rounded-xl flex items-center justify-center mb-5">
                  <card.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-display font-bold text-lg text-primary-900 dark:text-white mb-3">{card.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">{card.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', damping: 25 }}
              className="relative max-w-3xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setLightbox(null)}
                className="absolute -top-4 -right-4 w-10 h-10 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-colors z-10"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={lightbox.src.replace('w=600', 'w=1200')}
                alt={lightbox.title}
                className="w-full rounded-2xl shadow-2xl"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent rounded-b-2xl p-5">
                <p className="text-orange-400 text-xs font-semibold uppercase tracking-wider">{lightbox.category}</p>
                <p className="text-white font-semibold mt-1">{lightbox.title}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
