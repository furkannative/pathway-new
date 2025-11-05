'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Link from 'next/link';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Login logic here
    console.log('Login:', { email, password });
    // Redirect to dashboard
    router.push('/dashboard?tab=overview');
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
            Setup is simple, free and fast. Discover career paths based on your skills, create development plans, and reach your goals.
          </p>

          {/* Feature Card */}
          <div className="bg-white rounded-xl p-5 shadow-xl max-w-xs mx-auto">
            <h3 className="font-bold text-gray-900 mb-3 text-base">Career Analysis</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-purple-500 rounded-full flex-shrink-0"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">Frontend Developer</p>
                  <p className="text-xs text-gray-600">AI Analysis • High Compatibility</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-orange-500 rounded-full flex-shrink-0"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">Full Stack Engineer</p>
                  <p className="text-xs text-gray-600">Manual Review • Medium Compatibility</p>
                </div>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-600">AI Match Rate</span>
                <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium">AI: 78%</span>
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
                step === 1 ? 'bg-white' : 'bg-white/30'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Right Column - Form */}
      <div className="flex-1 lg:w-3/5 flex flex-col justify-center items-center bg-white p-8 lg:p-12">
        <div className="w-full max-w-md">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Log In</h2>
          <p className="text-gray-600 mb-8">Log in to your account</p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Demo Credentials Button */}
            <div className="mb-4">
              <button
                type="button"
                onClick={() => {
                  setEmail('demo@pathway.team');
                  setPassword('12345678');
                }}
                className="w-full py-2 px-4 text-sm text-purple-600 hover:text-purple-700 border border-purple-300 hover:border-purple-400 rounded-lg transition-colors bg-purple-50 hover:bg-purple-100"
              >
                Apply - Demo Login Credentials
              </button>
            </div>

            {/* Email Field */}
            <div>
              <Label htmlFor="email" className="text-sm font-semibold text-gray-900 mb-2 block">
                Email Address
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="example@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-12 border-gray-300 focus:border-purple-600 focus:ring-purple-600"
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
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full h-12 border-gray-300 focus:border-purple-600 focus:ring-purple-600"
                required
              />
              <div className="flex justify-between items-center mt-2">
                <div className="flex items-center gap-2">
                  <input type="checkbox" id="remember" className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-600" />
                  <label htmlFor="remember" className="text-sm text-gray-600">Remember me</label>
                </div>
                <Link href="/forgot-password" className="text-sm text-purple-600 hover:text-purple-700 font-medium">
                  Forgot password
                </Link>
              </div>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full h-12 bg-purple-600 hover:bg-purple-700 text-white font-medium text-base rounded-lg shadow-sm"
            >
              Log In →
            </Button>
          </form>

          {/* Sign Up Link */}
          <div className="mt-8 text-center">
            <p className="text-gray-600">
              Don't have an account?{' '}
              <Link href="/signup" className="text-purple-600 hover:text-purple-700 font-medium">
                Sign Up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
