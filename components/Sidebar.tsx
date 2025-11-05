'use client';

import { usePathname, useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';

const menuItems = [
  { name: 'Welcome Center', href: '/', icon: '👋' },
  { name: 'CV Upload', href: '/cv-upload', icon: '📄' },
  { name: 'Career Path', href: '/career-path', icon: '🛣️' },
  { name: 'Training Plan', href: '/training-plan', icon: '📚' },
  { name: 'Dashboard', href: '/dashboard', icon: '💰' },
  { name: 'Skills', href: '/skills', icon: '💻' },
];

// Development Plan tabs
const developmentPlanTabs = [
  { id: 'general', label: 'General Info', icon: '📄' },
  { id: 'skills', label: 'Skills Development', icon: '🎯' },
  { id: 'assessment', label: 'Assessment', icon: '📝' },
  { id: 'timeline', label: 'Learning Timeline', icon: '⏱️' },
  { id: 'roles', label: 'Career Roles', icon: '👥' },
  { id: 'resources', label: 'Learning Resources', icon: '📚' },
  { id: 'analysis', label: 'Progress Analysis', icon: '📊' }
];

// Dashboard tabs
const dashboardTabs = [
  { id: 'overview', label: 'Overview', icon: '📊' },
  { id: 'people', label: 'People', icon: '👥' },
  { id: 'career-paths', label: 'Career Paths', icon: '🛣️' },
  { id: 'learning', label: 'Learning Progress', icon: '📚' },
  { id: 'skills', label: 'Skills Analysis', icon: '💻' },
  { id: 'activities', label: 'Recent Activities', icon: '🔄' },
  { id: 'recommendations', label: 'Recommendations', icon: '⭐' }
];

export default function Sidebar() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();

  // CV Upload tabs (if needed in future)
  const cvUploadTabs = [
    { id: 'upload', label: 'Upload CV', icon: '📤' },
    { id: 'history', label: 'Upload History', icon: '📋' },
    { id: 'results', label: 'Analysis Results', icon: '📊' }
  ];

  // Determine which tabs to show based on current page
  const getCurrentTabs = () => {
    if (pathname?.startsWith('/development-plan')) {
      return developmentPlanTabs;
    } else if (pathname === '/dashboard' || pathname === '/career-paths') {
      return dashboardTabs;
    } else if (pathname === '/cv-upload') {
      return cvUploadTabs;
    }
    return null;
  };

  const currentTabs = getCurrentTabs();
  const showTabs = currentTabs !== null;
  
  // Get active tab from URL query parameter
  const activeTabFromUrl = searchParams?.get('tab') || (currentTabs && currentTabs[0]?.id) || '';

  const handleTabClick = (tabId: string) => {
    if (pathname?.startsWith('/development-plan')) {
      const currentPathId = searchParams?.get('pathId') || '';
      router.push(`/development-plan?pathId=${currentPathId}&tab=${tabId}`);
    } else if (pathname === '/dashboard' || pathname === '/career-paths') {
      router.push(`/dashboard?tab=${tabId}`);
    } else if (pathname === '/cv-upload') {
      router.push(`/cv-upload?tab=${tabId}`);
    }
  };

  return (
    <div className="h-screen w-[220px] border-r border-gray-200 flex flex-col bg-white shadow-sm">
      {/* Logo */}
      <div className="p-4 border-b border-gray-200">
        <Link href="/dashboard">
          <div className="text-orange-500 font-semibold text-lg cursor-pointer hover:opacity-80 transition-opacity">pathway</div>
        </Link>
      </div>

      {/* Tabs or Navigation */}
      <div className="flex-1 overflow-y-auto py-2">
        {/* Back to Home - Only show on development-plan */}
        {pathname?.startsWith('/development-plan') && (
          <Link href="/dashboard" className="block">
            <div className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer transition-colors border-b border-gray-200 mb-2">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              <span>Back to Home</span>
            </div>
          </Link>
        )}
        
        {showTabs ? (
          <>
            {/* Show tabs for development-plan or dashboard */}
            {currentTabs?.map((tab) => {
              const isActive = activeTabFromUrl === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabClick(tab.id)}
                  className={`w-full flex items-center px-4 py-2 text-sm ${isActive ? 'text-orange-500 bg-orange-50' : 'text-gray-700'} hover:bg-gray-100 cursor-pointer transition-colors`}
                >
                  <span className="mr-3">{tab.icon}</span>
                  <span>{tab.label}</span>
                </button>
              );
            })}
            
            {/* Show CV Upload tabs in dashboard and career-paths */}
            {(pathname === '/dashboard' || pathname === '/career-paths') && (
              <>
                <div className="px-4 py-2 border-t border-gray-200 my-2">
                  <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    CV Upload
                  </div>
                </div>
                {cvUploadTabs.map((tab) => {
                  // Check if we're on CV upload page and this tab is active
                  const isCvUploadPage = pathname?.includes('/cv-upload') || false;
                  const cvActiveTab = isCvUploadPage ? (searchParams?.get('tab') || 'upload') : '';
                  const isActive = isCvUploadPage && cvActiveTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => router.push(`/cv-upload?tab=${tab.id}`)}
                      className={`w-full flex items-center px-4 py-2 text-sm ${isActive ? 'text-orange-500 bg-orange-50' : 'text-gray-700'} hover:bg-gray-100 cursor-pointer transition-colors`}
                    >
                      <span className="mr-3">{tab.icon}</span>
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </>
            )}
          </>
        ) : (
          // Show regular navigation for other pages
          menuItems.map((item, index) => {
            const isActive = pathname === item.href;
            return (
              <Link href={item.href} key={index}>
                <div className={`flex items-center px-4 py-2 text-sm ${isActive ? 'text-orange-500' : 'text-gray-700'} hover:bg-gray-100 cursor-pointer`}>
                  <span className="mr-3">{item.icon}</span>
                  <span>{item.name}</span>
                </div>
              </Link>
            );
          })
        )}
      </div>

      {/* User Profile */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center">
          <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center text-xs mr-3">
            FT
          </div>
          <div>
            <div className="text-sm font-medium">Furkan</div>
            <div className="text-xs text-gray-500">Admin</div>
          </div>
        </div>
      </div>
    </div>
  );
}
