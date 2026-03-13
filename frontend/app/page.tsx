'use client';
import { useState } from 'react';
import EventDetails from '@/components/steps/EventDetails';
import HireType from '@/components/steps/HireType';
import Requirements from '@/components/steps/Requirements';
import ContactReview from '@/components/steps/ContactReview';
import SuccessScreen from '@/components/SuccessScreen';

export type HireType = 'planner' | 'performer' | 'crew' | '';

export interface FormData {
  eventDetails: {
    eventName: string;
    eventType: string;
    startDate: string;
    endDate: string;
    location: string;
    venue: string;
  };
  hireType: HireType;
  plannerRequirements: {
    planningScope: string;
    budget: string;
    guestCount: string;
    specificServices: string[];
    additionalNotes: string;
  };
  performerRequirements: {
    performerType: string;
    performanceDuration: string;
    genre: string;
    technicalRequirements: string;
    budget: string;
    additionalNotes: string;
  };
  crewRequirements: {
    crewRoles: string[];
    crewCount: string;
    experienceLevel: string;
    setupTime: string;
    budget: string;
    additionalNotes: string;
  };
  contactInfo: {
    name: string;
    email: string;
    phone: string;
  };
}

const initialFormData: FormData = {
  eventDetails: { eventName: '', eventType: '', startDate: '', endDate: '', location: '', venue: '' },
  hireType: '',
  plannerRequirements: { planningScope: '', budget: '', guestCount: '', specificServices: [], additionalNotes: '' },
  performerRequirements: { performerType: '', performanceDuration: '', genre: '', technicalRequirements: '', budget: '', additionalNotes: '' },
  crewRequirements: { crewRoles: [], crewCount: '', experienceLevel: '', setupTime: '', budget: '', additionalNotes: '' },
  contactInfo: { name: '', email: '', phone: '' },
};

export default function Home() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [submitted, setSubmitted] = useState(false);
  const [submittedId, setSubmittedId] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const totalSteps = 4;

  const updateFormData = (section: keyof FormData, data: any) => {
    setFormData(prev => ({ ...prev, [section]: data }));
  };

  const handleNext = () => setCurrentStep(prev => Math.min(prev + 1, totalSteps));
  const handleBack = () => setCurrentStep(prev => Math.max(prev - 1, 1));

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
      const payload: any = {
        hireType: formData.hireType,
        eventDetails: {
          ...formData.eventDetails,
          startDate: new Date(formData.eventDetails.startDate).toISOString(),
          endDate: formData.eventDetails.endDate ? new Date(formData.eventDetails.endDate).toISOString() : undefined,
        },
        contactInfo: formData.contactInfo,
      };
      if (formData.hireType === 'planner') payload.plannerRequirements = { ...formData.plannerRequirements, guestCount: formData.plannerRequirements.guestCount ? parseInt(formData.plannerRequirements.guestCount) : undefined };
      if (formData.hireType === 'performer') payload.performerRequirements = formData.performerRequirements;
      if (formData.hireType === 'crew') payload.crewRequirements = { ...formData.crewRequirements, crewCount: formData.crewRequirements.crewCount ? parseInt(formData.crewRequirements.crewCount) : undefined };

      const res = await fetch(`${apiUrl}/api/requirements`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const result = await res.json();
      if (!res.ok) throw new Error(result.error || 'Submission failed');
      setSubmittedId(result.id);
      setSubmitted(true);
    } catch (err: any) {
      alert('Error: ' + err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) return <SuccessScreen id={submittedId} hireType={formData.hireType as string} onReset={() => { setFormData(initialFormData); setCurrentStep(1); setSubmitted(false); }} />;

  const stepLabels = ['Event Details', 'Hire Type', formData.hireType ? `${formData.hireType.charAt(0).toUpperCase() + formData.hireType.slice(1)} Details` : 'Requirements', 'Review & Submit'];

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 py-10 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Post Your Event Requirement</h1>
          <p className="text-gray-500 mt-2">Find the perfect planner, performer, or crew for your event</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between mb-2">
            {stepLabels.map((label, i) => (
              <div key={i} className="flex flex-col items-center flex-1">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all ${currentStep > i + 1 ? 'bg-purple-600 border-purple-600 text-white' : currentStep === i + 1 ? 'bg-white border-purple-600 text-purple-600' : 'bg-white border-gray-300 text-gray-400'}`}>
                  {currentStep > i + 1 ? '✓' : i + 1}
                </div>
                <span className={`text-xs mt-1 text-center hidden sm:block ${currentStep === i + 1 ? 'text-purple-600 font-semibold' : 'text-gray-400'}`}>{label}</span>
              </div>
            ))}
          </div>
          <div className="h-2 bg-gray-200 rounded-full mt-2">
            <div className="h-2 bg-purple-600 rounded-full transition-all duration-300" style={{ width: `${((currentStep - 1) / (totalSteps - 1)) * 100}%` }} />
          </div>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8">
          {currentStep === 1 && <EventDetails data={formData.eventDetails} onUpdate={(d) => updateFormData('eventDetails', d)} onNext={handleNext} />}
          {currentStep === 2 && <HireType selected={formData.hireType} onUpdate={(v) => updateFormData('hireType', v)} onNext={handleNext} onBack={handleBack} />}
          {currentStep === 3 && <Requirements hireType={formData.hireType} plannerData={formData.plannerRequirements} performerData={formData.performerRequirements} crewData={formData.crewRequirements} onUpdatePlanner={(d) => updateFormData('plannerRequirements', d)} onUpdatePerformer={(d) => updateFormData('performerRequirements', d)} onUpdateCrew={(d) => updateFormData('crewRequirements', d)} onNext={handleNext} onBack={handleBack} />}
          {currentStep === 4 && <ContactReview formData={formData} onUpdateContact={(d) => updateFormData('contactInfo', d)} onSubmit={handleSubmit} onBack={handleBack} isSubmitting={isSubmitting} />}
        </div>
      </div>
    </main>
  );
}
