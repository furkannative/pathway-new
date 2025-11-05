'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Link from 'next/link';

export default function SignupPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Signup logic here
    console.log('Signup:', formData);
    // Redirect to onboarding, then dashboard
    window.location.href = '/onboarding';
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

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
            Discover your career path with AI
          </h1>
          <p className="text-white/90 text-sm leading-relaxed mb-8 max-w-sm mx-auto">
            Get started now and receive personalized career recommendations based on your skills. Upload your CV, analyze it, and find your ideal career path.
          </p>

          {/* Feature Card */}
          <div className="bg-white rounded-xl p-5 shadow-xl max-w-xs mx-auto">
            <h3 className="font-bold text-gray-900 mb-3 text-base">Expected Results</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-purple-500 rounded-full flex-shrink-0"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">CV Analysis</p>
                  <p className="text-xs text-gray-600">AI Analysis • 2 minutes</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-orange-500 rounded-full flex-shrink-0"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">Career Recommendations</p>
                  <p className="text-xs text-gray-600">6 Career Paths • Customizable</p>
                </div>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-600">Success Rate</span>
                <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">95%+ Satisfaction</span>
              </div>
            </div>
          </div>
        </div>

        {/* Progress Indicator */}
        <div className="relative z-10 flex gap-2">
          {[1, 2, 3, 4, 5].map((step) => (
            <div
              key={step}
              className={`h-1 flex-1 rounded-full ${
                step === 2 ? 'bg-white' : 'bg-white/30'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Right Column - Form */}
      <div className="flex-1 lg:w-3/5 flex flex-col justify-center items-center bg-white p-6 lg:p-8">
        <div className="w-full max-w-sm">
          <h2 className="text-2xl font-bold text-gray-900 mb-1">Sign Up</h2>
          <p className="text-sm text-gray-600 mb-6">Create an account and start your career journey</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name Field */}
            <div>
              <Label htmlFor="name" className="text-sm font-semibold text-gray-900 mb-2 block">
                Full Name
              </Label>
              <Input
                id="name"
                name="name"
                type="text"
                placeholder="Your Full Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full h-10 border-gray-300 focus:border-purple-600 focus:ring-purple-600"
                required
              />
            </div>

            {/* Email Field */}
            <div>
              <Label htmlFor="email" className="text-sm font-semibold text-gray-900 mb-2 block">
                Email Address
              </Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="example@email.com"
                value={formData.email}
                onChange={handleChange}
                className="w-full h-10 border-gray-300 focus:border-purple-600 focus:ring-purple-600"
                required
              />
            </div>

            {/* Password Field */}
            <div>
              <Label htmlFor="password" className="text-sm font-semibold text-gray-900 mb-2 block">
                Password
              </Label>
              <Input
                id="password"
                name="password"
                type="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
                className="w-full h-10 border-gray-300 focus:border-purple-600 focus:ring-purple-600"
                required
              />
              <p className="text-xs text-gray-500 mt-2">Must be at least 8 characters, include one uppercase letter and one number</p>
            </div>

            {/* Confirm Password Field */}
            <div>
              <Label htmlFor="confirmPassword" className="text-sm font-semibold text-gray-900 mb-2 block">
                Confirm Password
              </Label>
              <Input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                placeholder="••••••••"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="w-full h-10 border-gray-300 focus:border-purple-600 focus:ring-purple-600"
                required
              />
            </div>

            {/* Terms and Conditions */}
            <div className="flex items-start gap-2">
              <input
                type="checkbox"
                id="terms"
                className="w-4 h-4 mt-1 text-purple-600 border-gray-300 rounded focus:ring-purple-600"
                required
              />
              <label htmlFor="terms" className="text-sm text-gray-600">
                I accept the{' '}
                <Link href="/terms" className="text-purple-600 hover:text-purple-700">Terms of Service</Link>
                {' '}and{' '}
                <Link href="/privacy" className="text-purple-600 hover:text-purple-700">Privacy Policy</Link>
              </label>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full h-10 bg-purple-600 hover:bg-purple-700 text-white font-medium text-sm rounded-lg shadow-sm"
            >
              Sign Up →
            </Button>
          </form>

          {/* Login Link */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Already have an account?{' '}
              <Link href="/login" className="text-purple-600 hover:text-purple-700 font-medium">
                Log In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
