import { CheckCircle2, MessageCircle, ShieldCheck, Smartphone, Zap } from 'lucide-react'
import { motion } from 'framer-motion'

const VALUES = [
  {
    title: 'Built for inquiries',
    text: 'Clear calls to action, WhatsApp paths, and quote forms placed where visitors expect them.',
    icon: MessageCircle,
  },
  {
    title: 'Mobile-first',
    text: 'Layouts are designed for phone screens first, then expanded for tablet and desktop.',
    icon: Smartphone,
  },
  {
    title: 'Handled setup',
    text: 'We manage hosting, forms, SSL, and the launch details that usually slow business owners down.',
    icon: ShieldCheck,
  },
  {
    title: 'Fast launch',
    text: 'Starter websites move from content check-in to launch in 5-10 business days.',
    icon: Zap,
  },
]

const TIMELINE = [
  { label: 'Days 1-3', text: 'Package choice and content collection' },
  { label: 'Days 4-7', text: 'Design build and revision rounds' },
  { label: 'Days 8-10', text: 'Forms, mobile QA, and launch' },
]

const listVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
}

export function ValueAccordion() {
  return (
    <div className="flex flex-col gap-12">
      <div className="max-w-5xl">
        <p className="text-sm font-extrabold uppercase tracking-wide text-violet">Our approach</p>
        <h2 className="display-tight mt-4 max-w-3xl text-5xl  text-ink sm:text-6xl lg:text-7xl">
          Simple websites with a clear path to contact
        </h2>
      </div>

      <div className="flex flex-col gap-10">
        <motion.div
          className="flex flex-col gap-8 md:flex-row md:flex-wrap"
          variants={listVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          {VALUES.map((item) => {
            const Icon = item.icon

            return (
              <motion.article
                key={item.title}
                variants={itemVariants}
                className="flex-1 border-t border-line py-5 md:min-w-[300px] lg:basis-[calc(50%-1rem)]"
              >
                <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-full border border-line bg-panel text-violet">
                  <Icon aria-hidden className="h-5 w-5" />
                </div>
                <h3 className="text-2xl font-black text-ink">{item.title}</h3>
                <p className="mt-3 leading-7 text-muted">{item.text}</p>
              </motion.article>
            )
          })}
        </motion.div>

        <motion.div
          className="border-t border-line pt-8"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <div className="flex items-center gap-3">
            <CheckCircle2 aria-hidden className="h-5 w-5 text-violet" />
            <h3 className="text-2xl font-black text-ink">Transparent timeline</h3>
          </div>

          <div className="mt-6 flex flex-col gap-4 lg:flex-row">
            {TIMELINE.map((step) => (
              <div key={step.label} className="flex-1 rounded-lg border border-line bg-panel p-5 lg:min-w-0">
                <p className="text-sm font-black uppercase text-violet">{step.label}</p>
                <p className="mt-3 leading-7 text-muted">{step.text}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
