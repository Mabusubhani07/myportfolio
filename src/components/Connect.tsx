import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { connectTopics, profile, type PageId } from '../data/portfolio';
import { EASE, Magnetic } from './fx';
import { PageBanner } from './PageChrome';
import FinalCTA from './FinalCTA';

export default function Connect({
  onReplay,
  onNavigate,
  onToast,
}: {
  onReplay: () => void;
  onNavigate: (id: PageId) => void;
  onToast: (msg: string) => void;
}) {
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [topic, setTopic] = useState<string>(connectTopics[0]);
  const [message, setMessage] = useState('');

  const channels = [
    ...(profile.email
      ? [
          {
            label: 'Email',
            value: profile.email,
            href: `mailto:${profile.email}`,
            tag: 'Direct',
          },
        ]
      : []),
    ...(profile.links.linkedin
      ? [
          {
            label: 'LinkedIn',
            value: 'linkedin.com/in/d-mabusubhani-25a815371',
            href: profile.links.linkedin,
            tag: 'Professional',
          },
        ]
      : []),
    ...(profile.links.github
      ? [
          {
            label: 'GitHub',
            value: 'github.com/Mabusubhani07',
            href: profile.links.github,
            tag: 'Engineering',
          },
        ]
      : []),
    ...(profile.links.medium
      ? [
          {
            label: 'Medium',
            value: 'medium.com/@01.mabhusubhani · Articles & Writing',
            href: profile.links.medium,
            tag: 'Writing & Kindle',
          },
        ]
      : []),
    {
      label: 'Campus & Location',
      value: `${profile.institutionFull}`,
      href: '',
      tag: 'Based In',
    },
    {
      label: 'Open To',
      value: 'Initiatives · Freelancing · Campus Collaborations · Technical Projects',
      href: '',
      tag: 'Availability',
    },
  ];

  const handleCopyEmail = async () => {
    if (!profile.email) return;
    try {
      await navigator.clipboard.writeText(profile.email);
      onToast(`Copied ${profile.email} to clipboard.`);
    } catch {
      onToast(`Email: ${profile.email}`);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      onToast('Please enter your name and message before sending.');
      return;
    }
    if (profile.email) {
      const subject = encodeURIComponent(`[${topic}] Message from ${name.trim()}`);
      const body = encodeURIComponent(
        `Name: ${name.trim()}\nEmail: ${senderEmail.trim() || 'Not provided'}\nTopic: ${topic}\n\n${message.trim()}`,
      );
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      onToast('Opening your email client with the pre-filled message.');
    } else {
      onToast(`Thank you, ${name.trim()} — your message regarding "${topic}" has been noted.`);
    }
    setName('');
    setSenderEmail('');
    setMessage('');
  };

  return (
    <>
      <PageBanner
        kicker="06 · Reach Out"
        title="Connect"
        subtitle="Open to conversations around technical builds, entrepreneurial initiatives, freelancing, Google Gemini campus activities, VSO collaborations, and financial markets."
      />

      <section className="relative py-12 sm:py-16">
        <div className="gutter grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-14">
          {/* Left: Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE }}
            className="space-y-6"
          >
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.32em] text-crimson-2">Direct Channels</p>
              <h3 className="mt-1 font-display text-4xl tracking-wide text-bone">Let&apos;s Connect</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist">
                Whether you want to collaborate on a build, discuss an initiative, explore freelance work, or connect on campus at {profile.institution}, reach out directly.
              </p>
            </div>

            <div className="grid gap-3">
              {channels.map((c) => {
                const inner = (
                  <div className="flex items-center justify-between gap-4 rounded-xl bg-ink-2 p-5 ring-1 ring-white/10 transition duration-300 hover:ring-crimson-2/55">
                    <div className="min-w-0">
                      <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-crimson-2">{c.tag}</span>
                      <p className="mt-1 text-base font-semibold text-bone">{c.label}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-mist">{c.value}</p>
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 text-sm text-bone">
                      {c.href ? '↗' : '✦'}
                    </span>
                  </div>
                );
                return c.href ? (
                  <a
                    key={c.label}
                    href={c.href}
                    target={c.href.startsWith('http') ? '_blank' : undefined}
                    rel={c.href.startsWith('http') ? 'noreferrer' : undefined}
                    data-cursor="link"
                    className="block"
                  >
                    {inner}
                  </a>
                ) : (
                  <div key={c.label}>{inner}</div>
                );
              })}
            </div>

            {profile.email && (
              <div className="flex flex-wrap gap-3 pt-1">
                <Magnetic>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="glass flex min-h-11 items-center gap-2 rounded-full px-5 text-xs font-semibold uppercase tracking-[0.18em] text-bone transition hover:bg-white/15"
                  >
                    Copy Email Address
                  </button>
                </Magnetic>
              </div>
            )}
          </motion.div>

          {/* Right: Interactive Message Composer */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
            className="relative overflow-hidden rounded-2xl bg-[linear-gradient(180deg,#121218,#0c0c11)] p-6 ring-1 ring-white/10 sm:p-8"
          >
            <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-crimson-2/70 to-transparent" />
            <p className="text-[10px] font-bold uppercase tracking-[0.32em] text-crimson-2">Start a Conversation</p>
            <h3 className="mt-1 font-display text-4xl tracking-wide text-bone">Send a Note</h3>

            <div className="mt-6 space-y-5">
              <div>
                <p className="mb-2.5 text-[10px] font-bold uppercase tracking-[0.26em] text-smoke">Topic</p>
                <div className="flex flex-wrap gap-2">
                  {connectTopics.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTopic(t)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                        topic === t
                          ? 'bg-crimson text-white shadow-[0_0_24px_rgba(229,19,43,0.45)]'
                          : 'border border-white/15 text-mist hover:border-white/35 hover:text-bone'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-[10px] font-bold uppercase tracking-[0.26em] text-smoke">Your Name</span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="mt-2 w-full rounded-xl border border-white/10 bg-ink px-4 py-3 text-sm text-bone placeholder:text-smoke focus:border-crimson-2 focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="text-[10px] font-bold uppercase tracking-[0.26em] text-smoke">Your Email</span>
                  <input
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="name@domain.com"
                    className="mt-2 w-full rounded-xl border border-white/10 bg-ink px-4 py-3 text-sm text-bone placeholder:text-smoke focus:border-crimson-2 focus:outline-none"
                  />
                </label>
              </div>

              <label className="block">
                <span className="text-[10px] font-bold uppercase tracking-[0.26em] text-smoke">Message</span>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share context about your initiative, project, freelancing scope, or campus collaboration..."
                  className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-ink px-4 py-3 text-sm text-bone placeholder:text-smoke focus:border-crimson-2 focus:outline-none"
                />
              </label>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <Magnetic>
                  <button
                    type="submit"
                    data-cursor="play"
                    className="flex min-h-12 items-center gap-2.5 rounded-full bg-crimson px-8 text-sm font-bold tracking-[0.14em] text-white shadow-[0_0_45px_rgba(229,19,43,0.45)] transition hover:bg-crimson-2"
                  >
                    SEND MESSAGE <span>→</span>
                  </button>
                </Magnetic>
                <span className="text-[11px] text-smoke">Topic: {topic}</span>
              </div>
            </div>
          </motion.form>
        </div>
      </section>

      <FinalCTA onReplay={onReplay} onNavigate={onNavigate} />
    </>
  );
}
