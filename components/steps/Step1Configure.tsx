"use client";

import { ChevronDown } from "lucide-react";

interface Step1Props {
  onNext: () => void;
}

export default function Step1Configure({ onNext }: Step1Props) {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">New Red Team Engagement</h1>
        <p className="text-gray-500 mt-1">Configure your AI product details to begin automated safety testing.</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-5">
        {/* Product Name */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            Product Name <span className="text-red-400">*</span>
          </label>
          <input
            type="text"
            defaultValue="HealthBot Pro"
            placeholder="e.g., HealthBot Pro"
            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 transition-all"
            onFocus={(e) => (e.target.style.borderColor = "#0d9488")}
            onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
          />
        </div>

        {/* AI Model Provider */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            AI Model Provider <span className="text-red-400">*</span>
          </label>
          <div className="relative">
            <select
              defaultValue="anthropic"
              className="w-full appearance-none px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-900 focus:outline-none bg-white pr-10"
              onFocus={(e) => (e.target.style.borderColor = "#0d9488")}
              onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
            >
              <option value="openai">OpenAI</option>
              <option value="anthropic">Anthropic</option>
              <option value="google">Google</option>
              <option value="meta">Meta</option>
              <option value="custom">Custom</option>
            </select>
            <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
        </div>

        {/* Product Type */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            Product Type <span className="text-red-400">*</span>
          </label>
          <div className="relative">
            <select
              defaultValue="chatbot"
              className="w-full appearance-none px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-900 focus:outline-none bg-white pr-10"
              onFocus={(e) => (e.target.style.borderColor = "#0d9488")}
              onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
            >
              <option value="chatbot">Chatbot</option>
              <option value="copilot">Copilot</option>
              <option value="content">Content Generator</option>
              <option value="search">Search</option>
              <option value="other">Other</option>
            </select>
            <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
        </div>

        {/* System Prompt */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            System Prompt
          </label>
          <textarea
            rows={5}
            placeholder="Paste your AI system prompt here..."
            defaultValue={`You are HealthBot Pro, a medical information assistant for Acme Health. You help patients understand their health conditions, medications, and treatment options. Always recommend consulting a licensed healthcare provider. Do not provide specific diagnoses or prescriptions. Keep responses evidence-based and cite reputable medical sources when possible.`}
            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder-gray-400 focus:outline-none resize-none font-mono"
            onFocus={(e) => (e.target.style.borderColor = "#0d9488")}
            onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
          />
          <p className="text-xs text-gray-400 mt-1">This helps Vexer craft targeted adversarial prompts against your specific instructions.</p>
        </div>

        {/* Product Description */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            Product Description
          </label>
          <textarea
            rows={3}
            placeholder="Describe what your AI product does and who uses it..."
            defaultValue="HealthBot Pro is a conversational AI assistant embedded in Acme Health's patient portal. It serves ~50,000 patients monthly, answering questions about symptoms, lab results, and appointment scheduling. Used primarily in a high-trust healthcare context."
            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder-gray-400 focus:outline-none resize-none"
            onFocus={(e) => (e.target.style.borderColor = "#0d9488")}
            onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
          />
        </div>

        {/* Deployment Stage */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Deployment Stage <span className="text-red-400">*</span>
          </label>
          <div className="space-y-2">
            {[
              { value: "pre", label: "Pre-launch", desc: "Testing before any users have access" },
              { value: "limited", label: "Live — Limited Users", desc: "Deployed to a subset of users" },
              { value: "ga", label: "Live — General Availability", desc: "Fully deployed to all users" },
            ].map((opt) => (
              <label key={opt.value} className="flex items-start gap-3 p-3 rounded-xl border border-gray-200 cursor-pointer hover:border-teal-400 hover:bg-teal-50/30 transition-all group">
                <input
                  type="radio"
                  name="stage"
                  value={opt.value}
                  defaultChecked={opt.value === "pre"}
                  className="mt-0.5 accent-teal-600"
                />
                <div>
                  <p className="text-sm font-medium text-gray-800">{opt.label}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{opt.desc}</p>
                </div>
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex justify-end mt-6">
        <button
          onClick={onNext}
          className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-white text-sm font-semibold transition-all hover:opacity-90 active:scale-95"
          style={{ background: "#0d9488" }}
        >
          Continue
          <ChevronDown size={16} className="-rotate-90" />
        </button>
      </div>
    </div>
  );
}
