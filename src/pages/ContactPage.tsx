import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Check,
  Mail,
  MessageCircle,
  RotateCcw,
  ShoppingBag,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { GlassSurface } from '../components/ui/GlassSurface';
import { useOrder } from '../context/OrderContext';
import { useRouter } from '../router/RouterContext';
import {
  buildWhatsAppEnquiryMessage,
  buildWhatsAppUrl,
  formatDisplayWhatsAppPhone,
  getConfiguredOrderEmail,
} from '../utils/whatsappOrder';

const ENQUIRY_TOPICS = [
  'Collection Piece Enquiry',
  'Sizing & Stone Care',
  'Custom Bracelet Commission',
  'General Correspondence',
] as const;

const CARE_GUIDANCE = [
  {
    title: 'Stone Care & Sizing',
    body: 'Receive tailored sizing advice for bracelets, neckwear, and other pieces along with natural stone care notes.',
  },
  {
    title: 'Direct Studio Support',
    body: 'Reach our team directly via WhatsApp (+91 73391 12959) or E-mail (deepanmarimuthu061208@gmail.com) for availability and sizing help.',
  },
] as const;

export function ContactPage() {
  const { navigate } = useRouter();
  const { totalItems, openDrawer } = useOrder();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState<(typeof ENQUIRY_TOPICS)[number]>(
    'Collection Piece Enquiry',
  );
  const [message, setMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedEnquiry, setSubmittedEnquiry] = useState<{
    name: string;
    email: string;
    topic: string;
    message: string;
  } | null>(null);

  const studioEmail = getConfiguredOrderEmail();
  const studioPhoneDisplay = formatDisplayWhatsAppPhone();

  const buildEnquiryEmailHref = (details: {
    name: string;
    email: string;
    topic: string;
    message: string;
  }) => {
    const subject = `PRANA Enquiry — ${details.topic}`;
    const body = [
      'Hello PRANA Studio,',
      '',
      `Name: ${details.name}`,
      `Email: ${details.email}`,
      `Topic: ${details.topic}`,
      '',
      'Message:',
      details.message,
    ].join('\n');
    return `mailto:${studioEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const buildFullWhatsAppHref = (details?: {
    name?: string;
    email?: string;
    topic?: string;
    message?: string;
  }) => {
    const parts = [
      details?.name ? `Name: ${details.name}` : '',
      details?.email ? `Email: ${details.email}` : '',
      details?.message || '',
    ].filter(Boolean);
    return buildWhatsAppUrl(
      buildWhatsAppEnquiryMessage(details?.topic ?? topic, parts.join('\n') || undefined),
    );
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setErrorMessage('Please complete your name, email address, and message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    const payload = {
      name: trimmedName,
      email: trimmedEmail,
      topic,
      message: trimmedMessage,
    };

    setErrorMessage(null);
    setSubmittedEnquiry(payload);
    const mailAnchor = document.createElement('a');
    mailAnchor.href = buildEnquiryEmailHref(payload);
    mailAnchor.style.display = 'none';
    document.body.appendChild(mailAnchor);
    mailAnchor.click();
    document.body.removeChild(mailAnchor);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section
      aria-labelledby="prana-contact-heading"
      className="mx-auto max-w-[76rem] px-4 sm:px-8 lg:px-12 pt-10 pb-16 md:pt-20 md:pb-28"
    >
      <div className="max-w-2xl">
        <p className="text-[0.8rem] sm:text-[0.84rem] tracking-[0.14em] text-[#6C5B82]">
          Contact
        </p>
        <h1
          id="prana-contact-heading"
          className="mt-3 sm:mt-4 font-[family-name:var(--font-display)] text-[clamp(2.25rem,4.5vw,3.9rem)] font-light leading-[1.08] text-[#28193A]"
        >
          Connect with PRANA
        </h1>
        <p className="mt-4 sm:mt-5 text-[0.96rem] sm:text-[1rem] leading-[1.72] sm:leading-[1.76] text-[#4A3960]">
          Direct client care, bespoke enquiries, and quiet studio
          correspondence.
        </p>
      </div>

      <div className="mt-8 sm:mt-12 grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-12 lg:items-start">
        {/* Direct Enquiry Form */}
        <div className="lg:col-span-7">
          <GlassSurface elevated className="p-5 sm:p-10">
            <p className="text-[0.8rem] tracking-[0.12em] text-[#6C5B82]">
              Atelier Desk
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-[1.7rem] font-normal text-[#28193A]">
              Send an Enquiry
            </h2>

            {submittedEnquiry ? (
              <div className="mt-6 space-y-5">
                <div
                  role="status"
                  className="flex items-start gap-3 rounded-2xl border border-[#3B2654]/18 bg-[#FAF9FC] p-5 text-[0.94rem] text-[#28193A]"
                >
                  <Check size={18} className="mt-0.5 shrink-0 text-[#3B2654]" />
                  <div>
                    <p className="font-medium">Enquiry Ready to Send</p>
                    <p className="mt-1.5 text-[#4A3960]">
                      Thank you, {submittedEnquiry.name}. Choose E-mail or
                      WhatsApp below if your messaging app did not open
                      automatically.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={buildEnquiryEmailHref(submittedEnquiry)}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#3B2654] px-6 text-[0.86rem] tracking-[0.06em] text-[#FAF8FE] transition-colors hover:bg-[#29183D]"
                  >
                    <Mail size={15} strokeWidth={1.6} />
                    <span>Send via E-mail</span>
                  </a>

                  <a
                    href={buildFullWhatsAppHref(submittedEnquiry)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#3B2654]/18 bg-white px-6 text-[0.86rem] tracking-[0.06em] text-[#28193A] transition-colors hover:bg-[#FAF9FC]"
                  >
                    <MessageCircle size={15} strokeWidth={1.6} />
                    <span>Send via WhatsApp</span>
                  </a>

                  <Button
                    variant="quiet"
                    onClick={() => setSubmittedEnquiry(null)}
                  >
                    <RotateCcw size={15} strokeWidth={1.6} />
                    <span>Write Another Message</span>
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[0.84rem] font-medium text-[#28193A]"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(event) => {
                        setName(event.target.value);
                        setErrorMessage(null);
                      }}
                      placeholder="Your name"
                      className="mt-2 w-full rounded-2xl border border-[#3B2654]/15 bg-white px-4 py-3 text-[1rem] sm:text-[0.92rem] text-[#28193A] placeholder:text-[#6C5B82]/60 focus:border-[#3B2654] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[0.84rem] font-medium text-[#28193A]"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(event) => {
                        setEmail(event.target.value);
                        setErrorMessage(null);
                      }}
                      placeholder="you@example.com"
                      className="mt-2 w-full rounded-2xl border border-[#3B2654]/15 bg-white px-4 py-3 text-[1rem] sm:text-[0.92rem] text-[#28193A] placeholder:text-[#6C5B82]/60 focus:border-[#3B2654] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <span className="block text-[0.84rem] font-medium text-[#28193A]">
                    Enquiry Topic
                  </span>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {ENQUIRY_TOPICS.map((option) => {
                      const active = topic === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setTopic(option)}
                          className={`min-h-[44px] rounded-full border px-4 text-[0.82rem] cursor-pointer transition-all duration-200 ${
                            active
                              ? 'border-[#3B2654] bg-[#3B2654] text-white'
                              : 'border-[#3B2654]/14 bg-white text-[#4A3960] hover:border-[#3B2654]/35'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[0.84rem] font-medium text-[#28193A]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(event) => {
                      setMessage(event.target.value);
                      setErrorMessage(null);
                    }}
                    placeholder="Tell us about the piece, sizing, or intention you have in mind..."
                    className="mt-2 w-full rounded-2xl border border-[#3B2654]/15 bg-white px-4 py-3 text-[1rem] sm:text-[0.92rem] text-[#28193A] placeholder:text-[#6C5B82]/60 focus:border-[#3B2654] focus:outline-none resize-none"
                  />
                </div>

                {errorMessage && (
                  <p role="alert" className="text-[0.84rem] text-[#7D2E46]">
                    {errorMessage}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-3">
                  <Button type="submit" variant="primary" className="w-full sm:w-auto">
                    <Mail size={15} strokeWidth={1.6} />
                    <span>Send via E-mail</span>
                  </Button>
                  <a
                    href={buildFullWhatsAppHref({
                      name: name.trim(),
                      email: email.trim(),
                      topic,
                      message: message.trim(),
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[#3B2654]/18 bg-white px-6 text-[0.86rem] tracking-[0.06em] text-[#28193A] transition-colors hover:bg-[#FAF9FC]"
                  >
                    <MessageCircle size={15} strokeWidth={1.6} />
                    <span>Send via WhatsApp</span>
                  </a>
                </div>
              </form>
            )}
          </GlassSurface>
        </div>

        {/* Client Care & Navigation Column */}
        <div className="lg:col-span-5 space-y-5">
          <GlassSurface elevated className="p-6">
            <p className="text-[0.8rem] tracking-[0.12em] text-[#6C5B82]">
              WhatsApp Ordering &amp; Support · {studioPhoneDisplay}
            </p>
            <h3 className="mt-2 font-[family-name:var(--font-display)] text-[1.5rem] font-normal text-[#28193A]">
              Order Directly on WhatsApp
            </h3>
            <p className="mt-2 text-[0.9rem] leading-[1.68] text-[#4A3960]">
              Place orders from your Order Bag or message{' '}
              <span className="font-medium text-[#28193A]">
                {studioPhoneDisplay}
              </span>{' '}
              directly to confirm natural stone availability and custom sizing.
            </p>
            <div className="mt-5 grid grid-cols-1 sm:flex sm:flex-wrap gap-3">
              <a
                href={buildFullWhatsAppHref({
                  name: name.trim(),
                  email: email.trim(),
                  topic,
                  message: message.trim(),
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#3B2654] px-6 text-[0.86rem] tracking-[0.06em] text-[#FAF8FE] transition-colors hover:bg-[#29183D]"
              >
                <MessageCircle size={15} strokeWidth={1.6} />
                <span>Message on WhatsApp</span>
              </a>
              <Button variant="glass" onClick={openDrawer} className="w-full sm:w-auto">
                <ShoppingBag size={15} strokeWidth={1.6} />
                <span className="tabular-nums">
                  {totalItems > 0 ? `Order Bag (${totalItems})` : 'Open Order Bag'}
                </span>
              </Button>
            </div>
          </GlassSurface>

          {CARE_GUIDANCE.map((item) => (
            <GlassSurface key={item.title} className="p-6">
              <h3 className="font-[family-name:var(--font-display)] text-[1.45rem] font-normal text-[#28193A]">
                {item.title}
              </h3>
              <p className="mt-2 text-[0.9rem] leading-[1.68] text-[#4A3960]">
                {item.body}
              </p>
            </GlassSurface>
          ))}

          <GlassSurface className="p-6">
            <p className="text-[0.8rem] tracking-[0.12em] text-[#6C5B82]">
              Quick Links
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Button
                variant="primary"
                onClick={() => navigate('/shop', { scrollTargetId: null })}
              >
                <span>View Collection</span>
                <ArrowRight size={15} strokeWidth={1.6} />
              </Button>
              <Button
                variant="glass"
                onClick={() => navigate('/customize', { scrollTargetId: null })}
              >
                <span>Open Studio</span>
                <ArrowRight size={15} strokeWidth={1.6} />
              </Button>
            </div>
          </GlassSurface>
        </div>
      </div>
    </section>
  );
}
