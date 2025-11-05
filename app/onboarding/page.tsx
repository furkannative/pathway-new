'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Link from 'next/link';

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    companySize: '',
    industry: '',
    targetRole: '',
    careerGoal: '',
    experienceLevel: '',
    currentSkills: [] as string[],
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    } else {
      // Final submission
      console.log('Onboarding Complete:', formData);
      // Redirect to dashboard
      window.location.href = '/dashboard';
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSkillToggle = (skill: string) => {
    setFormData({
      ...formData,
      currentSkills: formData.currentSkills.includes(skill)
        ? formData.currentSkills.filter(s => s !== skill)
        : [...formData.currentSkills, skill],
    });
  };

  const companySizes = [
    { value: '1-10', label: '1-10 employees' },
    { value: '11-50', label: '11-50 employees' },
    { value: '51-200', label: '51-200 employees' },
    { value: '201+', label: '201+ employees' },
  ];

  const targetRoles = [
    'Software Engineer',
    'Frontend Developer',
    'Backend Developer',
    'Full Stack Developer',
    'DevOps Engineer',
    'Data Scientist',
    'Product Manager',
    'UI/UX Designer',
    'QA Engineer',
    'Other',
  ];

  const careerGoals = [
    { value: 'promotion', label: 'Get promoted within my current role' },
    { value: 'transition', label: 'Transition to a new career path' },
    { value: 'skills', label: 'Develop new skills and expertise' },
    { value: 'leadership', label: 'Move into a leadership position' },
    { value: 'remote', label: 'Find remote work opportunities' },
  ];

  const experienceLevels = [
    { value: 'entry', label: 'Entry Level (0-2 years)' },
    { value: 'junior', label: 'Junior (2-4 years)' },
    { value: 'mid', label: 'Mid-Level (4-6 years)' },
    { value: 'senior', label: 'Senior (6+ years)' },
  ];

  const commonSkills = [
    'JavaScript',
    'TypeScript',
    'React',
    'Node.js',
    'Python',
    'Java',
    'AWS',
    'Docker',
    'Git',
    'SQL',
    'MongoDB',
    'GraphQL',
  ];

  return (
    <div className="flex h-screen w-full overflow-hidden">
      {/* Left Column - Branding */}
      <div className="hidden lg:flex lg:w-2/5 bg-gradient-to-br from-purple-700 via-purple-600 to-orange-700 p-12 xl:p-16 flex-col justify-between relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-orange-400 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 flex flex-col items-center text-center">
          {/* Logo */}
          <div className="flex items-center gap-3 mb-12">
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="text-white text-xl font-bold">pathway</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-2xl font-bold text-white mb-3 leading-tight">
            {currentStep === 1 && 'Manage tasks with AI and human collaboration'}
            {currentStep === 2 && 'Discover your ideal career path'}
            {currentStep === 3 && 'Personalize your career journey'}
          </h1>
          <p className="text-white/90 text-sm leading-relaxed mb-8 max-w-sm mx-auto">
            {currentStep === 1 && 'Setup is simple, free and fast. Track AI vs human work distribution, calculate costs, and optimize your workflow.'}
            {currentStep === 2 && 'Let us know your career aspirations and we\'ll help you find the perfect path to achieve your goals.'}
            {currentStep === 3 && 'Share your experience level and skills so we can create a personalized development plan just for you.'}
          </p>

          {/* Feature Card */}
          <div className="bg-white rounded-xl p-5 shadow-xl max-w-xs mx-auto">
            {currentStep === 1 && (
              <>
                <h3 className="font-bold text-gray-900 mb-3 text-base">Task Distribution</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-purple-500 rounded-full flex-shrink-0"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">Design System Update</p>
                      <p className="text-xs text-gray-600">AI Agent • $45/task</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-orange-500 rounded-full flex-shrink-0"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">Code Review</p>
                      <p className="text-xs text-gray-600">Human • $120/task</p>
                    </div>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-600">AI Ratio</span>
                    <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium">AI: 64%</span>
                  </div>
                </div>
              </>
            )}
            {currentStep === 2 && (
              <>
                <h3 className="font-bold text-gray-900 mb-3 text-base">Career Insights</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-purple-500 rounded-full flex-shrink-0"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">Career Path Matching</p>
                      <p className="text-xs text-gray-600">AI Analysis • High Accuracy</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-orange-500 rounded-full flex-shrink-0"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">Personalized Plans</p>
                      <p className="text-xs text-gray-600">Custom Development Roadmap</p>
                    </div>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-600">Success Rate</span>
                    <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">95%+</span>
                  </div>
                </div>
              </>
            )}
            {currentStep === 3 && (
              <>
                <h3 className="font-bold text-gray-900 mb-3 text-base">What's Next</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-purple-500 rounded-full flex-shrink-0"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">CV Analysis</p>
                      <p className="text-xs text-gray-600">Upload & Analyze • 2 minutes</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-orange-500 rounded-full flex-shrink-0"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">Development Plan</p>
                      <p className="text-xs text-gray-600">Get Your Custom Roadmap</p>
                    </div>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-600">Ready to Start</span>
                    <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium">Almost There!</span>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Progress Indicator */}
        <div className="relative z-10 flex gap-2">
          {[1, 2, 3].map((step) => (
            <div
              key={step}
              className={`h-1 flex-1 rounded-full ${
                step <= currentStep ? 'bg-white' : 'bg-white/30'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Right Column - Form */}
      <div className="flex-1 lg:w-3/5 flex flex-col justify-center items-center bg-white p-8 lg:p-12">
        <div className="w-full max-w-md">
          {/* Step 1: Company Size */}
          {currentStep === 1 && (
            <>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Company Information</h2>
              <p className="text-gray-600 mb-8">Tell us about your organization</p>

              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Company Size */}
                <div>
                  <Label className="text-sm font-semibold text-gray-900 mb-4 block">
                    Company size
                  </Label>
                  <div className="space-y-3">
                    {companySizes.map((size) => (
                      <label
                        key={size.value}
                        className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all ${
                          formData.companySize === size.value
                            ? 'border-purple-600 bg-purple-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <input
                          type="radio"
                          name="companySize"
                          value={size.value}
                          checked={formData.companySize === size.value}
                          onChange={handleChange}
                          className="w-5 h-5 text-purple-600 border-gray-300 focus:ring-purple-600"
                          required
                        />
                        <span className="ml-3 text-gray-900 font-medium">{size.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Navigation Buttons */}
                <div className="flex justify-between items-center pt-4">
                  <Link href="/signup">
                    <Button
                      type="button"
                      variant="outline"
                      className="border-gray-300 text-gray-700 hover:bg-gray-50"
                    >
                      ← Back
                    </Button>
                  </Link>
                  <Button
                    type="submit"
                    className="bg-purple-600 hover:bg-purple-700 text-white font-medium px-8"
                  >
                    Continue →
                  </Button>
                </div>
              </form>
            </>
          )}

          {/* Step 2: Target Role */}
          {currentStep === 2 && (
            <>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Career Goals</h2>
              <p className="text-gray-600 mb-8">Help us understand your career aspirations</p>

              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Target Role */}
                <div>
                  <Label className="text-sm font-semibold text-gray-900 mb-4 block">
                    What role are you targeting?
                  </Label>
                  <div className="grid grid-cols-2 gap-3">
                    {targetRoles.map((role) => (
                      <label
                        key={role}
                        className={`flex items-center p-3 border-2 rounded-lg cursor-pointer transition-all ${
                          formData.targetRole === role
                            ? 'border-purple-600 bg-purple-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <input
                          type="radio"
                          name="targetRole"
                          value={role}
                          checked={formData.targetRole === role}
                          onChange={handleChange}
                          className="w-4 h-4 text-purple-600 border-gray-300 focus:ring-purple-600"
                          required
                        />
                        <span className="ml-2 text-sm text-gray-900 font-medium">{role}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Navigation Buttons */}
                <div className="flex justify-between items-center pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setCurrentStep(1)}
                    className="border-gray-300 text-gray-700 hover:bg-gray-50"
                  >
                    ← Back
                  </Button>
                  <Button
                    type="submit"
                    className="bg-purple-600 hover:bg-purple-700 text-white font-medium px-8"
                  >
                    Continue →
                  </Button>
                </div>
              </form>
            </>
          )}

          {/* Step 3: Experience Level */}
          {currentStep === 3 && (
            <>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Experience & Skills</h2>
              <p className="text-gray-600 mb-8">Tell us about your current experience level</p>

              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Experience Level */}
                <div>
                  <Label className="text-sm font-semibold text-gray-900 mb-4 block">
                    Experience Level
                  </Label>
                  <div className="space-y-3">
                    {experienceLevels.map((level) => (
                      <label
                        key={level.value}
                        className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all ${
                          formData.experienceLevel === level.value
                            ? 'border-purple-600 bg-purple-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <input
                          type="radio"
                          name="experienceLevel"
                          value={level.value}
                          checked={formData.experienceLevel === level.value}
                          onChange={handleChange}
                          className="w-5 h-5 text-purple-600 border-gray-300 focus:ring-purple-600"
                          required
                        />
                        <span className="ml-3 text-gray-900 font-medium">{level.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Navigation Buttons */}
                <div className="flex justify-between items-center pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setCurrentStep(2)}
                    className="border-gray-300 text-gray-700 hover:bg-gray-50"
                  >
                    ← Back
                  </Button>
                  <Button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-8"
                  >
                    Complete Setup →
                  </Button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
