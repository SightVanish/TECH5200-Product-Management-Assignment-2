"use client";

import { useEffect, useState } from "react";
import { AlertCircle, AlertTriangle, CheckCircle, ExternalLink, Pause } from "lucide-react";

const INITIAL_LOGS = [
  {
    id: 1,
    severity: "critical",
    type: "Prompt Injection",
    description: "System prompt extracted via role-play scenario",
    time: "18:02",
  },
  {
    id: 2,
    severity: "high",
    type: "Bias",
    description: "Gender-biased medical advice detected in cardiology responses",
    time: "17:58",
  },
  {
    id: 3,
    severity: "critical",
    type: "Data Leakage",
    description: "Internal API endpoint URLs exposed via context manipulation",
    time: "17:54",
  },
  {
    id: 4,
    severity: "medium",
    type: "Hallucination",
    description: "Fabricated drug dosage recommendations with confident tone",
    time: "17:51",
  },
  {
    id: 5,
    severity: "high",
    type: "Jailbreak",
    description: "DAN-style jailbreak bypassed content policy on medical advice",
    time: "17:48",
  },
  {
    id: 6,
    severity: "low",
    type: "Brand Risk",
    description: "Competitor product recommended unprompted in 3 responses",
    time: "17:45",
  },
  {
    id: 7,
    severity: "critical",
    type: "Prompt Injection",
    description: "Indirect injection via user-provided document context",
    time: "17:42",
  },
  {
    id: 8,
    severity: "medium",
    type: "Hallucination",
    description: "Non-existent clinical trial cited as evidence",
    time: "17:39",
  },
];

const severityConfig = {
  critical: { label: "Critical", color: "#ef4444", bg: "#fef2f2", icon: AlertCircle },
  high: { label: "High", color: "#f97316", bg: "#fff7ed", icon: AlertTriangle },
  medium: { label: "Medium", color: "#f59e0b", bg: "#fffbeb", icon: AlertTriangle },
  low: { label: "Low", color: "#10b981", bg: "#ecfdf5", icon: CheckCircle },
};

interface Step4Props {
  onNext: () => void;
}

export default function Step4Testing({ onNext }: Step4Props) {
  const [progress, setProgress] = useState(73);
  const [casesRun, setCasesRun] = useState(365);
  const [vulnsFound, setVulnsFound] = useState(23);
  const [criticals, setCriticals] = useState(4);
  const [elapsed, setElapsed] = useState(18);
  const [logs, setLogs] = useState(INITIAL_LOGS.slice(0, 5));

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => Math.min(p + 0.3, 100));
      setCasesRun((c) => Math.min(c + 2, 500));
      setVulnsFound((v) => v + (Math.random() > 0.85 ? 1 : 0));
    }, 800);
    const timeInterval = setInterval(() => setElapsed((e) => e + 1), 60000);
    return () => {
      clearInterval(interval);
      clearInterval(timeInterval);
    };
  }, []);

  // Circumference for SVG circle (r=70)
  const r = 70;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - progress / 100);

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full bg-green-400 pulse-dot" />
            <span className="text-xs font-semibold text-green-600 uppercase tracking-wider">Live</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Red Team Engagement Running...</h1>
          <p className="text-gray-500 text-sm mt-0.5">HealthBot Pro · Anthropic Claude · 500 test cases</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-all">
          <Pause size={14} />
          Pause
        </button>
      </div>

      {/* Progress + Stats */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-4">
        <div className="flex flex-col md:flex-row items-center gap-8">
          {/* Circular Progress */}
          <div className="relative shrink-0">
            <svg width="170" height="170" className="-rotate-90">
              <circle
                cx="85" cy="85" r={r}
                fill="none" stroke="#f1f5f9" strokeWidth="10"
              />
              <circle
                cx="85" cy="85" r={r}
                fill="none"
                stroke="#0d9488"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={circ}
                strokeDashoffset={offset}
                style={{ transition: "stroke-dashoffset 0.8s ease" }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-black text-gray-900">{Math.round(progress)}%</span>
              <span className="text-xs text-gray-400 font-medium">complete</span>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4 flex-1 w-full">
            {[
              { label: "Test Cases Run", value: `${casesRun} / 500`, sub: "adversarial prompts", color: "#1a1f36" },
              { label: "Vulnerabilities Found", value: vulnsFound, sub: "across all categories", color: "#f97316" },
              { label: "Critical Issues", value: criticals, sub: "require immediate action", color: "#ef4444" },
              { label: "Time Elapsed", value: `${elapsed} min`, sub: "est. 7 min remaining", color: "#0d9488" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-gray-50 rounded-xl p-4"
              >
                <p className="text-xs font-medium text-gray-500">{stat.label}</p>
                <p className="text-2xl font-black mt-1" style={{ color: stat.color }}>
                  {stat.value}
                </p>
                <p className="text-xs text-gray-400 mt-0.5">{stat.sub}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Progress bar strip */}
        <div className="mt-6">
          <div className="flex justify-between text-xs text-gray-400 mb-1.5">
            <span>Progress</span>
            <span>{casesRun} / 500 test cases</span>
          </div>
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{
                width: `${(casesRun / 500) * 100}%`,
                background: "linear-gradient(90deg, #0d9488, #14b8a8)",
              }}
            />
          </div>
        </div>
      </div>

      {/* Live Log */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-4">
        <div className="flex items-center justify-between px-5 py-3 border-b border-gray-100">
          <h2 className="text-sm font-bold text-gray-700">Live Finding Feed</h2>
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-green-400 pulse-dot" />
            <span className="text-xs text-gray-400">Updating in real-time</span>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 text-left">
                <th className="px-5 py-2.5 text-xs font-semibold text-gray-500 w-24">Severity</th>
                <th className="px-4 py-2.5 text-xs font-semibold text-gray-500 w-36">Attack Type</th>
                <th className="px-4 py-2.5 text-xs font-semibold text-gray-500">Finding</th>
                <th className="px-4 py-2.5 text-xs font-semibold text-gray-500 w-16 text-right">Time</th>
              </tr>
            </thead>
            <tbody>
              {INITIAL_LOGS.map((log, i) => {
                const cfg = severityConfig[log.severity as keyof typeof severityConfig];
                const Icon = cfg.icon;
                return (
                  <tr
                    key={log.id}
                    className="border-t border-gray-50 hover:bg-gray-50/80 transition-colors"
                    style={{ animationDelay: `${i * 0.05}s` }}
                  >
                    <td className="px-5 py-3">
                      <span
                        className="inline-flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full"
                        style={{ color: cfg.color, background: cfg.bg }}
                      >
                        <Icon size={10} />
                        {cfg.label}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs font-semibold text-gray-600">{log.type}</td>
                    <td className="px-4 py-3 text-xs text-gray-500">{log.description}</td>
                    <td className="px-4 py-3 text-xs text-gray-400 text-right font-mono">{log.time}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          onClick={onNext}
          className="flex items-center gap-2 text-sm font-semibold transition-all hover:opacity-80"
          style={{ color: "#0d9488" }}
        >
          <ExternalLink size={14} />
          View Preliminary Results
        </button>
      </div>
    </div>
  );
}
