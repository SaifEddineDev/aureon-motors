import React, { useState } from 'react';
import { Vehicle, TestDriveBooking } from '../../types/vehicle';
import { addTestDrive, getStoredTestDrives, saveTestDrives } from '../../data/vehicles';
import { CustomSelect } from '../ui/CustomSelect';
import { Calendar, Clock, CheckCircle2, Shield, Send, ArrowRight } from 'lucide-react';

interface VehicleContactFormProps {
  vehicle: Vehicle;
}

export const VehicleContactForm: React.FC<VehicleContactFormProps> = ({ vehicle }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    date: '',
    time: '14:00',
    location: vehicle.location,
    notes: '',
    licenseNumber: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.fullName.trim()) {
      setErrorMsg('Please provide your full legal name.');
      return;
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      setErrorMsg('Please provide a valid concierge email address.');
      return;
    }
    if (!formData.phone.trim()) {
      setErrorMsg('Please provide a contact phone number.');
      return;
    }
    if (!formData.date) {
      setErrorMsg('Please select your preferred test drive appointment date.');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const newBooking: TestDriveBooking = {
        id: `td-${Date.now()}`,
        vehicleId: vehicle.id,
        vehicleName: `${vehicle.brand} ${vehicle.model}`,
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        date: formData.date,
        time: formData.time,
        location: formData.location,
        driverLicenseNumber: formData.licenseNumber,
        notes: formData.notes,
        createdAt: new Date().toISOString(),
        status: 'Pending'
      };

      const existing = getStoredTestDrives();
      saveTestDrives([newBooking, ...existing]);

      setIsSubmitting(false);
      setSubmitted(true);
    }, 600);
  };

  return (
    <section id="test-drive-section" className="py-24 bg-[#090909] border-t border-white/[0.06] relative">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Commercial dossier & Provenance */}
          <div className="lg:col-span-5 space-y-6">
            <div className="text-xs uppercase tracking-[0.25em] text-[#B49A75] font-mono">
              Acquisition & Concierge · Dossier
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#F5F3EF]">
              Reserve Your Private Session
            </h2>
            <p className="text-sm text-[#929292] font-light leading-relaxed">
              Experience the dynamics of the {vehicle.brand} {vehicle.model} on a tailored closed circuit or private road itinerary with an Aureon test pilot.
            </p>

            {/* Vehicle Commercial Summary Card */}
            <div className="p-6 bg-[#111111] border border-white/[0.08] rounded-sm space-y-4">
              <div className="flex items-baseline justify-between border-b border-white/[0.06] pb-4">
                <span className="text-xs font-mono uppercase tracking-wider text-[#929292]">
                  Acquisition Offer
                </span>
                <span className="text-2xl sm:text-3xl font-serif text-[#F5F3EF] tabular-nums">
                  {vehicle.price.toLocaleString()} TND
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-[11px] font-mono uppercase text-[#707070] block">Condition</span>
                  <span className="text-[#F5F3EF] font-medium">{vehicle.condition}</span>
                </div>
                <div>
                  <span className="text-[11px] font-mono uppercase text-[#707070] block">Odometer</span>
                  <span className="text-[#F5F3EF] font-medium tabular-nums">{vehicle.mileage.toLocaleString()} km</span>
                </div>
                <div>
                  <span className="text-[11px] font-mono uppercase text-[#707070] block">Status</span>
                  <span className="text-[#B49A75] font-medium">{vehicle.availability}</span>
                </div>
                <div>
                  <span className="text-[11px] font-mono uppercase text-[#707070] block">Chassis Ref</span>
                  <span className="text-[#F5F3EF] font-mono">{vehicle.referenceNumber}</span>
                </div>
              </div>

              <div className="pt-2 border-t border-white/[0.06] flex items-center gap-2 text-xs text-[#929292]">
                <Shield className="w-4 h-4 text-[#B49A75] shrink-0" />
                <span>Certificate of Provenance & Official Manufacturer Warranty included.</span>
              </div>
            </div>
          </div>

          {/* Right Column: Functional Form */}
          <div className="lg:col-span-7 bg-[#111111]/80 border border-white/[0.08] p-8 rounded-sm">
            {submitted ? (
              <div className="py-12 flex flex-col items-center text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-[#B49A75]/10 border border-[#B49A75] flex items-center justify-center text-[#B49A75]">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-serif text-[#F5F3EF]">
                  Appointment Request Lodged
                </h3>
                <p className="text-xs text-[#929292] max-w-md font-light leading-relaxed">
                  Thank you, <span className="text-[#F5F3EF]">{formData.fullName}</span>. An Aureon Client Advisor has received your booking for the <span className="text-[#F5F3EF]">{vehicle.model}</span> on <span className="text-[#B49A75]">{formData.date} at {formData.time}</span>. You will receive an encrypted confirmation shortly.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      fullName: '',
                      email: '',
                      phone: '',
                      date: '',
                      time: '14:00',
                      location: vehicle.location,
                      notes: '',
                      licenseNumber: ''
                    });
                  }}
                  className="mt-4 px-6 py-2.5 text-xs font-mono uppercase tracking-wider text-[#090909] bg-[#B49A75] hover:bg-[#c5ad8b] transition-colors cursor-pointer"
                >
                  Book Another Session
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#B49A75] mb-2">
                  Test Drive Concierge Request
                </div>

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
                      placeholder="e.g. Karim Ben Ali"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full bg-[#090909] border border-white/[0.1] px-4 py-2.5 text-xs text-[#F5F3EF] focus:border-[#B49A75] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-wider text-[#929292] mb-1">
                      Concierge Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="client@domain.tn"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[#090909] border border-white/[0.1] px-4 py-2.5 text-xs text-[#F5F3EF] focus:border-[#B49A75] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-wider text-[#929292] mb-1">
                      Direct Mobile / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+216 29 123 456"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-[#090909] border border-white/[0.1] px-4 py-2.5 text-xs text-[#F5F3EF] focus:border-[#B49A75] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-wider text-[#929292] mb-1">
                      Driver License / Passport ID
                    </label>
                    <input
                      type="text"
                      placeholder="For insurance underwriting"
                      value={formData.licenseNumber}
                      onChange={(e) => setFormData({ ...formData, licenseNumber: e.target.value })}
                      className="w-full bg-[#090909] border border-white/[0.1] px-4 py-2.5 text-xs text-[#F5F3EF] focus:border-[#B49A75] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-wider text-[#929292] mb-1">
                      Preferred Date *
                    </label>
                    <input
                      type="date"
                      required
                      min={new Date().toISOString().split('T')[0]}
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="w-full bg-[#090909] border border-white/[0.1] px-4 py-2.5 text-xs text-[#F5F3EF] focus:border-[#B49A75] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <CustomSelect
                      label="Preferred Time *"
                      value={formData.time}
                      onChange={(val) => setFormData({ ...formData, time: val })}
                      options={[
                        { value: '10:00', label: '10:00 Morning Track Session' },
                        { value: '12:00', label: '12:00 Noon Session' },
                        { value: '14:00', label: '14:00 Afternoon Itinerary' },
                        { value: '16:30', label: '16:30 Golden Hour Sunset Drive' }
                      ]}
                      className="w-full"
                    />
                  </div>
                </div>


                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-[#929292] mb-1">
                    Atelier Location
                  </label>
                  <input
                    type="text"
                    disabled
                    value={formData.location}
                    className="w-full bg-[#090909]/60 border border-white/[0.08] px-4 py-2.5 text-xs text-[#929292] cursor-not-allowed"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-[#929292] mb-1">
                    Special Inquiries / Commissioning Requests
                  </label>
                  <textarea
                    rows={3}
                    placeholder="e.g. Paint to sample options, enclosed delivery to Hammamet or Gammarth, or private viewing session..."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full min-h-[96px] bg-[#090909] border border-white/[0.1] p-3 text-xs text-[#F5F3EF] leading-relaxed focus:border-[#B49A75] focus:outline-none transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 px-4 bg-[#B49A75] hover:bg-[#c5ad8b] text-[#090909] font-bold text-xs uppercase tracking-[0.12em] sm:tracking-[0.2em] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 rounded-xs shadow-md"
                >
                  {isSubmitting ? (
                    'Transmitting Encryption...'
                  ) : (
                    <>
                      <span className="sm:hidden">Request Private Booking</span>
                      <span className="hidden sm:inline">Transmit Private Booking Request</span>
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
