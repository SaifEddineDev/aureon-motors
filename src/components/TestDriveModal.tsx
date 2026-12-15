import React, { useState, useEffect } from 'react';
import { useRouter } from '../context/RouterContext';
import { getStoredVehicles, getStoredTestDrives, saveTestDrives } from '../data/vehicles';
import { TestDriveBooking } from '../types/vehicle';
import { CleanVehicleTitle } from './three/Showroom3DCanvas';
import { CustomSelect } from './ui/CustomSelect';
import { X, CheckCircle2, ShieldCheck, Calendar, Clock, MapPin } from 'lucide-react';

export const TestDriveModal: React.FC = () => {
  const { testDriveModalOpen, closeTestDriveModal, selectedVehicleIdForTestDrive } = useRouter();
  const vehicles = getStoredVehicles();

  const [selectedVehicleId, setSelectedVehicleId] = useState(
    selectedVehicleIdForTestDrive || (vehicles[0]?.id || '')
  );

  useEffect(() => {
    if (selectedVehicleIdForTestDrive) {
      setSelectedVehicleId(selectedVehicleIdForTestDrive);
    }
  }, [selectedVehicleIdForTestDrive]);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    date: '',
    time: '14:00',
    location: 'Showroom Les Berges du Lac, Tunis',
    notes: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (!testDriveModalOpen) return null;

  const selectedVehicle = vehicles.find((v) => v.id === selectedVehicleId) || vehicles[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.email.trim() || !formData.phone.trim() || !formData.date) {
      setErrorMsg('Please complete all required fields.');
      return;
    }

    setSubmitting(true);
    setTimeout(() => {
      const newBooking: TestDriveBooking = {
        id: `td-${Date.now()}`,
        vehicleId: selectedVehicle?.id || 'general',
        vehicleName: selectedVehicle ? `${selectedVehicle.brand} ${selectedVehicle.model}` : 'Bespoke Fleet',
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        date: formData.date,
        time: formData.time,
        location: formData.location,
        notes: formData.notes,
        createdAt: new Date().toISOString(),
        status: 'Pending'
      };

      const existing = getStoredTestDrives();
      saveTestDrives([newBooking, ...existing]);

      setSubmitting(false);
      setSubmitted(true);
    }, 500);
  };

  const handleClose = () => {
    setSubmitted(false);
    setErrorMsg('');
    closeTestDriveModal();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
      <div className="relative w-full max-w-2xl bg-[#111111] border border-white/[0.12] shadow-2xl rounded-sm p-6 sm:p-8 max-h-[90vh] overflow-y-auto">
        <button
          onClick={handleClose}
          className="absolute top-5 right-5 text-[#929292] hover:text-[#F5F3EF] transition-colors p-1 cursor-pointer"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#B49A75]/10 border border-[#B49A75] flex items-center justify-center text-[#B49A75] mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-serif text-[#F5F3EF]">
              Private Test Drive Reserved
            </h3>
            <p className="text-xs text-[#929292] max-w-md mx-auto leading-relaxed">
              Your appointment for the <span className="text-[#F5F3EF]">{selectedVehicle && <CleanVehicleTitle brand={selectedVehicle.brand} model={selectedVehicle.model} />}</span> on <span className="text-[#B49A75]">{formData.date} at {formData.time}</span> has been confirmed. Our Tunis concierge will finalize circuit clearance.
            </p>
            <button
              onClick={handleClose}
              className="mt-4 px-6 py-2.5 text-xs font-mono uppercase tracking-wider bg-[#B49A75] text-[#090909] font-bold hover:bg-[#c5ad8b] transition-colors cursor-pointer"
            >
              Close Confirmation
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="text-xs font-mono uppercase tracking-[0.25em] text-[#B49A75]">
              Atelier Appointment
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif text-[#F5F3EF]">
              Book a Test Drive
            </h2>

            {errorMsg && (
              <div className="p-3 bg-red-950/40 border border-red-500/40 text-red-300 text-xs rounded-sm">
                {errorMsg}
              </div>
            )}

            {/* Vehicle Selector */}
            <div>
              <CustomSelect
                label="Select Vehicle from Inventory"
                value={selectedVehicleId}
                onChange={(val) => setSelectedVehicleId(val)}
                options={vehicles.map((v) => ({
                  value: v.id,
                  label: `${v.brand} ${v.model} (${v.year})`,
                  sublabel: `${v.price.toLocaleString()} TND · ${v.availability} in ${v.location.split(',')[0]}`
                }))}
                className="w-full"
              />
            </div>


            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-[#929292] mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Your full name"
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
                  placeholder="client@domain.tn"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-[#090909] border border-white/[0.1] px-4 py-2.5 text-xs text-[#F5F3EF] focus:border-[#B49A75] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-[#929292] mb-1">
                  Direct Mobile *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+216 29 123 456"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-[#090909] border border-white/[0.1] px-4 py-2.5 text-xs text-[#F5F3EF] focus:border-[#B49A75] focus:outline-none"
                />
              </div>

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
                  className="w-full bg-[#090909] border border-white/[0.1] px-4 py-2.5 text-xs text-[#F5F3EF] focus:border-[#B49A75] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <CustomSelect
                  label="Preferred Time *"
                  value={formData.time}
                  onChange={(val) => setFormData({ ...formData, time: val })}
                  options={[
                    { value: '10:00', label: '10:00 Morning Session' },
                    { value: '12:00', label: '12:00 Midday Session' },
                    { value: '14:00', label: '14:00 Afternoon Itinerary' },
                    { value: '16:30', label: '16:30 Sunset Circuit' }
                  ]}
                  className="w-full"
                />
              </div>

              <div>
                <CustomSelect
                  label="Preferred Atelier"
                  value={formData.location}
                  onChange={(val) => setFormData({ ...formData, location: val })}
                  options={[
                    { value: 'Showroom Les Berges du Lac, Tunis', label: 'Showroom Les Berges du Lac, Tunis' },
                    { value: 'Showroom Port El Kantaoui, Sousse', label: 'Showroom Port El Kantaoui, Sousse' },
                    { value: 'Private Circuit, Gammarth', label: 'Private Circuit, Gammarth' }
                  ]}
                  className="w-full"
                />
              </div>
            </div>


            <div>
              <label className="block text-[11px] font-mono uppercase tracking-wider text-[#929292] mb-1">
                Special Requests
              </label>
              <textarea
                rows={2}
                placeholder="Optional notes or configuration inquiries..."
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full bg-[#090909] border border-white/[0.1] px-4 py-2 text-xs text-[#F5F3EF] focus:border-[#B49A75] focus:outline-none resize-none"
              />
            </div>

            <div className="pt-3 flex flex-col sm:flex-row items-center sm:justify-between gap-3 sm:gap-4">
              <span className="text-[11px] text-[#707070] flex items-center gap-1.5 whitespace-nowrap order-2 sm:order-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#B49A75] shrink-0" />
                <span>Confidential Client Handling</span>
              </span>

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto px-6 py-3 bg-[#B49A75] hover:bg-[#c5ad8b] text-[#090909] font-bold text-xs uppercase tracking-[0.15em] sm:tracking-[0.2em] transition-colors cursor-pointer disabled:opacity-50 order-1 sm:order-2 rounded-xs shadow-md whitespace-nowrap text-center"
              >
                {submitting ? 'Confirming...' : 'Confirm Appointment'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
