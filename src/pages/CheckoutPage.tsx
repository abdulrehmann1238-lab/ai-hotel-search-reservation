import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CheckCircle2,
  ShieldCheck,
  CreditCard,
  AlertTriangle,
  Upload,
  Lock,
  ArrowRight,
  ArrowLeft,
} from 'lucide-react';
import { useDemo } from '../context/DemoContext';
import type { PaymentRecord } from '../types';

export const CheckoutPage: React.FC = () => {
  const navigate = useNavigate();
  const { hotels, rooms, selectedCheckout, currentUser, createDemoReservation } = useDemo();

  const hotel = hotels.find((h) => h.id === selectedCheckout?.hotelId) || hotels[0];
  const room =
    rooms.find((r) => r.id === selectedCheckout?.roomId) ||
    rooms.find((r) => r.hotelId === hotel.id) ||
    rooms[0];

  const checkIn = selectedCheckout?.checkIn || '2027-01-12';
  const checkOut = selectedCheckout?.checkOut || '2027-01-17';
  const guestsCount = selectedCheckout?.guests || 2;

  const nights = useMemo(() => {
    const s = new Date(checkIn);
    const e = new Date(checkOut);
    return Math.max(1, Math.round((e.getTime() - s.getTime()) / (1000 * 60 * 60 * 24)) || 5);
  }, [checkIn, checkOut]);

  const subtotal = room.nightlyPrice * nights;
  const taxes = Math.round(subtotal * 0.12);
  const fees = 40;
  const total = subtotal + taxes + fees;

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  // Step 1: Guest Details
  const [firstName, setFirstName] = useState(currentUser.firstName);
  const [lastName, setLastName] = useState(currentUser.lastName);
  const [email, setEmail] = useState(currentUser.email);
  const [phone, setPhone] = useState(currentUser.phone);
  const [country, setCountry] = useState(currentUser.country);
  const [specialRequests, setSpecialRequests] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Step 2: Verification & Risk
  const [docType, setDocType] = useState<'Passport' | 'National ID' | 'Driver License'>('Passport');
  const [docUploaded, setDocUploaded] = useState(true);
  const [riskScenario, setRiskScenario] = useState<'Low' | 'Medium' | 'High'>('Low');

  // Step 3: Payment
  const [paymentMethod, setPaymentMethod] = useState<PaymentRecord['method']>('Visa •••• 4242');
  const [paymentScenario, setPaymentScenario] = useState<'Success' | 'Declined' | 'Failed'>('Success');
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const [processingPayment, setProcessingPayment] = useState(false);

  // Step 4: Terms
  const [acceptedTerms, setAcceptedTerms] = useState(true);

  const validateStep1 = () => {
    const errs: Record<string, string> = {};
    if (!firstName.trim()) errs.firstName = 'First name is required';
    if (!lastName.trim()) errs.lastName = 'Last name is required';
    if (!email.includes('@')) errs.email = 'Valid email is required';
    if (!phone.trim()) errs.phone = 'Phone number is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handlePaymentNext = () => {
    setPaymentError(null);
    setProcessingPayment(true);
    setTimeout(() => {
      setProcessingPayment(false);
      if (paymentScenario === 'Declined') {
        setPaymentError(
          'Simulated card declined (insufficient_funds). Switch to "Successful payment" to complete the demo.'
        );
        return;
      }
      if (paymentScenario === 'Failed') {
        setPaymentError(
          'Simulated 3DS authentication failed. Please retry or select Successful payment.'
        );
        return;
      }
      setStep(4);
    }, 600);
  };

  const handleConfirmBooking = () => {
    if (!acceptedTerms) return;
    const verificationStatus =
      riskScenario === 'Low' ? 'Verified' : riskScenario === 'Medium' ? 'Pending' : 'Flagged';
    const riskScore = riskScenario === 'Low' ? 14 : riskScenario === 'Medium' ? 48 : 81;

    createDemoReservation({
      hotelId: hotel.id,
      roomId: room.id,
      checkIn,
      checkOut,
      guestsCount,
      roomsCount: 1,
      guestDetails: { firstName, lastName, email, phone, country, specialRequests },
      paymentMethod,
      verificationStatus,
      riskScore,
      riskCategory: riskScenario,
    });

    navigate('/booking-confirmation');
  };

  const steps = [
    { num: 1, label: 'Guest details' },
    { num: 2, label: 'Verification' },
    { num: 3, label: 'Payment' },
    { num: 4, label: 'Review' },
  ];

  return (
    <div className="min-h-screen bg-[#F8F7F3] py-10 pb-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Demo Banner */}
        <div className="mb-6 px-4 py-2.5 rounded-xl bg-[#EAE4D9] text-[#243C35] text-xs font-medium flex items-center justify-between">
          <span>
            Interactive Checkout Demonstration — No real payment or identity data is transmitted.
          </span>
          <span className="hidden sm:inline font-semibold">Simulated Mode</span>
        </div>

        {/* Step Indicator */}
        <div className="flex items-center justify-between max-w-2xl mx-auto mb-10">
          {steps.map((s, idx) => (
            <React.Fragment key={s.num}>
              <div className="flex items-center gap-2">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold transition-colors ${
                    step >= s.num
                      ? 'bg-[#243C35] text-white'
                      : 'bg-white border border-[#EAE4D9] text-[#85877F]'
                  }`}
                >
                  {step > s.num ? <CheckCircle2 className="w-4 h-4" /> : s.num}
                </div>
                <span
                  className={`text-xs font-medium hidden sm:inline ${
                    step >= s.num ? 'text-[#282A27]' : 'text-[#85877F]'
                  }`}
                >
                  {s.label}
                </span>
              </div>
              {idx < steps.length - 1 && (
                <div className={`flex-1 h-[1.5px] mx-3 ${step > s.num ? 'bg-[#243C35]' : 'bg-[#EAE4D9]'}`} />
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Form Area */}
          <div className="lg:col-span-8 bg-white rounded-2xl border border-[#EAE4D9] p-6 sm:p-8">
            {/* STEP 1 */}
            {step === 1 && (
              <div className="space-y-5 animate-fade-in">
                <h1 className="font-editorial text-2xl sm:text-3xl text-[#282A27]">
                  Guest details
                </h1>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#282A27] mb-1">First name</label>
                    <input
                      type="text"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F7F3] border border-[#EAE4D9] text-sm"
                    />
                    {errors.firstName && <p className="text-xs text-[#9E4747] mt-1">{errors.firstName}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#282A27] mb-1">Last name</label>
                    <input
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F7F3] border border-[#EAE4D9] text-sm"
                    />
                    {errors.lastName && <p className="text-xs text-[#9E4747] mt-1">{errors.lastName}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#282A27] mb-1">Email</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F7F3] border border-[#EAE4D9] text-sm"
                    />
                    {errors.email && <p className="text-xs text-[#9E4747] mt-1">{errors.email}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#282A27] mb-1">Phone</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F7F3] border border-[#EAE4D9] text-sm"
                    />
                    {errors.phone && <p className="text-xs text-[#9E4747] mt-1">{errors.phone}</p>}
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-medium text-[#282A27] mb-1">Country</label>
                    <input
                      type="text"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F7F3] border border-[#EAE4D9] text-sm"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-medium text-[#282A27] mb-1">
                      Special requests (optional)
                    </label>
                    <textarea
                      rows={3}
                      value={specialRequests}
                      onChange={(e) => setSpecialRequests(e.target.value)}
                      placeholder="Quiet room, late check-in, dietary notes..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F7F3] border border-[#EAE4D9] text-sm"
                    />
                  </div>
                </div>
                <div className="pt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      if (validateStep1()) setStep(2);
                    }}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#243C35] text-white text-sm font-medium hover:bg-[#2F4D44]"
                  >
                    Continue to verification <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2 */}
            {step === 2 && (
              <div className="space-y-6 animate-fade-in">
                <div>
                  <h1 className="font-editorial text-2xl sm:text-3xl text-[#282A27]">
                    Guest verification &amp; risk check
                  </h1>
                  <p className="text-xs text-[#85877F] mt-1">
                    Deterministic rule evaluation — no real identity documents are stored.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#282A27] mb-1">
                      Document type (Demo)
                    </label>
                    <select
                      value={docType}
                      onChange={(e) => setDocType(e.target.value as typeof docType)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F7F3] border border-[#EAE4D9] text-sm"
                    >
                      <option value="Passport">Passport</option>
                      <option value="National ID">National ID</option>
                      <option value="Driver License">Driver License</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#282A27] mb-1">
                      Simulated document upload
                    </label>
                    <button
                      type="button"
                      onClick={() => setDocUploaded(true)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F7F3] border border-dashed border-[#243C35] text-xs font-medium text-[#243C35] flex items-center justify-center gap-2"
                    >
                      <Upload className="w-4 h-4" />
                      {docUploaded ? `Sample ${docType} attached ✓` : 'Attach sample ID'}
                    </button>
                  </div>
                </div>

                {/* Selectable Risk Scenario */}
                <div className="p-4 rounded-xl bg-[#F8F7F3] border border-[#EAE4D9]">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#85877F] mb-2.5">
                    Demo Risk Scenario Selector
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {(['Low', 'Medium', 'High'] as const).map((level) => (
                      <button
                        key={level}
                        type="button"
                        onClick={() => setRiskScenario(level)}
                        className={`py-2 px-3 rounded-xl text-xs font-medium border transition-colors ${
                          riskScenario === level
                            ? 'bg-[#243C35] text-white border-[#243C35]'
                            : 'bg-white text-[#282A27] border-[#EAE4D9]'
                        }`}
                      >
                        {level} Risk
                      </button>
                    ))}
                  </div>
                </div>

                {/* Risk Summary */}
                <div
                  className={`p-4 rounded-xl border ${
                    riskScenario === 'Low'
                      ? 'bg-[#A8B7A5]/15 border-[#A8B7A5]'
                      : riskScenario === 'Medium'
                      ? 'bg-[#D5C4A1]/25 border-[#D5C4A1]'
                      : 'bg-[#9E4747]/10 border-[#9E4747]/30'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-[#282A27] flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-[#243C35]" />
                      {riskScenario === 'Low'
                        ? 'Guest verification: Passed'
                        : riskScenario === 'Medium'
                        ? 'Additional verification queued'
                        : 'Manual review required'}
                    </span>
                    <span className="text-xs font-semibold">
                      Score: {riskScenario === 'Low' ? '14' : riskScenario === 'Medium' ? '48' : '81'}/100
                    </span>
                  </div>
                  <p className="text-xs text-[#85877F]">
                    {riskScenario === 'Low'
                      ? 'Profile consistency, booking pattern, and account status passed deterministic rules.'
                      : riskScenario === 'Medium'
                      ? 'Booking can proceed and will appear in the Admin Verification Queue as Pending.'
                      : 'Booking will enter Manual Approval in the Admin Verification Queue.'}
                  </p>
                </div>

                <div className="pt-4 flex justify-between">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#EAE4D9] text-sm font-medium"
                  >
                    <ArrowLeft className="w-4 h-4" /> Back
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#243C35] text-white text-sm font-medium hover:bg-[#2F4D44]"
                  >
                    Continue to payment <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3 */}
            {step === 3 && (
              <div className="space-y-6 animate-fade-in">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="font-editorial text-2xl sm:text-3xl text-[#282A27]">
                      Payment
                    </h1>
                    <p className="text-xs text-[#85877F] mt-1">
                      Stripe-inspired simulated checkout — no real card data is stored.
                    </p>
                  </div>
                  <Lock className="w-5 h-5 text-[#243C35]" />
                </div>

                <div className="grid grid-cols-3 gap-2.5">
                  {(['Visa •••• 4242', 'Apple Pay', 'Google Pay'] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setPaymentMethod(m)}
                      className={`py-3 px-3 rounded-xl border text-xs font-medium flex items-center justify-center gap-1.5 ${
                        paymentMethod === m
                          ? 'bg-[#243C35] text-white border-[#243C35]'
                          : 'bg-[#F8F7F3] text-[#282A27] border-[#EAE4D9]'
                      }`}
                    >
                      <CreditCard className="w-3.5 h-3.5" />
                      {m}
                    </button>
                  ))}
                </div>

                <div className="p-4 rounded-xl bg-[#F8F7F3] border border-[#EAE4D9] space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#85877F]">
                    Demo Payment Outcome
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {(['Success', 'Declined', 'Failed'] as const).map((sc) => (
                      <button
                        key={sc}
                        type="button"
                        onClick={() => {
                          setPaymentScenario(sc);
                          setPaymentError(null);
                        }}
                        className={`py-2 px-3 rounded-xl text-xs font-medium border ${
                          paymentScenario === sc
                            ? 'bg-[#243C35] text-white border-[#243C35]'
                            : 'bg-white text-[#282A27] border-[#EAE4D9]'
                        }`}
                      >
                        {sc === 'Success' ? 'Successful payment' : sc === 'Declined' ? 'Declined card' : 'Failed 3DS'}
                      </button>
                    ))}
                  </div>
                </div>

                {paymentError && (
                  <div className="p-4 rounded-xl bg-[#9E4747]/10 border border-[#9E4747]/30 flex items-start gap-2.5 text-xs text-[#9E4747]">
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{paymentError}</span>
                  </div>
                )}

                <div className="pt-4 flex justify-between">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#EAE4D9] text-sm font-medium"
                  >
                    <ArrowLeft className="w-4 h-4" /> Back
                  </button>
                  <button
                    type="button"
                    disabled={processingPayment}
                    onClick={handlePaymentNext}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#243C35] text-white text-sm font-medium hover:bg-[#2F4D44] disabled:opacity-50"
                  >
                    {processingPayment ? 'Authorizing...' : 'Review reservation'}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 4 */}
            {step === 4 && (
              <div className="space-y-6 animate-fade-in">
                <h1 className="font-editorial text-2xl sm:text-3xl text-[#282A27]">
                  Review &amp; confirm
                </h1>

                <div className="p-4 rounded-xl bg-[#F8F7F3] border border-[#EAE4D9] space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#85877F]">Guest</span>
                    <span className="font-medium">{firstName} {lastName} ({email})</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#85877F]">Payment method</span>
                    <span className="font-medium">{paymentMethod}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#85877F]">Verification</span>
                    <span className="font-medium">{riskScenario} Risk ({docType})</span>
                  </div>
                </div>

                <label className="flex items-start gap-2.5 text-xs text-[#85877F] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={acceptedTerms}
                    onChange={(e) => setAcceptedTerms(e.target.checked)}
                    className="mt-0.5 accent-[#243C35]"
                  />
                  <span>
                    I understand this is a simulated demonstration booking and no real hotel reservation or financial charge will occur.
                  </span>
                </label>

                <div className="pt-4 flex justify-between">
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#EAE4D9] text-sm font-medium"
                  >
                    <ArrowLeft className="w-4 h-4" /> Back
                  </button>
                  <button
                    type="button"
                    disabled={!acceptedTerms}
                    onClick={handleConfirmBooking}
                    className="px-7 py-3.5 rounded-xl bg-[#243C35] text-white text-sm font-medium hover:bg-[#2F4D44] disabled:opacity-40"
                  >
                    Confirm demo reservation
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Summary */}
          <aside className="lg:col-span-4">
            <div className="bg-white rounded-2xl border border-[#EAE4D9] p-6 sticky top-24 space-y-4">
              <div className="flex gap-3 pb-4 border-b border-[#EAE4D9]">
                <img
                  src={hotel.images[0]}
                  alt={hotel.name}
                  className="w-20 h-20 rounded-xl object-cover shrink-0"
                />
                <div>
                  <h3 className="font-editorial text-lg text-[#282A27]">{hotel.name}</h3>
                  <p className="text-xs text-[#85877F]">{hotel.destination}, {hotel.country}</p>
                  <p className="text-xs font-medium text-[#243C35] mt-1">{room.name}</p>
                </div>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#85877F]">Dates</span>
                  <span>{checkIn} → {checkOut}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#85877F]">Guests</span>
                  <span>{guestsCount} guests</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#85877F]">${room.nightlyPrice} × {nights} nights</span>
                  <span>${subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#85877F]">Taxes (12%)</span>
                  <span>${taxes.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#85877F]">Service fee</span>
                  <span>${fees}</span>
                </div>
                <div className="flex justify-between pt-3 border-t border-[#EAE4D9] text-base font-semibold">
                  <span>Total (Demo)</span>
                  <span>${total.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
