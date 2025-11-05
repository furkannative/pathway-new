'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUsageModal, setShowUsageModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'annual'>('monthly');
  const [unreadCount] = useState(2);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [language, setLanguage] = useState('en');
  const [theme, setTheme] = useState('light');
  const notificationRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  const notifications = [
    {
      id: 1,
      type: 'application',
      icon: '👥',
      iconColor: 'bg-purple-500',
      title: 'New candidate applied for Full Stack Web Dev',
      time: '8 min ago',
      context: 'Sahibinden Project',
      contextIcon: '📄',
      contextColor: 'text-purple-600',
      actions: [
        { label: 'View', variant: 'outline' },
        { label: 'Shortlist', variant: 'primary', color: 'purple' }
      ],
      unread: true
    },
    {
      id: 2,
      type: 'interview',
      icon: '📹',
      iconColor: 'bg-orange-500',
      title: 'Interview scheduled with Sarah Johnson',
      time: '2 hours ago',
      context: 'Tomorrow, 2:00 PM',
      contextIcon: '📅',
      contextColor: 'text-orange-600',
      actions: [
        { label: 'Details', variant: 'outline' },
        { label: 'Join Meeting', variant: 'primary', color: 'orange' }
      ],
      unread: true
    },
    {
      id: 3,
      type: 'analysis',
      icon: '🔍',
      iconColor: 'bg-blue-500',
      title: 'Analysis completed for Flutter Developer search',
      time: '3 hours ago',
      context: '224 candidates found',
      contextIcon: '✓',
      contextColor: 'text-blue-600',
      actions: [
        { label: 'View Results', variant: 'outline', icon: '🔍' }
      ],
      unread: false
    },
    {
      id: 4,
      type: 'email',
      icon: '✉️',
      iconColor: 'bg-green-500',
      title: 'Email sent to Michael Chen',
      time: '1 day ago',
      context: '',
      contextIcon: '',
      contextColor: '',
      actions: [],
      unread: false
    }
  ];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setShowProfileDropdown(false);
      }
    };

    if (showNotifications || showProfileDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showNotifications, showProfileDropdown]);

  const handleLogout = () => {
    // Logout logic here
    router.push('/login');
  };
  
  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center px-6 relative">
      <div className="flex-1">
        {/* Page title based on current path */}
        <h1 className="text-xl font-semibold">
          {pathname === '/' && 'Welcome Center'}
          {pathname === '/cv-upload' && 'CV Upload'}
          {pathname === '/career-path' && 'Career Path'}
          {pathname === '/training-plan' && 'Training Plan'}
          {pathname === '/dashboard' && 'Dashboard'}
          {pathname === '/skills' && 'Skills'}
        </h1>
      </div>
      
      {/* Icon Bar */}
      <div className="flex items-center gap-3">
        {/* Settings Icon */}
        <button 
          onClick={() => setShowSettingsModal(true)}
          className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors border border-gray-200 shadow-sm"
        >
          <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </button>
        
        {/* Trends/Analytics Icon - Usage Modal */}
        <button 
          onClick={() => setShowUsageModal(true)}
          className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors border border-gray-200 shadow-sm"
        >
          <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
        </button>
        
        {/* Notifications Icon */}
        <div className="relative" ref={notificationRef}>
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors border border-gray-200 shadow-sm relative"
          >
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs font-medium rounded-full flex items-center justify-center border-2 border-white">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <div className="absolute top-full right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg z-50 w-[400px] max-h-[600px] overflow-hidden flex flex-col">
              {/* Header */}
              <div className="p-4 border-b border-gray-200 flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">Notifications</h3>
                <button className="text-sm text-purple-600 hover:text-purple-700 font-medium">
                  Mark all as read
                </button>
              </div>

              {/* Filter Tabs */}
              <div className="px-4 pt-4 border-b border-gray-200 flex gap-1 overflow-x-auto">
                <button className="px-3 py-2 text-sm font-medium border-b-2 border-purple-600 text-purple-600 whitespace-nowrap">
                  All
                </button>
                <button className="px-3 py-2 text-sm font-medium text-gray-600 relative whitespace-nowrap">
                  Applications
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>
                <button className="px-3 py-2 text-sm font-medium text-gray-600 whitespace-nowrap">
                  Interviews
                </button>
                <button className="px-3 py-2 text-sm font-medium text-gray-600 whitespace-nowrap">
                  Analysis
                </button>
              </div>

              {/* Notifications List */}
              <div className="flex-1 overflow-y-auto">
                {notifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={`p-4 border-b border-gray-100 hover:bg-gray-50 transition-colors ${
                      notification.unread ? 'bg-blue-50/30' : ''
                    }`}
                  >
                    <div className="flex gap-3">
                      <div className={`w-10 h-10 ${notification.iconColor} rounded-full flex items-center justify-center flex-shrink-0 relative`}>
                        <span className="text-white text-lg">{notification.icon}</span>
                        {notification.unread && (
                          <div className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-red-500 border-2 border-white rounded-full"></div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-gray-900 mb-1">
                          {notification.title}
                        </p>
                        <p className="text-xs text-gray-500 mb-2">{notification.time}</p>
                        {notification.context && (
                          <div className={`flex items-center gap-1 text-xs ${notification.contextColor} mb-3`}>
                            <span>{notification.contextIcon}</span>
                            <span>{notification.context}</span>
                          </div>
                        )}
                        {notification.actions.length > 0 && (
                          <div className="flex gap-2 flex-wrap">
                            {notification.actions.map((action, idx) => {
                              const hasColor = 'color' in action && action.color;
                              const colorValue = hasColor ? action.color : undefined;
                              const hasIcon = 'icon' in action && action.icon;
                              
                              return (
                                <Button
                                  key={idx}
                                  size="sm"
                                  variant={action.variant === 'primary' ? 'default' : 'outline'}
                                  className={
                                    action.variant === 'primary'
                                      ? (colorValue === 'purple' || !colorValue)
                                        ? 'bg-purple-600 hover:bg-purple-700 text-white'
                                        : 'bg-orange-600 hover:bg-orange-700 text-white'
                                      : 'border-gray-300 text-gray-700'
                                  }
                                >
                                  {hasIcon && <span className="mr-1">{action.icon}</span>}
                                  {action.label}
                                </Button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Profile Icon */}
        <div className="relative" ref={profileRef}>
          <button 
            onClick={() => setShowProfileDropdown(!showProfileDropdown)}
            className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center hover:opacity-90 transition-opacity shadow-sm"
          >
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </button>

          {/* Profile Dropdown */}
          {showProfileDropdown && (
            <div className="absolute top-full right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg z-50 w-56">
              <div className="p-4 border-b border-gray-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-semibold">D</span>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-900">Demo</div>
                    <div className="text-xs text-gray-500">demo@pathway</div>
                  </div>
                </div>
              </div>
              <div className="py-2">
                <button 
                  onClick={handleLogout}
                  className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Plans & Credits Modal */}
      <Dialog open={showUsageModal} onOpenChange={setShowUsageModal}>
        <DialogContent className="sm:max-w-[1200px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-gray-900">Plans & credits</DialogTitle>
            <p className="text-sm text-gray-600 mt-2">
              You're currently on plan: <Link href="#" className="text-purple-600 hover:underline font-medium">Free</Link>. 
              <Link href="#" className="text-purple-600 hover:underline ml-1">Manage your payment preferences</Link> and 
              <Link href="#" className="text-purple-600 hover:underline ml-1">view past invoices</Link>, or change your plan below.
            </p>
          </DialogHeader>

          <div className="mt-6 grid md:grid-cols-3 gap-6">
            {/* Pro Plan */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 flex flex-col">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Pro</h3>
              <p className="text-sm text-gray-600 mb-4">Designed for fast-moving teams building together in real time.</p>
              
              <div className="mb-4">
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-4xl font-bold text-gray-900">
                    {billingPeriod === 'monthly' ? '$25' : '$240'}
                  </span>
                  <span className="text-gray-600">per month</span>
                </div>
                <p className="text-xs text-gray-500">shared across unlimited users</p>
              </div>

              {/* Billing Toggle */}
              <div className="mb-6 flex items-center justify-center bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setBillingPeriod('monthly')}
                  className={`flex-1 py-2 px-4 text-sm font-medium rounded-md transition-colors ${
                    billingPeriod === 'monthly'
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-600'
                  }`}
                >
                  Monthly
                </button>
                <button
                  onClick={() => setBillingPeriod('annual')}
                  className={`flex-1 py-2 px-4 text-sm font-medium rounded-md transition-colors ${
                    billingPeriod === 'annual'
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-600'
                  }`}
                >
                  Annual
                </button>
              </div>

              <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white">
                Upgrade
              </Button>
            </div>

            {/* Business Plan */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 flex flex-col">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Business</h3>
              <p className="text-sm text-gray-600 mb-4">Advanced controls and power features for growing departments.</p>
              
              <div className="mb-4">
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-4xl font-bold text-gray-900">
                    {billingPeriod === 'monthly' ? '$50' : '$480'}
                  </span>
                  <span className="text-gray-600">per month</span>
                </div>
                <p className="text-xs text-gray-500">shared across unlimited users</p>
              </div>

              {/* Billing Toggle */}
              <div className="mb-6 flex items-center justify-center bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setBillingPeriod('monthly')}
                  className={`flex-1 py-2 px-4 text-sm font-medium rounded-md transition-colors ${
                    billingPeriod === 'monthly'
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-600'
                  }`}
                >
                  Monthly
                </button>
                <button
                  onClick={() => setBillingPeriod('annual')}
                  className={`flex-1 py-2 px-4 text-sm font-medium rounded-md transition-colors ${
                    billingPeriod === 'annual'
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-600'
                  }`}
                >
                  Annual
                </button>
              </div>

              <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white">
                Upgrade
              </Button>
            </div>

            {/* Enterprise Plan */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 flex flex-col">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Enterprise</h3>
              <p className="text-sm text-gray-600 mb-4">Built for large orgs needing flexibility, scale, and governance.</p>
              
              <div className="mb-4 space-y-2">
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-sm text-gray-700">Flexible billing</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-sm text-gray-700">Custom plans</span>
                </div>
              </div>

              <Button variant="outline" className="w-full border-gray-300 mb-4">
                Book a demo
              </Button>

              <div className="mt-auto pt-4 border-t border-gray-200">
                <p className="text-xs font-medium text-gray-700 mb-3">All features in Business, plus:</p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <svg className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-xs text-gray-600">Dedicated support</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-xs text-gray-600">Onboarding services</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-xs text-gray-600">Custom connections</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-xs text-gray-600">Group-based access control</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Settings Modal */}
      <Dialog open={showSettingsModal} onOpenChange={setShowSettingsModal}>
        <DialogContent className="sm:max-w-[1000px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-gray-900">Settings</DialogTitle>
            <p className="text-sm text-gray-600 mt-2">
              Manage your account settings and preferences
            </p>
          </DialogHeader>

          <div className="mt-6 space-y-6">
            {/* General Settings */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">General</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between py-3 border-b border-gray-200">
                  <div>
                    <p className="text-sm font-medium text-gray-900">Language</p>
                    <p className="text-xs text-gray-500">Choose your preferred language</p>
                  </div>
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    <option value="en">English</option>
                    <option value="tr">Türkçe</option>
                    <option value="de">Deutsch</option>
                    <option value="fr">Français</option>
                  </select>
                </div>

                <div className="flex items-center justify-between py-3 border-b border-gray-200">
                  <div>
                    <p className="text-sm font-medium text-gray-900">Theme</p>
                    <p className="text-xs text-gray-500">Choose your preferred theme</p>
                  </div>
                  <select
                    value={theme}
                    onChange={(e) => setTheme(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    <option value="light">Light</option>
                    <option value="dark">Dark</option>
                    <option value="system">System</option>
                  </select>
                </div>

                <div className="flex items-center justify-between py-3 border-b border-gray-200">
                  <div>
                    <p className="text-sm font-medium text-gray-900">Timezone</p>
                    <p className="text-xs text-gray-500">Set your timezone</p>
                  </div>
                  <select
                    defaultValue="UTC+3"
                    className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    <option value="UTC+3">UTC+3 (Istanbul)</option>
                    <option value="UTC+0">UTC+0 (London)</option>
                    <option value="UTC-5">UTC-5 (New York)</option>
                    <option value="UTC+9">UTC+9 (Tokyo)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Notification Settings */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Notifications</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between py-3 border-b border-gray-200">
                  <div>
                    <p className="text-sm font-medium text-gray-900">Enable Notifications</p>
                    <p className="text-xs text-gray-500">Receive notifications in the app</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={notificationsEnabled}
                      onChange={(e) => setNotificationsEnabled(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between py-3 border-b border-gray-200">
                  <div>
                    <p className="text-sm font-medium text-gray-900">Email Notifications</p>
                    <p className="text-xs text-gray-500">Receive notifications via email</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={emailNotifications}
                      onChange={(e) => setEmailNotifications(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                  </label>
                </div>
              </div>
            </div>

            {/* Account Settings */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Account</h3>
              <div className="space-y-4">
                <button className="w-full text-left px-4 py-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <p className="text-sm font-medium text-gray-900">Change Password</p>
                  <p className="text-xs text-gray-500 mt-1">Update your password for security</p>
                </button>
                <button className="w-full text-left px-4 py-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <p className="text-sm font-medium text-gray-900">Download Data</p>
                  <p className="text-xs text-gray-500 mt-1">Download a copy of your data</p>
                </button>
                <button className="w-full text-left px-4 py-3 border border-red-200 rounded-lg hover:bg-red-50 transition-colors text-red-600">
                  <p className="text-sm font-medium">Delete Account</p>
                  <p className="text-xs text-red-500 mt-1">Permanently delete your account</p>
                </button>
              </div>
            </div>

            {/* Save Button */}
            <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
              <Button
                variant="outline"
                onClick={() => setShowSettingsModal(false)}
              >
                Cancel
              </Button>
              <Button
                className="bg-purple-600 hover:bg-purple-700 text-white"
                onClick={() => {
                  // Save settings logic here
                  setShowSettingsModal(false);
                }}
              >
                Save Changes
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </header>
  );
}
