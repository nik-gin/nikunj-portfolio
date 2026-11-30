import React, { useState } from 'react';
import { ContentBox } from './ContentBox';
import { Button } from './Button';
import { Mail, Check, Copy, Send } from 'lucide-react';

export const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const contactEmail = 'nikunjchapte@gmail.com';

  const handleCopy = () => {
    navigator.clipboard.writeText(contactEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoUrl = `mailto:${contactEmail}?subject=Portfolio Contact from ${encodeURIComponent(name)}&body=${encodeURIComponent(`From: ${name} (${email})\n\nMessage:\n${message}`)}`;
    window.location.href = mailtoUrl;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-8 max-w-4xl mx-auto">
      <div className="flex flex-col items-center text-center mb-12">
        <ContentBox
          title="SUMMON"
          eyebrow="TRANSMIT SIGNALS"
          description="Have a venture, project, or collaboration in mind? Direct transmissions are always welcome."
          variant="yellow"
          align="center"
          icon={<Mail className="w-4 h-4 text-accentThree" />}
        />

        {/* Copy Email Pill */}
        <div className="mt-6 inline-flex items-center gap-3 px-4 py-2 rounded-full border border-neutral-700 bg-neutral-900/60 font-mono text-xs">
          <span className="text-accentThree">{contactEmail}</span>
          <button
            onClick={handleCopy}
            className="flex items-center gap-1 text-muted hover:text-white transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-accent" />
                <span className="text-accent">COPIED</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>COPY</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Tailor'd Summon Form Box */}
      <div className="rounded-3xl border border-neutral-800 bg-neutral-900/50 p-6 sm:p-10 shadow-2xl backdrop-blur-sm relative overflow-hidden">
        {submitted ? (
          <div className="text-center py-12 flex flex-col items-center gap-4">
            <div className="w-14 h-14 rounded-full border border-accent flex items-center justify-center text-accent">
              <Check className="w-8 h-8" />
            </div>
            <h3 className="font-serif text-3xl text-primary">Transmission Prepared!</h3>
            <p className="font-mono text-xs text-crt max-w-md">
              Your default email client has been summoned to dispatch your message to{' '}
              <span className="text-accentThree">{contactEmail}</span>.
            </p>
            <Button onClick={() => setSubmitted(false)} variant="green">
              SEND ANOTHER MESSAGE
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="font-mono text-xs uppercase tracking-wider text-muted">
                  YOUR IDENTITY / NAME *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Alex Mercer"
                  className="bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 font-mono text-sm text-primary focus:outline-none focus:border-accentThree transition-colors"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="font-mono text-xs uppercase tracking-wider text-muted">
                  CONTACT EMAIL *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. alex@enterprise.com"
                  className="bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 font-mono text-sm text-primary focus:outline-none focus:border-accentThree transition-colors"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="font-mono text-xs uppercase tracking-wider text-muted">
                PROJECT BRIEF / TRANSMISSION MESSAGE *
              </label>
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Describe your vision, questions, or collaboration opportunity..."
                className="bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 font-mono text-sm text-primary focus:outline-none focus:border-accentThree transition-colors resize-none"
              />
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-4 border-t border-neutral-800">
              <span className="font-mono text-[10px] text-muted uppercase">
                ✦ TRANSMITS DIRECTLY TO NIKUNJCHAPTE@GMAIL.COM
              </span>
              <Button variant="yellow" className="whitespace-nowrap px-6">
                DISPATCH SIGNAL
              </Button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
};
