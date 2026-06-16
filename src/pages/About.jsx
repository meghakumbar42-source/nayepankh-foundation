import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Heart, Target, Eye, ArrowRight, CheckCircle } from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'

const timeline = [
  { year: '2020', title: 'The Spark', desc: 'COVID-19 pandemic exposes massive inequality. A group of students begin informal relief efforts — distributing food and essentials to families in need.' },
  { year: 'Mar 2021', title: 'Official Launch', desc: 'NayePankh Foundation officially launched on 28 March 2021. The name "NayePankh" (New Wings) represents giving the underprivileged the wings to fly.' },
  { year: '2021', title: 'First Programs', desc: 'Education Support and Hunger Relief programs launched. First 1,000 lives directly impacted through community outreach in Uttar Pradesh.' },
  { year: '2022', title: 'Growing Impact', desc: 'Clothing Distribution and Hygiene Awareness programs added. Received UP Government registration, lending official recognition to our mission.' },
  { year: '2023', title: 'Expanding Reach', desc: 'Animal Welfare and Youth Empowerment programs launched. 80G and 12A certifications received, enabling tax benefits for donors.' },
  { year: '2024+', title: '2,00,000+ Lives', desc: 'Crossed the milestone of 2,00,000+ lives impacted. Continuing to grow with more volunteers, more programs, and deeper community roots.' },
]

const values = [
  'Compassion over charity — we walk alongside, not above',
  'Youth-led action creates generational change',
  'Dignity is non-negotiable for every person we serve',
  'Transparency in every rupee and every hour spent',
  'Sustainability through community ownership',
  'Education as the ultimate equalizer',
]

export default function About() {
  return (
    <div className="pt-20">
      {/* Page Hero */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary-900 via-primary-800 to-primary-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1542810634-71277d95dcbb?w=1200&auto=format&fit=crop"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative container-max text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="text-orange-400 font-semibold text-sm tracking-widest uppercase">Our Story</span>
            <h1 className="font-display text-5xl font-bold mt-3 mb-5">About NayePankh</h1>
            <p className="text-primary-200 text-lg max-w-2xl mx-auto">
              A student-led movement born from empathy, powered by action, and committed to giving wings to those who need it most.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-white dark:bg-gray-950">
        <div className="container-max">
          <div className="grid lg:grid-cols-2 gap-8">
            <AnimatedSection>
              <div className="bg-gradient-to-br from-primary-50 to-blue-50 dark:from-primary-900/20 dark:to-blue-900/20 rounded-3xl p-8 border border-primary-100 dark:border-primary-900/40 h-full">
                <div className="w-14 h-14 bg-primary-900 rounded-2xl flex items-center justify-center mb-6">
                  <Target className="w-7 h-7 text-white" />
                </div>
                <h2 className="font-display text-2xl font-bold text-primary-900 dark:text-white mb-4">Our Mission</h2>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg">
                  To create a society where children can prosper to their complete potential and enjoy equality in its true essence — where no child is held back by the circumstances of their birth.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.15}>
              <div className="bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-900/20 dark:to-amber-900/20 rounded-3xl p-8 border border-orange-100 dark:border-orange-900/40 h-full">
                <div className="w-14 h-14 bg-orange-500 rounded-2xl flex items-center justify-center mb-6">
                  <Eye className="w-7 h-7 text-white" />
                </div>
                <h2 className="font-display text-2xl font-bold text-primary-900 dark:text-white mb-4">Our Vision</h2>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg">
                  To promote kindness and inspire youth to give back to society — building a generation of empathetic leaders who understand that real success means lifting others as you rise.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* How It Started */}
      <section className="section-padding bg-gray-50 dark:bg-gray-900">
        <div className="container-max grid lg:grid-cols-2 gap-16 items-center">
          <AnimatedSection>
            <img
              src="https://images.unsplash.com/photo-1584515933487-779824d29309?w=800&auto=format&fit=crop"
              alt="Community service"
              className="rounded-3xl shadow-2xl w-full h-[460px] object-cover"
            />
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <span className="text-orange-500 font-semibold text-sm tracking-widest uppercase">How It Started</span>
            <h2 className="font-display text-4xl font-bold text-primary-900 dark:text-white mt-3 mb-6">
              A Pandemic Gave Birth to a Purpose
            </h2>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-5">
              When COVID-19 swept across India in 2020, it didn't just bring disease — it brought starvation, unemployment, and hopelessness to millions. A group of students, unable to ignore the suffering around them, began what started as informal neighborhood relief.
            </p>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-5">
              They cooked meals, distributed clothes, and tutored children who had lost access to school. Word spread. More students joined. What started with a handful grew into a movement.
            </p>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
              On <strong className="text-primary-900 dark:text-white">28 March 2021</strong>, NayePankh Foundation was officially launched — giving this movement a name, a structure, and an even stronger sense of purpose.
            </p>
            <Link
              to="/programs"
              className="inline-flex items-center gap-2 bg-primary-900 hover:bg-primary-800 text-white px-6 py-3.5 rounded-xl font-semibold transition-all hover:-translate-y-0.5 hover:shadow-lg"
            >
              See Our Programs
              <ArrowRight className="w-4 h-4" />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-white dark:bg-gray-950">
        <div className="container-max">
          <AnimatedSection className="text-center mb-16">
            <span className="text-orange-500 font-semibold text-sm tracking-widest uppercase">Our Journey</span>
            <h2 className="font-display text-4xl font-bold text-primary-900 dark:text-white mt-3">
              Milestones That Matter
            </h2>
          </AnimatedSection>

          <div className="relative max-w-4xl mx-auto">
            {/* Center line */}
            <div className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary-900 via-orange-500 to-emerald-500 lg:-translate-x-px" />

            <div className="space-y-12">
              {timeline.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className={`relative flex items-start gap-8 ${
                    i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                >
                  {/* Dot */}
                  <div className="absolute left-4 lg:left-1/2 w-3 h-3 rounded-full bg-orange-500 border-2 border-white dark:border-gray-950 shadow-md -translate-x-1 lg:-translate-x-1.5 mt-2" />

                  {/* Spacer for desktop */}
                  <div className="hidden lg:block lg:w-1/2" />

                  {/* Content */}
                  <div className={`ml-12 lg:ml-0 lg:w-1/2 ${i % 2 === 0 ? 'lg:pl-10' : 'lg:pr-10'}`}>
                    <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-800">
                      <span className="inline-block bg-primary-900 text-white text-xs font-bold px-3 py-1 rounded-full mb-3">
                        {item.year}
                      </span>
                      <h3 className="font-display font-bold text-lg text-gray-900 dark:text-white mb-2">{item.title}</h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-primary-900 text-white">
        <div className="container-max">
          <AnimatedSection className="text-center mb-12">
            <span className="text-orange-400 font-semibold text-sm tracking-widest uppercase">What Guides Us</span>
            <h2 className="font-display text-4xl font-bold mt-3 mb-4">Our Core Values</h2>
            <p className="text-primary-200 max-w-xl mx-auto">
              These principles are not just words — they shape every decision we make and every life we touch.
            </p>
          </AnimatedSection>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {values.map((val, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex items-start gap-3 bg-white/5 border border-white/10 rounded-xl p-5"
              >
                <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <p className="text-primary-100 text-sm leading-relaxed">{val}</p>
              </motion.div>
            ))}
          </div>
          <AnimatedSection className="text-center mt-12">
            <Link
              to="/volunteer"
              className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-400 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all hover:shadow-xl hover:shadow-orange-500/30 hover:-translate-y-1"
            >
              <Heart className="w-5 h-5" />
              Join Our Mission
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
}
