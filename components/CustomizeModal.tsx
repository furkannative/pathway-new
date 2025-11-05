'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import SideModal from './SideModal';

interface CustomizeModalProps {
  isOpen: boolean;
  onCloseAction: () => void;
}

export default function CustomizeModal({ isOpen, onCloseAction }: CustomizeModalProps) {
  return (
    <SideModal 
      isOpen={isOpen} 
      onCloseAction={onCloseAction} 
      title="Customize" 
      color="bg-purple-50"
    >
      <div className="space-y-6">
        <h2 className="text-xl font-semibold">Update Company Settings</h2>
        
        <div className="bg-white rounded-lg p-5 shadow-sm border border-purple-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-100 to-purple-200 rounded-full flex items-center justify-center text-purple-600 shadow-sm">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="3"></circle>
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
              </svg>
            </div>
            <div>
              <h3 className="font-medium">Edit your profile cards, date, and email preferences.</h3>
            </div>
          </div>
          
          <Button 
            asChild
            className="w-full bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white font-medium transition-all shadow-sm"
          >
            <Link href="/customize">
              Go to Account Settings
            </Link>
          </Button>
        </div>
        
        <div className="bg-white rounded-lg p-5 shadow-sm border border-purple-100">
          <h2 className="text-lg font-medium mb-3">Customize Company Hub</h2>
          
          <div className="flex items-start gap-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center text-blue-600 shadow-sm">
              🏢
            </div>
            <div>
              <p className="text-sm text-gray-600">
                Your company page is the go-to place for links, holidays, mission, vision, and more!
              </p>
            </div>
          </div>
          
          <Button 
            variant="outline" 
            className="w-full border-purple-200 text-purple-700 hover:bg-purple-50 transition-colors"
          >
            Manage Company Page
          </Button>
        </div>
        
        <div className="bg-white rounded-lg p-5 shadow-sm border border-purple-100">
          <h3 className="font-medium mb-3">More Customization Options</h3>
          <ul className="space-y-4">
            <li className="flex items-center gap-3 p-2 hover:bg-purple-50 rounded-md transition-colors cursor-pointer">
              <div className="w-9 h-9 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center text-blue-600 shadow-sm">
                📅
              </div>
              <span className="text-sm font-medium">Calendar Settings</span>
            </li>
            <li className="flex items-center gap-3 p-2 hover:bg-purple-50 rounded-md transition-colors cursor-pointer">
              <div className="w-9 h-9 bg-gradient-to-br from-yellow-100 to-yellow-200 rounded-full flex items-center justify-center text-yellow-600 shadow-sm">
                🎨
              </div>
              <span className="text-sm font-medium">Theme & Branding</span>
            </li>
            <li className="flex items-center gap-3 p-2 hover:bg-purple-50 rounded-md transition-colors cursor-pointer">
              <div className="w-9 h-9 bg-gradient-to-br from-red-100 to-red-200 rounded-full flex items-center justify-center text-red-600 shadow-sm">
                🔔
              </div>
              <span className="text-sm font-medium">Notification Preferences</span>
            </li>
          </ul>
        </div>
      </div>
    </SideModal>
  );
}
