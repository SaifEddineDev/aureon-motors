import React, { useState } from 'react';
import { DEALERSHIP_CONFIG, getStoredInquiries, saveInquiries } from '../data/vehicles';
import { ContactInquiry } from '../types/vehicle';
import { CustomSelect } from '../components/ui/CustomSelect';
import { Phone, Mail, MessageSquare, MapPin, Send, CheckCircle2, ShieldCheck } from 'lucide-react';

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    subject: 'Acquisition Consultation',
    message: '',
    vehicleInterest: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.email.trim() || !formData.message.trim()) {
      setErrorMsg('Please complete all required fields.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const newInquiry: ContactInquiry = {
        id: `inq-${Date.now()}`,
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        subject: formData.subject,
        message: formData.message,
        vehicleInterest: formData.vehicleInterest,
        createdAt: new Date().toISOString(),
        status: 'New'
      };

      const existing = getStoredInquiries();
      saveInquiries([newInquiry, ...existing]);

      setLoading(false);
      setSubmitted(true);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-[#090909] text-[#F5F3EF] pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="max-w-2xl mb-16">
          <div className="text-xs uppercase tracking-[0.3em] text-[#B49A75] font-mono mb-2">
            Private Client Desk · Inquiries
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif text-[#F5F3EF]">
            Contact Our Concierge
          </h1>
          <p className="text-sm text-[#929292] font-light leading-relaxed mt-4">
            Direct access to senior automotive specialists in Tunis (Les Berges du Lac) and Sousse for confidential acquisitions, bespoke builds, or discrete private consignment.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Direct Channels Column */}
          <div className="lg:col-span-5 space-y-8">
            <div className="p-8 bg-[#111111]/90 border border-white/[0.08] rounded-sm space-y-6">
              <div className="text-xs font-mono uppercase tracking-wider text-[#B49A75]">
                Direct Lines
              </div>

              <div className="space-y-4">
                <a
                  href={`tel:${DEALERSHIP_CONFIG.phone}`}
                  className="flex items-center gap-4 text-xs group hover:text-[#B49A75] transition-colors"
                >
                  <div className="p-3 bg-[#090909] border border-white/[0.1] rounded-sm text-[#B49A75]">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono uppercase text-[#707070] block">Tunis Flagship Atelier</span>
                    <span className="font-mono text-[#F5F3EF] group-hover:text-[#B49A75]">{DEALERSHIP_CONFIG.phone}</span>
                  </div>
                </a>

                <a
                  href={`mailto:${DEALERSHIP_CONFIG.email}`}
                  className="flex items-center gap-4 text-xs group hover:text-[#B49A75] transition-colors"
                >
                  <div className="p-3 bg-[#090909] border border-white/[0.1] rounded-sm text-[#B49A75]">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono uppercase text-[#707070] block">Encrypted Desk</span>
                    <span className="font-mono text-[#F5F3EF] group-hover:text-[#B49A75]">{DEALERSHIP_CONFIG.email}</span>
                  </div>
                </a>

                <a
                  href={`https://wa.me/${DEALERSHIP_CONFIG.whatsapp.replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 text-xs group hover:text-[#B49A75] transition-colors"
                >
                  <div className="p-3 bg-[#090909] border border-white/[0.1] rounded-sm text-[#B49A75]">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono uppercase text-[#707070] block">WhatsApp Concierge</span>
                    <span className="font-mono text-[#F5F3EF] group-hover:text-[#B49A75]">{DEALERSHIP_CONFIG.whatsapp} (24/7)</span>
                  </div>
                </a>
              </div>

              <div className="pt-4 border-t border-white/[0.06] text-xs text-[#929292] leading-relaxed">
                Private viewings outside regular hours available upon request with verified identity.
              </div>
            </div>

            {/* Showroom Addresses */}
            <div className="space-y-4">
              {DEALERSHIP_CONFIG.showrooms.map((room, idx) => (
                <div key={idx} className="p-6 bg-[#111111]/50 border border-white/[0.08] rounded-sm text-xs space-y-1">
                  <div className="font-mono text-[#B49A75] uppercase text-[11px]">{room.city} Flagship</div>
                  <div className="text-[#F5F3EF] font-medium">{room.address}</div>
                  <div className="text-[#707070] text-[11px] pt-1">{room.hours}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Functional Inquiry Form */}
          <div className="lg:col-span-7 bg-[#111111]/80 border border-white/[0.08] p-8 rounded-sm">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#B49A75]/10 border border-[#B49A75] flex items-center justify-center text-[#B49A75] mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-serif text-[#F5F3EF]">
                  Inquiry Dispatched
                </h3>
                <p className="text-xs text-[#929292] max-w-md mx-auto leading-relaxed">
                  Thank you, <span className="text-[#F5F3EF]">{formData.fullName}</span>. Your correspondence regarding <span className="text-[#B49A75]">{formData.subject}</span> has been routed to our Managing Director’s desk. We aim to respond within 4 business hours.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      fullName: '',
                      email: '',
                      phone: '',
                      subject: 'Acquisition Consultation',
                      message: '',
                      vehicleInterest: ''
                    });
                  }}
                  className="mt-4 px-6 py-2.5 text-xs font-mono uppercase tracking-wider bg-[#B49A75] text-[#090909] font-bold hover:bg-[#c5ad8b] transition-colors cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#B49A75]">
                  Encrypted Client Form
                </div>
                <h2 className="text-2xl font-serif text-[#F5F3EF]">
                  Send a Confidential Message
                </h2>

                {errorMsg && (
                  <div className="p-3 bg-red-950/40 border border-red-500/40 text-red-300 text-xs rounded-sm">
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-wider text-[#929292] mb-1">
                      Full Legal Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Youssef Ben Salah"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full bg-[#090909] border border-white/[0.1] px-4 py-2.5 text-xs text-[#F5F3EF] focus:border-[#B49A75] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-wider text-[#929292] mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="client@company.tn"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[#090909] border border-white/[0.1] px-4 py-2.5 text-xs text-[#F5F3EF] focus:border-[#B49A75] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-wider text-[#929292] mb-1">
                      Direct Mobile (+216)
                    </label>
                    <input
                      type="tel"
                      placeholder="+216 29 123 456"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-[#090909] border border-white/[0.1] px-4 py-2.5 text-xs text-[#F5F3EF] focus:border-[#B49A75] focus:outline-none"
                    />
                  </div>

                  <div>
                    <CustomSelect
                      label="Inquiry Nature"
                      value={formData.subject}
                      onChange={(val) => setFormData({ ...formData, subject: val })}
                      options={[
                        { value: 'Acquisition Consultation', label: 'Acquisition Consultation' },
                        { value: 'Vehicle Consignment / Sale', label: 'Vehicle Consignment / Sale' },
                        { value: 'Bespoke Commissioning', label: 'Bespoke Commissioning / PTS' },
                        { value: 'Track Session Booking', label: 'Track Session Booking' },
                        { value: 'Tunisian Customs & Import Transit', label: 'Tunisian Customs & Import Transit' }
                      ]}
                      className="w-full"
                    />
                  </div>
                </div>


                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-[#929292] mb-1">
                    Chassis or Model of Interest (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Porsche 911 Carrera GTS / Audi R8 V10"
                    value={formData.vehicleInterest}
                    onChange={(e) => setFormData({ ...formData, vehicleInterest: e.target.value })}
                    className="w-full bg-[#090909] border border-white/[0.1] px-4 py-2.5 text-xs text-[#F5F3EF] focus:border-[#B49A75] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-[#929292] mb-1">
                    Confidential Message *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Describe your requirements, delivery destination, or appointment request..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-[#090909] border border-white/[0.1] px-4 py-2.5 text-xs text-[#F5F3EF] focus:border-[#B49A75] focus:outline-none resize-none"
                  />
                </div>

                <div className="pt-4 flex flex-col sm:flex-row items-center sm:justify-between gap-3 sm:gap-4">
                  <span className="text-[11px] text-[#707070] flex items-center gap-1.5 whitespace-nowrap order-2 sm:order-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#B49A75] shrink-0" />
                    <span>Client confidentiality under NDA</span>
                  </span>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full sm:w-auto px-8 py-3.5 bg-[#B49A75] hover:bg-[#c5ad8b] text-[#090909] font-bold text-xs uppercase tracking-[0.15em] sm:tracking-[0.2em] transition-all cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50 order-1 sm:order-2 rounded-xs shadow-md whitespace-nowrap"
                  >
                    {loading ? (
                      'Dispatched...'
                    ) : (
                      <>
                        <span className="whitespace-nowrap">Submit Inquiry</span>
                        <Send className="w-3.5 h-3.5 shrink-0" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
