
import React, { useState } from 'react';
import { 
  ChevronLeft, 
  Info, 
  Image as ImageIcon, 
  Target, 
  Users, 
  Calendar, 
  DollarSign, 
  Eye, 
  MousePointer2, 
  Zap,
  CheckCircle2,
  Lock
} from 'lucide-react';
import { Button, Card, Input } from '../components/UI';

interface CreateCampaignProps {
  onCancel: () => void;
}

export const CreateCampaign: React.FC<CreateCampaignProps> = ({ onCancel }) => {
  const [step, setStep] = useState(1);

  const steps = [
    { label: 'General Info', icon: Info },
    { label: 'Segmentation', icon: Users },
    { label: 'Budgeting', icon: DollarSign },
    { label: 'Review', icon: ImageIcon },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      {/* Header */}
      <div className="flex items-center gap-6">
        <button 
          onClick={onCancel}
          className="p-3 text-slate-400 hover:text-slate-900 hover:bg-white border border-transparent hover:border-slate-200 rounded-2xl transition-all shadow-sm"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Campaign Builder</h1>
          <p className="text-slate-500 mt-1">Design your high-performance automation workflow.</p>
        </div>
      </div>

      {/* Progress Stepper */}
      <Card className="p-2 border-slate-100 flex items-center gap-4">
        {steps.map((s, idx) => (
          <React.Fragment key={idx}>
            <div className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${step === idx + 1 ? 'bg-slate-900 text-white' : ''}`}>
              <div className={`
                w-8 h-8 rounded-full flex items-center justify-center text-sm font-black transition-all
                ${step === idx + 1 ? 'bg-teal-500 text-slate-900' : idx + 1 < step ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-400'}
              `}>
                {idx + 1 < step ? <CheckCircle2 className="w-5 h-5" /> : idx + 1}
              </div>
              <span className={`text-xs font-black uppercase tracking-widest hidden md:block ${step === idx + 1 ? 'text-white' : 'text-slate-400'}`}>
                {s.label}
              </span>
            </div>
            {idx < steps.length - 1 && <div className="flex-1 h-px bg-slate-100 mx-2"></div>}
          </React.Fragment>
        ))}
      </Card>

      {/* Form Area */}
      <Card className="border-none shadow-2xl shadow-slate-200 overflow-visible">
        <div className="p-10">
          {step === 1 && (
            <div className="space-y-8 animate-in fade-in duration-500">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Input 
                    label="Campaign Name" 
                    placeholder="e.g. Q4 Growth Sprint" 
                    helperText="Visible to your team members only."
                />
                <Input 
                    label="Campaign Strategy" 
                    isSelect 
                    options={['Direct Outreach', 'Newsletter', 'Drip Feed', 'Retargeting']}
                />
              </div>
              
              <div className="space-y-4">
                <label className="text-sm font-bold text-slate-700">Primary Conversion Goal</label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {[
                    { title: 'Brand Lift', icon: Eye, desc: 'Maximize reach' },
                    { title: 'Direct Sale', icon: Zap, desc: 'Drive purchases' },
                    { title: 'Lead Gen', icon: Users, desc: 'Collect information' },
                  ].map((obj, i) => (
                    <button key={i} className="flex flex-col items-center p-6 border-2 border-slate-100 rounded-2xl hover:border-teal-500 hover:bg-teal-50/30 transition-all text-center group">
                      <div className="p-3 bg-slate-50 group-hover:bg-teal-100 rounded-2xl mb-4 transition-colors">
                        <obj.icon className="w-6 h-6 text-slate-400 group-hover:text-teal-600" />
                      </div>
                      <span className="text-sm font-black text-slate-900 uppercase tracking-wide">{obj.title}</span>
                      <span className="text-[10px] text-slate-400 uppercase font-bold mt-1">{obj.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              <Input 
                label="Campaign Description" 
                rows={4} 
                placeholder="Briefly explain the intent of this campaign..."
              />
            </div>
          )}

          {step > 1 && (
            <div className="flex flex-col items-center justify-center py-20 text-center animate-in slide-in-from-bottom-4 duration-500">
              <div className="w-24 h-24 bg-teal-50 rounded-3xl flex items-center justify-center text-teal-600 mb-8 border border-teal-100 shadow-sm">
                <Lock className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-black text-slate-900 tracking-tight">Module: {steps[step-1].label}</h3>
              <p className="text-slate-400 max-w-sm mt-2 font-medium">This module is part of the Globopersona Pro suite. Please finalize step 1 to proceed to active configuration.</p>
              <div className="mt-8 flex gap-3">
                 <div className="w-16 h-1.5 bg-slate-100 rounded-full"></div>
                 <div className="w-16 h-1.5 bg-slate-100 rounded-full"></div>
                 <div className="w-16 h-1.5 bg-slate-100 rounded-full"></div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-10 py-8 bg-slate-50 border-t border-slate-100 flex items-center justify-between rounded-b-2xl">
          <Button 
            variant="ghost"
            onClick={() => step > 1 ? setStep(step - 1) : onCancel()}
          >
            {step === 1 ? 'Discard Changes' : 'Back'}
          </Button>
          <div className="flex gap-4">
             <Button variant="outline">
              Save as Blueprint
            </Button>
            <Button 
              onClick={() => step < 4 ? setStep(step + 1) : onCancel()}
              className="px-10"
            >
              {step === 4 ? 'Launch Production' : 'Next Phase'}
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};
