// FILE PURPOSE: Contact information component. Shows email, phone, location, and a mail link.
import { Mail, MapPin, Phone, Send } from 'lucide-react'
import { profile } from '@/lib/data'

// Contact details prepared as an array so the UI can render them with map().
const details = [
  { label: 'Email', value: profile.email, Icon: Mail },
  { label: 'Phone', value: profile.phone, Icon: Phone },
  { label: 'Location', value: profile.location, Icon: MapPin },
]

// Main component/page exported from this file.
export default function Contact() {
  return (
    <section id="contact" className="border-t border-line bg-bg-raised">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 lg:grid-cols-[1.3fr_2fr_auto] lg:items-center lg:px-8">
        <div className="flex gap-4">
          <Mail className="mt-1 size-6 shrink-0 text-accent" />
          <div>
            <h2 className="text-xl font-bold">Let&apos;s Work Together</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {profile.available
                ? "I'm currently available for freelance work. Let's build something great together."
                : "I'm booked at the moment, but happy to talk about what's next."}
            </p>
          </div>
        </div>
        <dl className="grid gap-5 sm:grid-cols-[1.5fr_1fr_1fr]">
          {details.map(({ label, value, Icon }) => (
            <div key={label} className="min-w-0">
              <dt className="flex items-center gap-1.5 text-xs font-medium text-accent-soft">
                <Icon className="size-3.5" /> {label}
              </dt>
              <dd className="mt-1.5 text-sm break-words">{value}</dd>
            </div>
          ))}
        </dl>
        <a
          href={`mailto:${profile.email}`}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-7 py-3.5 text-sm font-semibold whitespace-nowrap text-white transition-colors duration-150 hover:bg-accent-strong"
        >
          Get in Touch <Send className="size-4" />
        </a>
      </div>
    </section>
  )
}