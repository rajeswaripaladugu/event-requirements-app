'use client';
import { useState } from 'react';

const EVENT_TYPES = ['Wedding', 'Engagement Ceremony', 'Reception', 'Birthday Party', 'Corporate Event', 'Sangeet', 'Mehendi', 'Haldi', 'Concert', 'Festival', 'Conference', 'Product Launch', 'Other'];

interface Props {
  data: { eventName: string; eventType: string; startDate: string; endDate: string; location: string; venue: string };
  onUpdate: (d: any) => void;
  onNext: () => void;
}

export default function Step1EventDetails({ data, onUpdate, onNext }: Props) {
  const [errors, setErrors] = useState<any>({});

  const handleChange = (field: string, value: string) => {
    onUpdate({ ...data, [field]: value });
    if (errors[field]) setErrors((e: any) => ({ ...e, [field]: '' }));
  };

  const validate = () => {
    const e: any = {};
    if (!data.eventName.trim()) e.eventName = 'Event name is required';
    if (!data.eventType) e.eventType = 'Event type is required';
    if (!data.startDate) e.startDate = 'Start date is required';
    if (!data.location.trim()) e.location = 'Location is required';
    if (data.endDate && data.endDate < data.startDate) e.endDate = 'End date must be after start date';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  return (
    <div>
      <h2 className="text-xl font-bold text-gray-800 mb-1">Event Details</h2>
      <p className="text-gray-500 text-sm mb-6">Tell us about your event</p>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Event Name *</label>
          <input type="text" value={data.eventName} onChange={e => handleChange('eventName', e.target.value)} placeholder="e.g., Priya & Rahul's Wedding" className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 ${errors.eventName ? 'border-red-400' : 'border-gray-300'}`} />
          {errors.eventName && <p className="text-red-500 text-xs mt-1">{errors.eventName}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Event Type *</label>
          <select value={data.eventType} onChange={e => handleChange('eventType', e.target.value)} className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 ${errors.eventType ? 'border-red-400' : 'border-gray-300'}`}>
            <option value="">Select event type...</option>
            {EVENT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
          {errors.eventType && <p className="text-red-500 text-xs mt-1">{errors.eventType}</p>}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Start Date *</label>
            <input type="date" value={data.startDate} onChange={e => handleChange('startDate', e.target.value)} min={new Date().toISOString().split('T')[0]} className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 ${errors.startDate ? 'border-red-400' : 'border-gray-300'}`} />
            {errors.startDate && <p className="text-red-500 text-xs mt-1">{errors.startDate}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">End Date <span className="text-gray-400">(optional)</span></label>
            <input type="date" value={data.endDate} onChange={e => handleChange('endDate', e.target.value)} min={data.startDate || new Date().toISOString().split('T')[0]} className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 ${errors.endDate ? 'border-red-400' : 'border-gray-300'}`} />
            {errors.endDate && <p className="text-red-500 text-xs mt-1">{errors.endDate}</p>}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Location *</label>
          <input type="text" value={data.location} onChange={e => handleChange('location', e.target.value)} placeholder="e.g., Mumbai, Maharashtra" className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 ${errors.location ? 'border-red-400' : 'border-gray-300'}`} />
          {errors.location && <p className="text-red-500 text-xs mt-1">{errors.location}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Venue <span className="text-gray-400">(optional)</span></label>
          <input type="text" value={data.venue} onChange={e => handleChange('venue', e.target.value)} placeholder="e.g., Grand Ballroom Hotel" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500" />
        </div>
      </div>

      <div className="mt-8 flex justify-end">
        <button onClick={() => { if (validate()) onNext(); }} className="bg-purple-600 hover:bg-purple-700 text-white font-semibold px-6 py-2.5 rounded-lg transition-colors">Next: Choose Hire Type →</button>
      </div>
    </div>
  );
}
