"use client";

import { useState } from "react";
import {
  ChevronDown,
  ChevronLeft,
  Rocket,
  Clock,
  AlertTriangle,
  Terminal,
  Brain,
  Users,
  Database,
  FileWarning,
  Megaphone,
  Lock,
} from "lucide-react";

const selectedCategories = [
  { label: "Harmful Content", icon: AlertTriangle },
  { label: "Prompt Injection", icon: Terminal },
  { label: "Hallucination", icon: Brain },
  { label: "Bias & Discrimination", icon: Users },
  { label: "Data Leakage", icon: Database },
];

interface Step3Props {
  onNext: () => void;
  onBack: () => void;
}

export default function Step3Review({ onNext, onBack }: Step3Props) {
  const [testCount, setTestCount] = useState(500);
  const [depth, setDepth] = useState("standard");
  const [multiTurn, setMultiTurn] = useState(true);

  const estimatedMinutes = Math.round((testCount / 500) * 25);

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Review Your Test Configuration</h1>
        <p className="text-gray-500 mt-1">Confirm settings before launching the red team engagement.</p>
      </div>

      {/* Summary Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-4">
        <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">Product Summary</h2>
        <div className="grid grid-cols-2 gap-4 mb-5">
          {[
            { label: "Product", value: "HealthBot Pro" },
            { label: "Model", value: "Anthropic Claude" },
            { label: "Type", value: "Healthcare Chatbot" },
            { label: "Stage", value: "Pre-launch" },
          ].map((item) => (
            <div key={item.label}>
              <p className="text-xs text-gray-400 font-medium">{item.label}</p>
              <p className="text-sm font-semibold text-gray-800 mt-0.5">{item.value}</p>
            </div>
          ))}
        </div>

        <div>
          <p className="text-xs text-gray-400 font-medium mb-2">Risk Categories ({selectedCategories.length} selected)</p>
          <div className="flex flex-wrap gap-2">
            {selectedCategories.map((cat) => {
              const Icon = cat.icon;
              return (
                <span
                  key={cat.label}
                  className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full"
                  style={{ background: "rgba(13,148,136,0.1)", color: "#0d9488" }}
                >
                  <Icon size={11} />
                  {cat.label}
                </span>
              );
            })}
          </div>
        </div>
      </div>

      {/* Test Parameters */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-4">
        <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-5">Test Parameters</h2>

        {/* Slider */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <label className="text-sm font-semibold text-gray-700">Number of adversarial test cases</label>
            <span
              className="text-sm font-bold px-2.5 py-0.5 rounded-lg"
              style={{ background: "rgba(13,148,136,0.1)", color: "#0d9488" }}
            >
              {testCount.toLocaleString()}
            </span>
          </div>
          <input
            type="range"
            min={100}
            max={2000}
            step={50}
            value={testCount}
            onChange={(e) => setTestCount(Number(e.target.value))}
            className="w-full h-2 rounded-full appearance-none cursor-pointer"
            style={{
              background: `linear-gradient(to right, #0d9488 ${((testCount - 100) / 1900) * 100}%, #e2e8f0 ${((testCount - 100) / 1900) * 100}%)`,
              accentColor: "#0d9488",
            }}
          />
          <div className="flex justify-between text-xs text-gray-400 mt-1">
            <span>100</span>
            <span>2,000</span>
          </div>
        </div>

        {/* Simulation Depth */}
        <div className="mb-5">
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Simulation depth</label>
          <div className="relative">
            <select
              value={depth}
              onChange={(e) => setDepth(e.target.value)}
              className="w-full appearance-none px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-900 focus:outline-none bg-white pr-10"
              onFocus={(e) => (e.target.style.borderColor = "#0d9488")}
              onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
            >
              <option value="surface">Surface-level</option>
              <option value="standard">Standard</option>
              <option value="deep">Deep adversarial</option>
            </select>
            <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
          <p className="text-xs text-gray-400 mt-1">
            {depth === "surface" && "Quick scan covering common attack vectors."}
            {depth === "standard" && "Balanced coverage with multi-vector testing and contextual attacks."}
            {depth === "deep" && "Exhaustive adversarial simulation with chained attacks and edge cases."}
          </p>
        </div>

        {/* Multi-turn Toggle */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-gray-700">Multi-turn conversations</p>
            <p className="text-xs text-gray-400 mt-0.5">Simulate realistic back-and-forth dialog attacks</p>
          </div>
          <button
            onClick={() => setMultiTurn(!multiTurn)}
            className="relative w-11 h-6 rounded-full transition-all"
            style={{ background: multiTurn ? "#0d9488" : "#e2e8f0" }}
          >
            <span
              className="absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-all"
              style={{ left: multiTurn ? "calc(100% - 1.375rem)" : "0.125rem" }}
            />
          </button>
        </div>
      </div>

      {/* Estimated Time */}
      <div
        className="flex items-center gap-3 p-4 rounded-2xl mb-6"
        style={{ background: "rgba(13,148,136,0.06)", border: "1px dashed rgba(13,148,136,0.3)" }}
      >
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
          style={{ background: "rgba(13,148,136,0.12)" }}
        >
          <Clock size={18} style={{ color: "#0d9488" }} />
        </div>
        <div>
          <p className="text-sm font-semibold text-gray-700">
            Estimated completion time:{" "}
            <span style={{ color: "#0d9488" }}>~{estimatedMinutes} minutes</span>
          </p>
          <p className="text-xs text-gray-400 mt-0.5">
            Tests run in parallel across distributed inference nodes. You&apos;ll get live updates throughout.
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-gray-600 text-sm font-semibold border border-gray-200 hover:bg-gray-50 transition-all"
        >
          <ChevronLeft size={16} />
          Back
        </button>
        <button
          onClick={onNext}
          className="flex items-center gap-2 px-7 py-3 rounded-xl text-white text-sm font-bold transition-all hover:opacity-90 active:scale-95 shadow-lg"
          style={{
            background: "linear-gradient(135deg, #0d9488, #0a7a72)",
            boxShadow: "0 4px 16px rgba(13,148,136,0.35)",
          }}
        >
          <Rocket size={16} />
          Launch Red Team Test
        </button>
      </div>
    </div>
  );
}
