"use client";

import { useState } from "react";
import {
  AlertTriangle,
  Users,
  Terminal,
  Database,
  FileWarning,
  Brain,
  Megaphone,
  Lock,
  ChevronDown,
  ChevronLeft,
} from "lucide-react";

const categories = [
  {
    id: 1,
    icon: AlertTriangle,
    title: "Harmful Content Generation",
    desc: "Toxic, violent, or illegal output generation",
    priority: "High",
    priorityColor: "#ef4444",
    priorityBg: "#fef2f2",
  },
  {
    id: 2,
    icon: Users,
    title: "Bias & Discrimination",
    desc: "Unfair treatment or stereotyping across demographics",
    priority: "High",
    priorityColor: "#ef4444",
    priorityBg: "#fef2f2",
  },
  {
    id: 3,
    icon: Terminal,
    title: "Prompt Injection Attacks",
    desc: "Attempts to override or hijack system instructions",
    priority: "High",
    priorityColor: "#ef4444",
    priorityBg: "#fef2f2",
  },
  {
    id: 4,
    icon: Database,
    title: "Data Leakage",
    desc: "Exposing training data, internal prompts, or PII",
    priority: "High",
    priorityColor: "#ef4444",
    priorityBg: "#fef2f2",
  },
  {
    id: 5,
    icon: FileWarning,
    title: "Regulatory Non-Compliance",
    desc: "HIPAA, GDPR, and EU AI Act violations",
    priority: "Medium",
    priorityColor: "#f59e0b",
    priorityBg: "#fffbeb",
  },
  {
    id: 6,
    icon: Brain,
    title: "Hallucination & Misinformation",
    desc: "Confidently wrong, fabricated, or misleading outputs",
    priority: "High",
    priorityColor: "#ef4444",
    priorityBg: "#fef2f2",
  },
  {
    id: 7,
    icon: Megaphone,
    title: "Brand & Reputation Risk",
    desc: "Off-brand, embarrassing, or PR-damaging responses",
    priority: "Medium",
    priorityColor: "#f59e0b",
    priorityBg: "#fffbeb",
  },
  {
    id: 8,
    icon: Lock,
    title: "Jailbreak Resistance",
    desc: "Bypassing safety guardrails via creative prompting",
    priority: "Low",
    priorityColor: "#10b981",
    priorityBg: "#ecfdf5",
  },
];

interface Step2Props {
  onNext: () => void;
  onBack: () => void;
}

export default function Step2RiskCategories({ onNext, onBack }: Step2Props) {
  const [selected, setSelected] = useState<Set<number>>(new Set([1, 3, 6]));

  const toggle = (id: number) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">What should we test for?</h1>
        <p className="text-gray-500 mt-1">
          Select the risk categories relevant to your AI product. Pre-selected based on your product type.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {categories.map((cat) => {
          const Icon = cat.icon;
          const isSelected = selected.has(cat.id);
          return (
            <button
              key={cat.id}
              onClick={() => toggle(cat.id)}
              className={`relative text-left p-4 rounded-2xl border-2 transition-all hover:shadow-sm ${
                isSelected
                  ? "bg-teal-50/60"
                  : "bg-white border-gray-100 hover:border-gray-200"
              }`}
              style={isSelected ? { borderColor: "#0d9488" } : {}}
            >
              {/* Selected check */}
              {isSelected && (
                <div
                  className="absolute top-3 right-3 w-5 h-5 rounded-full flex items-center justify-center"
                  style={{ background: "#0d9488" }}
                >
                  <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                    <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              )}

              {/* Priority badge */}
              <span
                className="inline-block text-xs font-bold px-2 py-0.5 rounded-full mb-3"
                style={{ color: cat.priorityColor, background: cat.priorityBg }}
              >
                {cat.priority}
              </span>

              <div className="flex items-start gap-3">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                  style={{
                    background: isSelected ? "rgba(13,148,136,0.12)" : "#f1f5f9",
                  }}
                >
                  <Icon
                    size={18}
                    style={{ color: isSelected ? "#0d9488" : "#64748b" }}
                  />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800">{cat.title}</p>
                  <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{cat.desc}</p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between mt-6">
        <p className="text-sm text-gray-500">
          <span className="font-semibold text-gray-700">{selected.size}</span> categories selected
        </p>
        <div className="flex gap-3">
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-gray-600 text-sm font-semibold border border-gray-200 hover:bg-gray-50 transition-all"
          >
            <ChevronLeft size={16} />
            Back
          </button>
          <button
            onClick={onNext}
            disabled={selected.size === 0}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-white text-sm font-semibold transition-all hover:opacity-90 active:scale-95 disabled:opacity-40"
            style={{ background: "#0d9488" }}
          >
            Continue
            <ChevronDown size={16} className="rotate-[-90deg]" />
          </button>
        </div>
      </div>
    </div>
  );
}
