'use client';

import { Button } from '@/components/ui/button';
import SideModal from './SideModal';

interface EnrichModalProps {
  isOpen: boolean;
  onCloseAction: () => void;
}

export default function EnrichModal({ isOpen, onCloseAction }: EnrichModalProps) {
  return (
    <SideModal 
      isOpen={isOpen} 
      onCloseAction={onCloseAction} 
      title="Enrich" 
      color="bg-green-50"
    >
      <div className="space-y-6">
        <p className="text-gray-600">
          Infuse your company culture into Pingboard with customized profile fields.
        </p>
        
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 text-xl">
              ✨
            </div>
            <div>
              <h3 className="font-medium">Custom Profile Fields</h3>
              <p className="text-sm text-gray-500">Add unique fields to employee profiles</p>
            </div>
          </div>
          
          <p className="text-sm text-gray-600 mb-4">
            Customize employee profiles with fields that reflect your company's unique culture and values.
          </p>
          
          <div className="space-y-3 mb-4">
            <div className="bg-green-50 p-3 rounded-md">
              <h4 className="text-sm font-medium mb-1">Example Custom Fields</h4>
              <ul className="text-xs text-gray-600 space-y-1">
                <li>• Spirit Animal</li>
                <li>• Favorite Book</li>
                <li>• Coffee Preference</li>
                <li>• Superpower</li>
                <li>• Work Anniversary</li>
              </ul>
            </div>
          </div>
          
          <Button className="w-full bg-green-600 hover:bg-green-700">
            Add Custom Fields
          </Button>
        </div>
        
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <h3 className="font-medium mb-2">Company Values</h3>
          <p className="text-sm text-gray-600 mb-4">
            Showcase your company values and allow team members to align with them.
          </p>
          
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="bg-yellow-50 p-3 rounded-md">
              <h4 className="text-sm font-medium">Innovation</h4>
            </div>
            <div className="bg-blue-50 p-3 rounded-md">
              <h4 className="text-sm font-medium">Teamwork</h4>
            </div>
            <div className="bg-purple-50 p-3 rounded-md">
              <h4 className="text-sm font-medium">Excellence</h4>
            </div>
            <div className="bg-red-50 p-3 rounded-md">
              <h4 className="text-sm font-medium">Integrity</h4>
            </div>
          </div>
          
          <Button variant="outline" className="w-full border-green-200 text-green-700 hover:bg-green-50">
            Manage Company Values
          </Button>
        </div>
        
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <h3 className="font-medium mb-2">Recognition Programs</h3>
          <p className="text-sm text-gray-600 mb-4">
            Create custom recognition programs to celebrate achievements and milestones.
          </p>
          
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-md mb-2">
            <div className="flex items-center gap-2">
              <span className="text-yellow-500">🏆</span>
              <span className="text-sm font-medium">Employee of the Month</span>
            </div>
            <span className="text-xs text-gray-500">Active</span>
          </div>
          
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-md mb-4">
            <div className="flex items-center gap-2">
              <span className="text-blue-500">🎂</span>
              <span className="text-sm font-medium">Birthday Celebrations</span>
            </div>
            <span className="text-xs text-gray-500">Active</span>
          </div>
          
          <Button variant="outline" className="w-full border-green-200 text-green-700 hover:bg-green-50">
            Add Recognition Program
          </Button>
        </div>
      </div>
    </SideModal>
  );
}
