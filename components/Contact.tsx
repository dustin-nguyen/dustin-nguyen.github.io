import React, { useState } from 'react';
import Section from './Section';
import { PROFILE_DATA } from '../constants';
import { ArrowUpRight, Check, Copy, FileText, Linkedin, Mail } from 'lucide-react';
import Reveal from './Reveal';
import { useCopy } from './useCopy';

const INTENTS = [
  {
    id: 'role',
    label: "I'm hiring for a role",
    subject: 'Android role: intro from your portfolio',
    body: "Hi Duc,\n\nI found your portfolio and want to talk about a role.\n\nRole:\nTeam / company:\nLocation or remote:\nGood times for a call:\n\nThanks,",
  },
  {
    id: 'referral',
    label: 'Referral or intro',
    subject: 'Intro from your portfolio',
    body: "Hi Duc,\n\nI want to introduce you to someone, or ask for an intro.\n\nWho:\nWhy:\n\nThanks,",
  },
  {
    id: 'collab',
    label: 'Project or question',
    subject: 'Question from your portfolio',
    body: "Hi Duc,\n\nI have a question about your work.\n\n\nThanks,",
  },
] as const;

const Contact: React.FC = () => {
  const { contact, hero, socials } = PROFILE_DATA;
  const [intentId, setIntentId] = useState<(typeof INTENTS)[number]['id']>('role');
  const intent = INTENTS.find((i) => i.id === intentId)!;
  const { copied, copy } = useCopy();
  const linkedin = socials.find((s) => s.platform === 'LinkedIn')?.url;

  const mailto = `mailto:${contact.email}?subject=${encodeURIComponent(intent.subject)}&body=${encodeURIComponent(intent.body)}`;

  return (
    <Section id="contact" className="relative pb-10 pt-24">
      <Reveal>
        <div className="relative overflow-hidden border border-white/10 bg-secondary">
          <div className="absolute right-0 top-0 h-full w-2 bg-accent" aria-hidden="true" />
          <div className="grid gap-10 px-7 py-10 sm:px-12 sm:py-14 md:grid-cols-[1fr_1.05fr] md:px-14 md:py-16">
            <div>
              <p className="mb-4 text-sm font-medium text-accent">{contact.subtitle}</p>
              <h2 className="font-display text-4xl font-semibold tracking-[-.05em] text-white sm:text-5xl">
                Let's build better Android experiences.
              </h2>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">
                Pick a reason. You get a short draft to send or copy.
              </p>
              <ul className="mt-8 space-y-3 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => copy(contact.email, 'email')}
                    className="group inline-flex items-center gap-3 rounded-sm text-white hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                  >
                    {copied === 'email' ? <Check size={16} className="text-accent" aria-hidden="true" /> : <Copy size={16} className="text-muted group-hover:text-accent" aria-hidden="true" />}
                    <span className="font-medium">{contact.email}</span>
                    <span className="text-muted">{copied === 'email' ? 'copied' : 'click to copy'}</span>
                  </button>
                </li>
                {linkedin && (
                  <li>
                    <a href={linkedin} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-3 rounded-sm text-white hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
                      <Linkedin size={16} className="text-muted group-hover:text-accent" aria-hidden="true" />
                      <span className="font-medium">Message on LinkedIn</span>
                    </a>
                  </li>
                )}
                <li>
                  <a href={hero.resumeUrl} className="group inline-flex items-center gap-3 rounded-sm text-white hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
                    <FileText size={16} className="text-muted group-hover:text-accent" aria-hidden="true" />
                    <span className="font-medium">Download resume (PDF)</span>
                  </a>
                </li>
              </ul>
            </div>

            <div className="border border-white/10 bg-primary/70 p-5 sm:p-6">
              <fieldset>
                <legend className="text-sm font-semibold text-white">What is this about?</legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {INTENTS.map((item) => (
                    <label
                      key={item.id}
                      className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent ${intentId === item.id ? 'border-accent bg-accent text-primary' : 'border-white/15 text-muted hover:border-white/40 hover:text-white'}`}
                    >
                      <input
                        type="radio"
                        name="contact-intent"
                        value={item.id}
                        checked={intentId === item.id}
                        onChange={() => setIntentId(item.id)}
                        className="sr-only"
                      />
                      {item.label}
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="mt-5 border border-white/10 bg-secondary/80 text-sm" aria-label="Email draft preview">
                <p className="border-b border-white/10 px-4 py-2.5 text-muted">
                  <span className="text-white/60">Subject:</span> <span className="text-white">{intent.subject}</span>
                </p>
                <p className="whitespace-pre-line px-4 py-3 leading-relaxed text-muted">{intent.body}</p>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                <a
                  href={mailto}
                  className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-accent px-6 font-semibold text-primary transition-all hover:bg-white hover:shadow-[0_0_30px_rgba(196,243,107,0.2)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                >
                  <Mail size={17} aria-hidden="true" />
                  Open this draft
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => copy(`To: ${contact.email}\nSubject: ${intent.subject}\n\n${intent.body}`, 'draft')}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/20 px-5 text-sm font-semibold text-white transition-colors hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                >
                  {copied === 'draft' ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                  {copied === 'draft' ? 'Draft copied' : 'Copy draft'}
                </button>
              </div>
              <p className="mt-3 text-xs text-muted">No mail app? Copy the draft and paste it into Gmail or Outlook on the web.</p>
              <p className="sr-only" role="status" aria-live="polite">
                {copied === 'email' ? 'Email address copied.' : copied === 'draft' ? 'Email draft copied.' : ''}
              </p>
            </div>
          </div>
        </div>
      </Reveal>

      <footer className="mt-8 flex flex-col gap-2 pb-24 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>{contact.footerText}</p>
        <a href="#top" className="w-fit rounded-sm transition-colors hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent">Back to top</a>
      </footer>
    </Section>
  );
};

export default Contact;
