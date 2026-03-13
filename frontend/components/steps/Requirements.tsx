'use client';
import { useState } from 'react';
import { HireType } from '@/app/page';

interface Props {
  hireType: HireType;
  plannerData: any;
  performerData: any;
  crewData: any;
  onUpdatePlanner: (d: any) => void;
  onUpdatePerformer: (d: any) => void;
  onUpdateCrew: (d: any) => void;
  onNext: () => void;
  onBack: () => void;
}

const PLANNER_SERVICES = ['Venue Selection', 'Catering', 'Decoration', 'Entertainment', 'Photography', 'Transportation', 'Budget Management', 'Guest Management'];
const PERFORMER_TYPES = ['Solo Musician', 'Band', 'DJ', 'Classical Dancer', 'Bollywood Dancer', 'Comedian', 'Magician', 'Anchor/Host', 'Other'];
const CREW_ROLES = ['AV Technician', 'Sound Engineer', 'Lighting Technician', 'Stage Manager', 'Camera Operator', 'Production Assistant', 'Security', 'Setup Crew'];

function PlannerForm({ data, onUpdate }: { data: any; onUpdate: (d: any) => void }) {
  const toggle = (arr: string[], val: string) => arr.includes(val) ? arr.filter(v => v !== val) : [...arr, val];
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Planning Scope *</label>
        <div className="grid grid-cols-3 gap-2">
          {[['full', 'Full Planning', 'Complete end-to-end management'], ['partial', 'Partial Planning', 'Specific aspects only'], ['day-of', 'Day-of Coordination', 'Event day management only']].map(([v, l, d]) => (
            <button key={v} onClick={() => onUpdate({ ...data, planningScope: v })} className={`border-2 rounded-lg p-3 text-left transition-all ${data.planningScope === v ? 'border-purple-600 bg-purple-50' : 'border-gray-200 hover:border-purple-300'}`}>
              <div className="font-medium text-sm">{l}</div>
              <div className="text-xs text-gray-500 mt-0.5">{d}</div>
            </button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Budget Range</label>
          <select value={data.budget} onChange={e => onUpdate({ ...data, budget: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500">
            <option value="">Select range...</option>
            {['Under ₹50,000', '₹50,000 - ₹2,00,000', '₹2,00,000 - ₹5,00,000', '₹5,00,000 - ₹10,00,000', '₹10,00,000+'].map(b => <option key={b} value={b}>{b}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Expected Guest Count</label>
          <input type="number" value={data.guestCount} onChange={e => onUpdate({ ...data, guestCount: e.target.value })} placeholder="e.g., 150" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500" />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Services Needed</label>
        <div className="grid grid-cols-2 gap-2">
          {PLANNER_SERVICES.map(s => (
            <label key={s} className={`flex items-center gap-2 border rounded-lg px-3 py-2 cursor-pointer transition-all ${data.specificServices.includes(s) ? 'border-purple-500 bg-purple-50' : 'border-gray-200 hover:border-purple-300'}`}>
              <input type="checkbox" checked={data.specificServices.includes(s)} onChange={() => onUpdate({ ...data, specificServices: toggle(data.specificServices, s) })} className="accent-purple-600" />
              <span className="text-sm">{s}</span>
            </label>
          ))}
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Additional Notes</label>
        <textarea value={data.additionalNotes} onChange={e => onUpdate({ ...data, additionalNotes: e.target.value })} rows={3} placeholder="Any specific requirements or preferences..." className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none" />
      </div>
    </div>
  );
}

function PerformerForm({ data, onUpdate }: { data: any; onUpdate: (d: any) => void }) {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Performer Type *</label>
        <div className="grid grid-cols-2 gap-2">
          {PERFORMER_TYPES.map(t => (
            <button key={t} onClick={() => onUpdate({ ...data, performerType: t })} className={`border-2 rounded-lg p-2.5 text-sm font-medium transition-all ${data.performerType === t ? 'border-purple-600 bg-purple-50 text-purple-700' : 'border-gray-200 hover:border-purple-300 text-gray-700'}`}>{t}</button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Performance Duration</label>
          <select value={data.performanceDuration} onChange={e => onUpdate({ ...data, performanceDuration: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500">
            <option value="">Select...</option>
            {['30 minutes', '1 hour', '2 hours', '3 hours', '4+ hours', 'Full day'].map(d => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Genre / Style</label>
          <input type="text" value={data.genre} onChange={e => onUpdate({ ...data, genre: e.target.value })} placeholder="e.g., Bollywood, Classical, Filmi" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500" />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Budget Range</label>
        <select value={data.budget} onChange={e => onUpdate({ ...data, budget: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500">
          <option value="">Select range...</option>
          {['Under ₹10,000', '₹10,000 - ₹50,000', '₹50,000 - ₹2,00,000', '₹2,00,000 - ₹5,00,000', '₹5,00,000+'].map(b => <option key={b} value={b}>{b}</option>)}
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Technical Requirements</label>
        <textarea value={data.technicalRequirements} onChange={e => onUpdate({ ...data, technicalRequirements: e.target.value })} rows={2} placeholder="e.g., PA system, stage size, lighting..." className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none" />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Additional Notes</label>
        <textarea value={data.additionalNotes} onChange={e => onUpdate({ ...data, additionalNotes: e.target.value })} rows={2} placeholder="Any specific requirements..." className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none" />
      </div>
    </div>
  );
}

function CrewForm({ data, onUpdate }: { data: any; onUpdate: (d: any) => void }) {
  const toggle = (arr: string[], val: string) => arr.includes(val) ? arr.filter(v => v !== val) : [...arr, val];
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Crew Roles Needed *</label>
        <div className="grid grid-cols-2 gap-2">
          {CREW_ROLES.map(r => (
            <label key={r} className={`flex items-center gap-2 border rounded-lg px-3 py-2 cursor-pointer transition-all ${data.crewRoles.includes(r) ? 'border-purple-500 bg-purple-50' : 'border-gray-200 hover:border-purple-300'}`}>
              <input type="checkbox" checked={data.crewRoles.includes(r)} onChange={() => onUpdate({ ...data, crewRoles: toggle(data.crewRoles, r) })} className="accent-purple-600" />
              <span className="text-sm">{r}</span>
            </label>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Number of Crew</label>
          <input type="number" value={data.crewCount} onChange={e => onUpdate({ ...data, crewCount: e.target.value })} placeholder="e.g., 5" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Experience Level</label>
          <select value={data.experienceLevel} onChange={e => onUpdate({ ...data, experienceLevel: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500">
            <option value="">Any...</option>
            <option value="entry">Entry Level</option>
            <option value="mid">Mid Level</option>
            <option value="senior">Senior</option>
            <option value="any">No Preference</option>
          </select>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Setup Time Required</label>
          <input type="text" value={data.setupTime} onChange={e => onUpdate({ ...data, setupTime: e.target.value })} placeholder="e.g., 4 hours before event" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Budget Range</label>
          <select value={data.budget} onChange={e => onUpdate({ ...data, budget: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500">
            <option value="">Select range...</option>
            {['Under ₹10,000', '₹10,000 - ₹50,000', '₹50,000 - ₹1,50,000', '₹1,50,000+'].map(b => <option key={b} value={b}>{b}</option>)}
          </select>
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Additional Notes</label>
        <textarea value={data.additionalNotes} onChange={e => onUpdate({ ...data, additionalNotes: e.target.value })} rows={2} placeholder="Any specific requirements..." className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none" />
      </div>
    </div>
  );
}

export default function Step3Requirements({ hireType, plannerData, performerData, crewData, onUpdatePlanner, onUpdatePerformer, onUpdateCrew, onNext, onBack }: Props) {
  const [error, setError] = useState('');

  const labels: Record<string, { icon: string; title: string; subtitle: string }> = {
    planner: { icon: '📋', title: 'Event Planner Requirements', subtitle: 'Tell us what kind of planning support you need' },
    performer: { icon: '🎤', title: 'Performer Requirements', subtitle: 'Describe the performance you are looking for' },
    crew: { icon: '🎬', title: 'Event Crew Requirements', subtitle: 'Specify the technical crew you need' },
  };

  const validate = () => {
    if (hireType === 'planner' && !plannerData.planningScope) { setError('Please select a planning scope'); return false; }
    if (hireType === 'performer' && !performerData.performerType) { setError('Please select a performer type'); return false; }
    if (hireType === 'crew' && crewData.crewRoles.length === 0) { setError('Please select at least one crew role'); return false; }
    setError('');
    return true;
  };

  const info = hireType ? labels[hireType] : null;

  return (
    <div>
      {info && (
        <div className="flex items-center gap-3 mb-6">
          <span className="text-3xl">{info.icon}</span>
          <div>
            <h2 className="text-xl font-bold text-gray-800">{info.title}</h2>
            <p className="text-gray-500 text-sm">{info.subtitle}</p>
          </div>
        </div>
      )}

      {hireType === 'planner' && <PlannerForm data={plannerData} onUpdate={onUpdatePlanner} />}
      {hireType === 'performer' && <PerformerForm data={performerData} onUpdate={onUpdatePerformer} />}
      {hireType === 'crew' && <CrewForm data={crewData} onUpdate={onUpdateCrew} />}

      {error && <p className="text-red-500 text-sm mt-3 bg-red-50 p-3 rounded-lg">{error}</p>}

      <div className="mt-8 flex justify-between">
        <button onClick={onBack} className="text-gray-600 hover:text-gray-800 font-medium px-4 py-2.5 rounded-lg border border-gray-300 hover:border-gray-400 transition-colors">← Back</button>
        <button onClick={() => { if (validate()) onNext(); }} className="bg-purple-600 hover:bg-purple-700 text-white font-semibold px-6 py-2.5 rounded-lg transition-colors">Next: Review →</button>
      </div>
    </div>
  );
}
