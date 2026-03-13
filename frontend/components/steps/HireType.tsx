'use client';
import { HireType } from '@/app/page';

interface Props {
  selected: HireType;
  onUpdate: (v: HireType) => void;
  onNext: () => void;
  onBack: () => void;
}

const HIRE_OPTIONS = [
  { value: 'planner', label: 'Event Planner', icon: '📋', description: 'Coordinate all aspects of your event — from venue to catering to timeline management.' },
  { value: 'performer', label: 'Performer', icon: '🎤', description: 'Book musicians, DJs, bands, dancers, comedians, or any entertainment act.' },
  { value: 'crew', label: 'Event Crew', icon: '🎬', description: 'Hire technical crew: AV technicians, lighting, sound engineers, stagehands, and more.' },
];

export default function Step2HireType({ selected, onUpdate, onNext, onBack }: Props) {
  return (
    <div>
      <h2 className="text-xl font-bold text-gray-800 mb-1">Who Do You Want to Hire?</h2>
      <p className="text-gray-500 text-sm mb-6">Select the type of professional you need for your event</p>

      <div className="space-y-3">
        {HIRE_OPTIONS.map(opt => (
          <button key={opt.value} onClick={() => onUpdate(opt.value as HireType)} className={`w-full text-left border-2 rounded-xl p-4 transition-all flex items-start gap-4 ${selected === opt.value ? 'border-purple-600 bg-purple-50' : 'border-gray-200 hover:border-purple-300 bg-white'}`}>
            <span className="text-3xl">{opt.icon}</span>
            <div>
              <div className={`font-semibold ${selected === opt.value ? 'text-purple-700' : 'text-gray-800'}`}>{opt.label}</div>
              <div className="text-sm text-gray-500 mt-0.5">{opt.description}</div>
            </div>
            {selected === opt.value && <span className="ml-auto text-purple-600 font-bold text-lg">✓</span>}
          </button>
        ))}
      </div>

      {!selected && <p className="text-amber-600 text-sm mt-3 bg-amber-50 p-3 rounded-lg">Please select a hire type to continue.</p>}

      <div className="mt-8 flex justify-between">
        <button onClick={onBack} className="text-gray-600 hover:text-gray-800 font-medium px-4 py-2.5 rounded-lg border border-gray-300 hover:border-gray-400 transition-colors">← Back</button>
        <button onClick={onNext} disabled={!selected} className="bg-purple-600 hover:bg-purple-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold px-6 py-2.5 rounded-lg transition-colors">Next: Add Details →</button>
      </div>
    </div>
  );
}
