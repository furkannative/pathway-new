'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import SideModal from './SideModal';

interface ExploreModalProps {
  isOpen: boolean;
  onCloseAction: () => void;
}

export default function ExploreModal({ isOpen, onCloseAction }: ExploreModalProps) {
  return (
    <SideModal 
      isOpen={isOpen} 
      onCloseAction={onCloseAction} 
      title="Explore" 
      color="bg-blue-50"
    >
      <div className="space-y-6">
        <p className="text-gray-600">
          Check out the demo org chart and get to know Pingboard.
        </p>
        
        <div className="bg-white rounded-lg p-5 shadow-sm border border-blue-100">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center text-blue-600 text-xl shadow-sm">
              📊
            </div>
            <div>
              <h3 className="font-medium">Organization Chart</h3>
              <p className="text-sm text-gray-500">Visualize your company structure</p>
            </div>
          </div>
          
          <div className="aspect-video relative bg-gray-100 rounded-md overflow-hidden mb-4 shadow-sm">
            <Image 
              src="/org-chart-preview.png" 
              alt="Organization Chart Preview"
              fill
              className="object-cover"
            />
          </div>
          
          <Button className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-medium transition-all shadow-sm">
            View Demo Org Chart
          </Button>
        </div>
        
        <div className="bg-white rounded-lg p-5 shadow-sm border border-blue-100">
          <h3 className="font-medium mb-3">Key Features</h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center text-green-600 mt-0.5 shadow-sm">
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </div>
              <span className="text-sm">Interactive org chart visualization</span>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center text-green-600 mt-0.5 shadow-sm">
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </div>
              <span className="text-sm">Employee profiles with detailed information</span>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center text-green-600 mt-0.5 shadow-sm">
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </div>
              <span className="text-sm">Search and filter capabilities</span>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center text-green-600 mt-0.5 shadow-sm">
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </div>
              <span className="text-sm">Team and department views</span>
            </li>
          </ul>
        </div>
        
        <div className="bg-white rounded-lg p-5 shadow-sm border border-blue-100">
          <h3 className="font-medium mb-3">Getting Started</h3>
          <p className="text-sm text-gray-600 mb-4">
            Follow these steps to get the most out of your Pingboard experience:
          </p>
          <ol className="space-y-3 list-decimal pl-5 text-sm text-gray-600">
            <li className="pl-1">Explore the demo org chart</li>
            <li className="pl-1">Customize your company settings</li>
            <li className="pl-1">Add your team members</li>
            <li className="pl-1">Set up departments and reporting structure</li>
          </ol>
        </div>
      </div>
    </SideModal>
  );
}
