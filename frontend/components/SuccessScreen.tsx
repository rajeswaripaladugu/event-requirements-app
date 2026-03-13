'use client';

interface Props {
  id: string;
  hireType: string;
  onReset: () => void;
}

export default function SuccessScreen({ id, hireType, onReset }: Props) {
  const labels: Record<string, string> = { planner: 'Event Planner', performer: 'Performer', crew: 'Event Crew' };
  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-lg p-8 text-center">
        <div className="text-6xl mb-4">🎉</div>
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Requirement Posted!</h1>
        <p className="text-gray-500 mb-4">Your requirement for a <strong>{labels[hireType] || hireType}</strong> has been successfully submitted.</p>
        <div className="bg-gray-50 rounded-lg p-3 mb-6">
          <p className="text-xs text-gray-500">Reference ID</p>
          <p className="font-mono text-sm font-semibold text-gray-800 break-all">{id}</p>
        </div>
        <button onClick={onReset} className="bg-purple-600 hover:bg-purple-700 text-white font-semibold px-6 py-2.5 rounded-lg transition-colors w-full">Post Another Requirement</button>
      </div>
    </main>
  );
}
