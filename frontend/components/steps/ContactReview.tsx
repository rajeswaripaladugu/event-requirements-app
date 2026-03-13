'use client';
import { useState } from 'react';
import { FormData } from '@/app/page';

interface Props {
  formData: FormData;
  onUpdateContact: (d: any) => void;
  onSubmit: () => void;
  onBack: () => void;
  isSubmitting: boolean;
}

export default function Step4ContactReview({ formData, onUpdateContact, onSubmit, onBack, isSubmitting }: Props) {
  const [errors, setErrors] = useState<any>({});
  const { contactInfo, eventDetails, hireType } = formData;

  const handleChange = (field: string, value: string) => {
    onUpdateContact({ ...contactInfo, [field]: value });
    if (errors[field]) setErrors((e: any) => ({ ...e, [field]: '' }));
  };

  const validate = () => {
    const e: any = {};
    if (!contactInfo.name.trim()) e.name = 'Name is required';
    if (!contactInfo.email.trim()) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(contactInfo.email)) e.email = 'Invalid email address';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const hireTypeLabels: Record<string, string> = { planner: '📋 Event Planner', performer: '🎤 Performer', crew: '🎬 Event Crew' };

  return (
    <div>
      <h2 className="text-xl font-bold text-gray-800 mb-1">Review & Submit</h2>
      <p className="text-gray-500 text-sm mb-6">Add your contact details and review your requirement</p>

      {/* Summary */}
      <div className="bg-gray-50 rounded-xl p-4 mb-6 space-y-3">
        <h3 className="font-semibold text-gray-700 text-sm uppercase tracking-wide">Summary</h3>
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div><span className="text-gray-500">Event:</span> <span className="font-medium">{eventDetails.eventName}</span></div>
          <div><span className="text-gray-500">Type:</span> <span className="font-medium">{eventDetails.eventType}</span></div>
          <div><span className="text-gray-500">Date:</span> <span className="font-medium">{eventDetails.startDate}{eventDetails.endDate ? ` → ${eventDetails.endDate}` : ''}</span></div>
          <div><span className="text-gray-500">Location:</span> <span className="font-medium">{eventDetails.location}</span></div>
          {eventDetails.venue && <div><span className="text-gray-500">Venue:</span> <span className="font-medium">{eventDetails.venue}</span></div>}
          <div><span className="text-gray-500">Hiring:</span> <span className="font-medium">{hireType ? hireTypeLabels[hireType] : ''}</span></div>
        </div>
      </div>

      {/* Contact Info */}
      <div className="space-y-4">
        <h3 className="font-semibold text-gray-700">Your Contact Information</h3>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
          <input type="text" value={contactInfo.name} onChange={e => handleChange('name', e.target.value)} placeholder="Your full name" className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 ${errors.name ? 'border-red-400' : 'border-gray-300'}`} />
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
          <input type="email" value={contactInfo.email} onChange={e => handleChange('email', e.target.value)} placeholder="your@email.com" className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 ${errors.email ? 'border-red-400' : 'border-gray-300'}`} />
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number <span className="text-gray-400">(optional)</span></label>
          <input type="tel" value={contactInfo.phone} onChange={e => handleChange('phone', e.target.value)} placeholder="+1 (555) 000-0000" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500" />
        </div>
      </div>

      <div className="mt-8 flex justify-between">
        <button onClick={onBack} disabled={isSubmitting} className="text-gray-600 hover:text-gray-800 font-medium px-4 py-2.5 rounded-lg border border-gray-300 hover:border-gray-400 transition-colors disabled:opacity-50">← Back</button>
        <button onClick={() => { if (validate()) onSubmit(); }} disabled={isSubmitting} className="bg-green-600 hover:bg-green-700 disabled:bg-gray-300 text-white font-semibold px-6 py-2.5 rounded-lg transition-colors flex items-center gap-2">
          {isSubmitting ? (<><svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg> Submitting...</>) : '🚀 Submit Requirement'}
        </button>
      </div>
    </div>
  );
}
