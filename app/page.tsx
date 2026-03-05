"use client";

import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import Stepper from "@/components/Stepper";
import Step1Configure from "@/components/steps/Step1Configure";
import Step2RiskCategories from "@/components/steps/Step2RiskCategories";
import Step3Review from "@/components/steps/Step3Review";
import Step4Testing from "@/components/steps/Step4Testing";
import Step5Results from "@/components/steps/Step5Results";

export default function Home() {
  const [step, setStep] = useState(1);

  const next = () => setStep((s) => Math.min(s + 1, 5));
  const back = () => setStep((s) => Math.max(s - 1, 1));

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: "#f8fafc" }}>
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar with stepper */}
        <div className="bg-white border-b border-gray-100 px-8 py-4 shrink-0">
          <div className="max-w-3xl">
            <Stepper currentStep={step} onStepClick={setStep} />
          </div>
        </div>

        {/* Main scrollable content */}
        <main className="flex-1 overflow-y-auto px-8 py-8">
          <div className="pb-8">
            {step === 1 && <Step1Configure onNext={next} />}
            {step === 2 && <Step2RiskCategories onNext={next} onBack={back} />}
            {step === 3 && <Step3Review onNext={next} onBack={back} />}
            {step === 4 && <Step4Testing onNext={next} />}
            {step === 5 && <Step5Results />}
          </div>
        </main>
      </div>
    </div>
  );
}
