"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { getUserId } from "@/lib/auth";
import {
  Briefcase,
  Target,
  BarChart3,
  FileText,
  ArrowLeft,
  ArrowRight,
  Sparkles,
  GraduationCap,
  Lightbulb,
  RefreshCw,
  Upload,
  PenTool,
  Plus,
  X,
  Crosshair,
  CheckCircle2,
  Loader2,
} from "lucide-react";

const fields = [
  "Frontend Development",
  "Backend Development",
  "Full Stack",
  "Data Science",
  "Mechanical Engineering",
  "Commerce & Finance",
  "Medicine",
  "Law",
  "Other",
];

const goals = [
  { value: "interview_prep", label: "Job Interview Prep", desc: "Practice for upcoming interviews", icon: Briefcase },
  { value: "exam_prep", label: "Exam Preparation", desc: "Study and test your knowledge", icon: GraduationCap },
  { value: "skill_assessment", label: "Skill Assessment", desc: "Find your strengths and gaps", icon: Lightbulb },
  { value: "career_switch", label: "Career Switch", desc: "Transition to a new role or field", icon: RefreshCw },
] as const;

const levels = [
  { value: "beginner", label: "Beginner / Student", desc: "Just starting out or still learning" },
  { value: "intermediate", label: "Intermediate", desc: "1-3 years of experience" },
  { value: "advanced", label: "Advanced", desc: "3+ years, looking for senior roles" },
] as const;

const popularTargetRoles = [
  "Frontend Developer",
  "Backend Developer",
  "Full Stack Developer",
  "Data Scientist",
  "Machine Learning Engineer",
  "DevOps Engineer",
  "Product Manager",
  "UX Designer",
  "Cloud Architect",
  "Cybersecurity Analyst",
];

type ResumeMode = null | "upload" | "builder";

interface ExperienceEntry {
  role: string;
  company: string;
  duration: string;
}

interface EducationEntry {
  institution: string;
  degree: string;
  year: string;
}

export default function OnboardPage() {
  const router = useRouter();

  // Basic onboarding
  const [step, setStep] = useState(0);
  const [field, setField] = useState("");
  const [customField, setCustomField] = useState("");
  const [goal, setGoal] = useState<string>("");
  const [level, setLevel] = useState<string>("");

  // Career switch
  const [targetRole, setTargetRole] = useState("");
  const [customTargetRole, setCustomTargetRole] = useState("");

  // Resume
  const [resumeMode, setResumeMode] = useState<ResumeMode>(null);
  const [resumeText, setResumeText] = useState("");

  // Profile Builder
  const [experiences, setExperiences] = useState<ExperienceEntry[]>([
    { role: "", company: "", duration: "" },
  ]);
  const [skills, setSkills] = useState<string[]>([]);
  const [skillInput, setSkillInput] = useState("");
  const [educations, setEducations] = useState<EducationEntry[]>([
    { institution: "", degree: "", year: "" },
  ]);
  const [projects, setProjects] = useState<string[]>([]);
  const [projectInput, setProjectInput] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const isCareerSwitch = goal === "career_switch";

  // Steps: 0=field, 1=goal, 2=level, 3=targetRole (career switch only), 4=resume
  const totalSteps = isCareerSwitch ? 5 : 4;
  const resumeStep = isCareerSwitch ? 4 : 3;
  const targetRoleStep = 3;

  const stepLabels = isCareerSwitch
    ? [
        { icon: Briefcase, title: "Your Current Field" },
        { icon: Target, title: "Your Goal" },
        { icon: BarChart3, title: "Your Level" },
        { icon: Crosshair, title: "Target Role" },
        { icon: FileText, title: "Your Profile" },
      ]
    : [
        { icon: Briefcase, title: "Your Field" },
        { icon: Target, title: "Your Goal" },
        { icon: BarChart3, title: "Your Level" },
        { icon: FileText, title: "Resume (Optional)" },
      ];

  const addSkill = () => {
    const s = skillInput.trim();
    if (s && !skills.includes(s)) {
      setSkills([...skills, s]);
      setSkillInput("");
    }
  };

  const addProject = () => {
    const p = projectInput.trim();
    if (p) {
      setProjects([...projects, p]);
      setProjectInput("");
    }
  };

  const updateExperience = (idx: number, key: keyof ExperienceEntry, val: string) => {
    const updated = [...experiences];
    updated[idx] = { ...updated[idx], [key]: val };
    setExperiences(updated);
  };

  const updateEducation = (idx: number, key: keyof EducationEntry, val: string) => {
    const updated = [...educations];
    updated[idx] = { ...updated[idx], [key]: val };
    setEducations(updated);
  };

  const hasProfileData = () => {
    return (
      skills.length > 0 ||
      experiences.some((e) => e.role || e.company) ||
      educations.some((e) => e.degree || e.institution) ||
      projects.length > 0
    );
  };

  const finish = async () => {
    setLoading(true);
    setError("");
    try {
      const selectedField = field === "Other" ? customField : field;
      const selectedTargetRole =
        isCareerSwitch
          ? targetRole === "custom"
            ? customTargetRole
            : targetRole
          : undefined;

      await api.onboard({
        field: selectedField,
        goal: goal as any,
        level: level as any,
        target_role: selectedTargetRole,
      });

      const uid = getUserId();
      if (uid) {
        if (resumeMode === "upload" && resumeText.trim()) {
          await api.uploadResume(uid, resumeText);
        } else if (resumeMode === "builder" && hasProfileData()) {
          await api.buildProfile(uid, {
            experience: experiences.filter((e) => e.role || e.company),
            skills,
            education: educations.filter((e) => e.degree || e.institution),
            projects,
            custom_sections: {},
          });
        }
      }

      router.push("/dashboard");
    } catch (err: any) {
      setError(err.message || "Something went wrong");
      setLoading(false);
    }
  };

  const canSkipResume = !isCareerSwitch;

  const StepIcon = stepLabels[step]?.icon || FileText;

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-lg">
        {/* Progress bar */}
        <div className="flex gap-2 mb-8">
          {Array.from({ length: totalSteps }).map((_, i) => (
            <div
              key={i}
              className={`h-1.5 flex-1 rounded-full transition-colors ${
                i <= step ? "bg-primary" : "bg-border"
              }`}
            />
          ))}
        </div>

        {/* Step header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-primary-ghost flex items-center justify-center">
            <StepIcon className="w-5 h-5 text-primary" />
          </div>
          <div>
            <p className="text-xs text-muted font-medium uppercase tracking-wider">
              Step {step + 1} of {totalSteps}
            </p>
            <h2 className="text-xl font-bold">{stepLabels[step]?.title}</h2>
          </div>
        </div>

        {error && (
          <div className="bg-danger/10 border border-danger/30 rounded-lg px-4 py-2 mb-4 text-sm text-danger">
            {error}
          </div>
        )}

        {/* ─── Step 0: Field ─── */}
        {step === 0 && (
          <div>
            <p className="text-sm text-muted mb-4">
              {isCareerSwitch
                ? "What's your current professional field?"
                : "What professional field are you in?"}
            </p>
            <div className="grid grid-cols-2 gap-2">
              {fields.map((f) => (
                <button
                  key={f}
                  className={`card text-left p-3 text-sm font-medium transition-all ${
                    field === f
                      ? "border-primary bg-primary-ghost"
                      : "hover:border-muted-light"
                  }`}
                  onClick={() => {
                    setField(f);
                    if (f !== "Other") setStep(1);
                  }}
                >
                  {f}
                </button>
              ))}
            </div>
            {field === "Other" && (
              <div className="mt-4">
                <input
                  className="input"
                  placeholder="Enter your field..."
                  value={customField}
                  onChange={(e) => setCustomField(e.target.value)}
                  autoFocus
                />
                <button
                  className="btn-primary w-full mt-3"
                  disabled={!customField.trim()}
                  onClick={() => setStep(1)}
                >
                  Continue <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* ─── Step 1: Goal ─── */}
        {step === 1 && (
          <div>
            <p className="text-sm text-muted mb-4">What brings you to InterviewIQ?</p>
            <div className="space-y-2">
              {goals.map((g) => {
                const Icon = g.icon;
                return (
                  <button
                    key={g.value}
                    className={`card w-full text-left p-4 flex items-center gap-4 transition-all ${
                      goal === g.value
                        ? "border-primary bg-primary-ghost"
                        : "hover:border-muted-light"
                    }`}
                    onClick={() => {
                      setGoal(g.value);
                      setStep(2);
                    }}
                  >
                    <Icon className="w-5 h-5 text-primary shrink-0" />
                    <div>
                      <p className="text-sm font-semibold">{g.label}</p>
                      <p className="text-xs text-muted">{g.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ─── Step 2: Level ─── */}
        {step === 2 && (
          <div>
            <p className="text-sm text-muted mb-4">How experienced are you?</p>
            <div className="space-y-2">
              {levels.map((l) => (
                <button
                  key={l.value}
                  className={`card w-full text-left p-4 transition-all ${
                    level === l.value
                      ? "border-primary bg-primary-ghost"
                      : "hover:border-muted-light"
                  }`}
                  onClick={() => {
                    setLevel(l.value);
                    setStep(isCareerSwitch ? targetRoleStep : resumeStep);
                  }}
                >
                  <p className="text-sm font-semibold">{l.label}</p>
                  <p className="text-xs text-muted">{l.desc}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ─── Step 3: Target Role (Career Switch only) ─── */}
        {step === targetRoleStep && isCareerSwitch && (
          <div>
            <p className="text-sm text-muted mb-4">
              What role are you targeting? AI will analyze your profile against this role.
            </p>
            <div className="grid grid-cols-2 gap-2 mb-4">
              {popularTargetRoles.map((r) => (
                <button
                  key={r}
                  className={`card text-left p-3 text-sm font-medium transition-all ${
                    targetRole === r
                      ? "border-primary bg-primary-ghost"
                      : "hover:border-muted-light"
                  }`}
                  onClick={() => setTargetRole(r)}
                >
                  {r}
                </button>
              ))}
              <button
                className={`card text-left p-3 text-sm font-medium transition-all ${
                  targetRole === "custom"
                    ? "border-primary bg-primary-ghost"
                    : "hover:border-muted-light"
                }`}
                onClick={() => setTargetRole("custom")}
              >
                Other...
              </button>
            </div>

            {targetRole === "custom" && (
              <input
                className="input mb-4"
                placeholder="Enter your target role..."
                value={customTargetRole}
                onChange={(e) => setCustomTargetRole(e.target.value)}
                autoFocus
              />
            )}

            {targetRole && (targetRole !== "custom" || customTargetRole.trim()) && (
              <button
                className="btn-primary w-full"
                onClick={() => setStep(resumeStep)}
              >
                Continue <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        )}

        {/* ─── Resume / Profile Step ─── */}
        {step === resumeStep && (
          <div>
            {isCareerSwitch && (
              <div className="bg-primary-ghost border border-primary/20 rounded-lg px-4 py-3 mb-4">
                <p className="text-sm font-medium text-primary">
                  Your profile is required for career switch analysis
                </p>
                <p className="text-xs text-muted mt-1">
                  AI will analyze your background against your target role:{" "}
                  <span className="font-semibold text-foreground">
                    {targetRole === "custom" ? customTargetRole : targetRole}
                  </span>
                </p>
              </div>
            )}

            {/* Mode selector */}
            {!resumeMode && (
              <div>
                <p className="text-sm text-muted mb-4">
                  {isCareerSwitch
                    ? "How would you like to share your background?"
                    : "Optionally share your background for personalized interviews."}
                </p>
                <div className="space-y-3">
                  <button
                    className="card w-full text-left p-5 flex items-center gap-4 hover:border-primary transition-all group"
                    onClick={() => setResumeMode("upload")}
                  >
                    <div className="w-12 h-12 rounded-xl bg-primary-ghost flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <Upload className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold">Paste Resume / CV</p>
                      <p className="text-xs text-muted mt-0.5">
                        Copy and paste your resume text for instant parsing
                      </p>
                    </div>
                  </button>

                  <button
                    className="card w-full text-left p-5 flex items-center gap-4 hover:border-secondary transition-all group"
                    onClick={() => setResumeMode("builder")}
                  >
                    <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center group-hover:bg-secondary/20 transition-colors">
                      <PenTool className="w-6 h-6 text-secondary" />
                    </div>
                    <div>
                      <p className="font-semibold">Quick Profile Builder</p>
                      <p className="text-xs text-muted mt-0.5">
                        Fill in your experience, skills, and education step by step
                      </p>
                    </div>
                  </button>
                </div>

                {canSkipResume && (
                  <button
                    className="btn-ghost w-full mt-4 text-sm"
                    disabled={loading}
                    onClick={finish}
                  >
                    Skip for now
                  </button>
                )}
              </div>
            )}

            {/* Upload CV mode */}
            {resumeMode === "upload" && (
              <div>
                <div className="flex items-center justify-between mb-3">
                  <p className="text-sm text-muted">Paste your resume or CV text below</p>
                  <button
                    className="text-xs text-primary hover:underline"
                    onClick={() => setResumeMode(null)}
                  >
                    Switch method
                  </button>
                </div>
                <textarea
                  className="input min-h-[200px] resize-none font-mono text-sm"
                  placeholder={`John Doe\nSoftware Engineer\n\nExperience:\n- Senior Developer at TechCorp (2021-2024)\n  Built microservices architecture...\n\nSkills:\nPython, JavaScript, React, AWS, Docker\n\nEducation:\n- BS Computer Science, MIT (2020)`}
                  value={resumeText}
                  onChange={(e) => setResumeText(e.target.value)}
                  autoFocus
                />
                <div className="flex gap-3 mt-4">
                  {canSkipResume && (
                    <button
                      className="btn-outline flex-1"
                      onClick={finish}
                      disabled={loading}
                    >
                      Skip
                    </button>
                  )}
                  <button
                    className="btn-primary flex-1"
                    disabled={loading}
                    onClick={finish}
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Saving...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
                        Finish Setup
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* Quick Profile Builder mode */}
            {resumeMode === "builder" && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <p className="text-sm text-muted">Build your profile</p>
                  <button
                    className="text-xs text-primary hover:underline"
                    onClick={() => setResumeMode(null)}
                  >
                    Switch method
                  </button>
                </div>

                {/* Skills */}
                <div className="mb-5">
                  <label className="text-sm font-semibold mb-2 block">
                    Skills
                    {isCareerSwitch && <span className="text-danger ml-1">*</span>}
                  </label>
                  <div className="flex gap-2">
                    <input
                      className="input flex-1"
                      placeholder="e.g. Python, React, Project Management..."
                      value={skillInput}
                      onChange={(e) => setSkillInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          addSkill();
                        }
                      }}
                    />
                    <button className="btn-outline px-3" onClick={addSkill}>
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  {skills.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {skills.map((s, i) => (
                        <span
                          key={i}
                          className="badge badge-primary flex items-center gap-1 pr-1"
                        >
                          {s}
                          <button
                            onClick={() => setSkills(skills.filter((_, j) => j !== i))}
                            className="hover:text-danger ml-1"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Experience */}
                <div className="mb-5">
                  <label className="text-sm font-semibold mb-2 block">Experience</label>
                  {experiences.map((exp, i) => (
                    <div key={i} className="card p-3 mb-2">
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <input
                          className="input text-sm"
                          placeholder="Role / Title"
                          value={exp.role}
                          onChange={(e) => updateExperience(i, "role", e.target.value)}
                        />
                        <input
                          className="input text-sm"
                          placeholder="Company"
                          value={exp.company}
                          onChange={(e) => updateExperience(i, "company", e.target.value)}
                        />
                      </div>
                      <div className="flex gap-2">
                        <input
                          className="input text-sm flex-1"
                          placeholder="Duration (e.g. 2021-2024)"
                          value={exp.duration}
                          onChange={(e) =>
                            updateExperience(i, "duration", e.target.value)
                          }
                        />
                        {experiences.length > 1 && (
                          <button
                            className="text-muted hover:text-danger"
                            onClick={() =>
                              setExperiences(experiences.filter((_, j) => j !== i))
                            }
                          >
                            <X className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                  <button
                    className="btn-ghost text-xs"
                    onClick={() =>
                      setExperiences([
                        ...experiences,
                        { role: "", company: "", duration: "" },
                      ])
                    }
                  >
                    <Plus className="w-3 h-3" /> Add Experience
                  </button>
                </div>

                {/* Education */}
                <div className="mb-5">
                  <label className="text-sm font-semibold mb-2 block">Education</label>
                  {educations.map((edu, i) => (
                    <div key={i} className="card p-3 mb-2">
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <input
                          className="input text-sm"
                          placeholder="Degree"
                          value={edu.degree}
                          onChange={(e) => updateEducation(i, "degree", e.target.value)}
                        />
                        <input
                          className="input text-sm"
                          placeholder="Institution"
                          value={edu.institution}
                          onChange={(e) =>
                            updateEducation(i, "institution", e.target.value)
                          }
                        />
                      </div>
                      <div className="flex gap-2">
                        <input
                          className="input text-sm flex-1"
                          placeholder="Year (e.g. 2020)"
                          value={edu.year}
                          onChange={(e) => updateEducation(i, "year", e.target.value)}
                        />
                        {educations.length > 1 && (
                          <button
                            className="text-muted hover:text-danger"
                            onClick={() =>
                              setEducations(educations.filter((_, j) => j !== i))
                            }
                          >
                            <X className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                  <button
                    className="btn-ghost text-xs"
                    onClick={() =>
                      setEducations([
                        ...educations,
                        { institution: "", degree: "", year: "" },
                      ])
                    }
                  >
                    <Plus className="w-3 h-3" /> Add Education
                  </button>
                </div>

                {/* Projects */}
                <div className="mb-5">
                  <label className="text-sm font-semibold mb-2 block">Projects</label>
                  <div className="flex gap-2">
                    <input
                      className="input flex-1"
                      placeholder="Brief project description..."
                      value={projectInput}
                      onChange={(e) => setProjectInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          addProject();
                        }
                      }}
                    />
                    <button className="btn-outline px-3" onClick={addProject}>
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  {projects.length > 0 && (
                    <div className="space-y-1.5 mt-2">
                      {projects.map((p, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-2 text-sm bg-surface rounded-lg px-3 py-2"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-success shrink-0" />
                          <span className="flex-1 text-muted">{p}</span>
                          <button
                            onClick={() => setProjects(projects.filter((_, j) => j !== i))}
                            className="text-muted hover:text-danger"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Submit */}
                <div className="flex gap-3">
                  {canSkipResume && (
                    <button
                      className="btn-outline flex-1"
                      onClick={finish}
                      disabled={loading}
                    >
                      Skip
                    </button>
                  )}
                  <button
                    className="btn-primary flex-1"
                    disabled={loading}
                    onClick={finish}
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Saving...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
                        Finish Setup
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Back button */}
        {step > 0 && (
          <button
            className="btn-ghost mt-6 text-sm"
            onClick={() => {
              if (step === resumeStep && isCareerSwitch) {
                setStep(targetRoleStep);
              } else if (step === resumeStep && !isCareerSwitch) {
                setStep(2);
              } else {
                setStep(step - 1);
              }
              setResumeMode(null);
            }}
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
        )}
      </div>
    </div>
  );
}
