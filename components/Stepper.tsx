"use client";

import { Check } from "lucide-react";

const steps = [
  { id: 1, label: "Configure Product" },
  { id: 2, label: "Risk Categories" },
  { id: 3, label: "Review & Launch" },
  { id: 4, label: "Testing" },
  { id: 5, label: "Results" },
];

interface StepperProps {
  currentStep: number;
  onStepClick?: (step: number) => void;
}

export default function Stepper({ currentStep, onStepClick }: StepperProps) {
  return (
    <div className="flex items-center gap-0 w-full">
      {steps.map((step, idx) => {
        const isCompleted = step.id < currentStep;
        const isActive = step.id === currentStep;
        const isLast = idx === steps.length - 1;

        return (
          <div key={step.id} className="flex items-center flex-1 min-w-0">
            <button
              onClick={() => isCompleted && onStepClick?.(step.id)}
              className={`flex items-center gap-2.5 shrink-0 ${isCompleted ? "cursor-pointer" : "cursor-default"}`}
            >
              {/* Circle */}
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0 transition-all ${
                  isCompleted
                    ? "text-white"
                    : isActive
                    ? "text-white ring-4"
                    : "text-gray-400 bg-gray-100"
                }`}
                style={
                  isCompleted
                    ? { background: "#0d9488" }
                    : isActive
                    ? {
                        background: "#0d9488",
                        boxShadow: "0 0 0 4px rgba(13,148,136,0.15)",
                      }
                    : {}
                }
              >
                {isCompleted ? <Check size={14} strokeWidth={3} /> : step.id}
              </div>

              {/* Label */}
              <span
                className={`text-sm font-medium whitespace-nowrap hidden sm:block ${
                  isActive
                    ? "text-gray-900"
                    : isCompleted
                    ? "text-gray-600"
                    : "text-gray-400"
                }`}
              >
                {step.label}
              </span>
            </button>

            {/* Connector */}
            {!isLast && (
              <div className="flex-1 mx-3 h-0.5 rounded-full overflow-hidden min-w-4" style={{ background: "#e2e8f0" }}>
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    background: "#0d9488",
                    width: isCompleted ? "100%" : "0%",
                  }}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
