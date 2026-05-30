"use client";

import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import type { SkillScore } from "@/lib/types";
import { BarChart3 } from "lucide-react";

export default function SkillRadar({ skills }: { skills: SkillScore[] }) {
  if (!Array.isArray(skills) || skills.length === 0) {
    return (
      <div className="flex flex-col h-52 items-center justify-center">
        <BarChart3 className="w-8 h-8 text-border mb-2" />
        <p className="text-muted text-sm">Complete interviews to see your Skill Radar</p>
      </div>
    );
  }

  const data = skills.map((s) => ({
    skill: s.skill_name.split(".").pop() || s.skill_name,
    score: s.score,
    fullMark: 100,
  }));

  return (
    <ResponsiveContainer width="100%" height={280}>
      <RadarChart data={data}>
        <PolarGrid stroke="var(--border)" strokeDasharray="3 3" />
        <PolarAngleAxis
          dataKey="skill"
          tick={{ fontSize: 11, fill: "var(--muted)" }}
        />
        <PolarRadiusAxis
          angle={30}
          domain={[0, 100]}
          tick={{ fontSize: 9, fill: "var(--muted-light)" }}
          axisLine={false}
        />
        <Tooltip
          contentStyle={{
            background: "var(--card)",
            border: "1px solid var(--border)",
            borderRadius: "8px",
            fontSize: "12px",
            boxShadow: "var(--shadow-md)",
          }}
        />
        <Radar
          name="Score"
          dataKey="score"
          stroke="var(--primary)"
          fill="var(--primary)"
          fillOpacity={0.15}
          strokeWidth={2}
        />
      </RadarChart>
    </ResponsiveContainer>
  );
}
