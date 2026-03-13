import React, { useState } from 'react';
import { Send, CheckCircle, Phone, Mail, MapPin } from 'lucide-react';
import { BUSINESS_INFO, SERVICES } from '../constants';

type FormState = 'idle' | 'sending' | 'success' | 'error';

const ContactForm: React.FC = () => {
  const [form, setForm] = useState({ name: '', phone: '', service: '', message: '' });
  const [errors, setErrors] = useState<Partial<typeof form>>({});
  const [status, setStatus] = useState<FormState>('idle');

  const validate = () => {
    const e: Partial<typeof form> = {};
    if (!form.name.trim()) e.name = 'Nimi on pakollinen';
    if (!form.phone.trim()) e.phone = 'Puhelinnumero on pakollinen';
    if (!form.message.trim()) e.message = 'Viesti on pakollinen';
    return e;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    if (errors[e.target.name as keyof typeof errors]) {
      setErrors(prev => ({ ...prev, [e.target.name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    setStatus('sending');

    // Uses mailto: as a simple no-backend approach.
    // Replace with Formspree endpoint (https://formspree.io) for production.
    const subject = encodeURIComponent(`Varausviesti: ${form.service || 'Yleinen tiedustelu'} — ${form.name}`);
    const body = encodeURIComponent(
      `Nimi: ${form.name}\nPuhelin: ${form.phone}\nPalvelu: ${form.service || 'Ei valittu'}\n\nViesti:\n${form.message}`
    );
    window.location.href = `mailto:${BUSINESS_INFO.email}?subject=${subject}&body=${body}`;

    // Show success after a short delay
    setTimeout(() => {
      setStatus('success');
      setForm({ name: '', phone: '', service: '', message: '' });
    }, 800);
  };

  return (
    <section id="yhteydenotto" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-bold tracking-wider text-sm uppercase">Ota yhteyttä</span>
          <h2 className="font-serif text-4xl md:text-5xl text-dark mt-3 mb-4">Lähetä meille viesti</h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-6" />
          <p className="text-gray-600 max-w-xl mx-auto">
            Haluatko kysyä palveluistamme tai varata ajan? Täytä lomake ja palaamme sinulle mahdollisimman pian.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">

          {/* Contact info sidebar */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-dark text-white rounded-3xl p-8 space-y-6">
              <h3 className="font-serif text-2xl">Yhteystiedot</h3>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MapPin size={18} className="text-primary" />
                </div>
                <div>
                  <p className="font-bold text-sm uppercase tracking-wide text-gray-400 mb-1">Osoite</p>
                  <p className="text-white">{BUSINESS_INFO.address}</p>
                  <p className="text-white">{BUSINESS_INFO.postalCode} {BUSINESS_INFO.city}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone size={18} className="text-primary" />
                </div>
                <div>
                  <p className="font-bold text-sm uppercase tracking-wide text-gray-400 mb-1">Puhelin</p>
                  <a href={`tel:${BUSINESS_INFO.phone.replace(/\s/g, '')}`} className="text-white hover:text-primary transition-colors">
                    {BUSINESS_INFO.phone}
                  </a>
                </div>
              </div>

              {BUSINESS_INFO.email && (
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail size={18} className="text-primary" />
                  </div>
                  <div>
                    <p className="font-bold text-sm uppercase tracking-wide text-gray-400 mb-1">Sähköposti</p>
                    <a href={`mailto:${BUSINESS_INFO.email}`} className="text-white hover:text-primary transition-colors break-all">
                      {BUSINESS_INFO.email}
                    </a>
                  </div>
                </div>
              )}

              <div className="border-t border-white/10 pt-6">
                <p className="font-bold text-sm uppercase tracking-wide text-gray-400 mb-3">Aukioloajat</p>
                <div className="space-y-1 text-sm text-gray-300">
                  <div className="flex justify-between"><span>Ma – Pe</span><span className="text-white font-medium">10:00 – 18:00</span></div>
                  <div className="flex justify-between"><span>La</span><span className="text-white font-medium">10:00 – 15:00</span></div>
                  <div className="flex justify-between"><span>Su</span><span className="text-gray-500">Suljettu</span></div>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            {status === 'success' ? (
              <div className="h-full flex flex-col items-center justify-center gap-4 text-center py-16 bg-light rounded-3xl">
                <CheckCircle size={56} className="text-primary" />
                <h3 className="font-serif text-2xl text-dark">Viesti lähetetty!</h3>
                <p className="text-gray-600 max-w-sm">Kiitos yhteydenotostasi. Palaamme sinulle mahdollisimman pian.</p>
                <button
                  onClick={() => setStatus('idle')}
                  className="mt-4 px-6 py-2 border border-primary text-primary rounded-full font-bold hover:bg-primary hover:text-white transition-colors"
                >
                  Lähetä uusi viesti
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {/* Name + Phone row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-dark mb-2" htmlFor="name">Nimi *</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Etunimi Sukunimi"
                      className={`w-full px-4 py-3 rounded-xl border ${errors.name ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-gray-50'} focus:outline-none focus:border-primary focus:bg-white transition-colors text-dark`}
                    />
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-dark mb-2" htmlFor="phone">Puhelinnumero *</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="040 123 4567"
                      className={`w-full px-4 py-3 rounded-xl border ${errors.phone ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-gray-50'} focus:outline-none focus:border-primary focus:bg-white transition-colors text-dark`}
                    />
                    {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                  </div>
                </div>

                {/* Service */}
                <div>
                  <label className="block text-sm font-bold text-dark mb-2" htmlFor="service">Palvelu (valinnainen)</label>
                  <select
                    id="service"
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:border-primary focus:bg-white transition-colors text-dark"
                  >
                    <option value="">-- Valitse palvelu --</option>
                    {SERVICES.map(s => (
                      <option key={s.id} value={s.title}>{s.title}</option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-bold text-dark mb-2" htmlFor="message">Viesti *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Kirjoita viestisi tähän..."
                    className={`w-full px-4 py-3 rounded-xl border ${errors.message ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-gray-50'} focus:outline-none focus:border-primary focus:bg-white transition-colors text-dark resize-none`}
                  />
                  {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="w-full bg-primary hover:bg-dark text-white px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-60"
                >
                  {status === 'sending' ? (
                    <span className="inline-block w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <Send size={20} />
                  )}
                  {status === 'sending' ? 'Lähetetään...' : 'Lähetä viesti'}
                </button>

                <p className="text-center text-gray-400 text-xs">
                  Nopeinta on soittaa: <a href={`tel:${BUSINESS_INFO.phone.replace(/\s/g,'')}`} className="text-primary font-bold hover:underline">{BUSINESS_INFO.phone}</a>
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
