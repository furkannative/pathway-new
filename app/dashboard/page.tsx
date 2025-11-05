'use client';

import { useState, useRef, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import toast from 'react-hot-toast';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

type Skill = string;

type CareerPath = {
  id: number;
  pathName: string;
  description: string;
  requiredSkills: {
    existing: Skill[];
    toAcquire: Skill[];
  };
  timeToAchieve: string;
  potentialRoles: string[];
};

type CVAnalysisResults = {
  success: boolean;
  fileName: string;
  extractedSkills: Skill[];
  careerPaths: CareerPath[];
};

export default function Dashboard() {
  const searchParams = useSearchParams();
  const [file, setFile] = useState<File | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisComplete, setAnalysisComplete] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [analysisResults, setAnalysisResults] = useState<CVAnalysisResults | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [showAddEmployeeModal, setShowAddEmployeeModal] = useState(false);
  const [showSelectStaffModal, setShowSelectStaffModal] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState<{name: string, email: string} | null>(null);
  const [addEmployeeTab, setAddEmployeeTab] = useState<'manual' | 'hris'>('manual');
  const [selectStaffTab, setSelectStaffTab] = useState<'all' | 'engineering' | 'sales' | 'marketing'>('all');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Get active tab from URL, default to 'overview'
  const activeTab = searchParams?.get('tab') || 'overview';

  useEffect(() => {
    // If no tab is specified, set default tab in URL
    if (searchParams && !searchParams.get('tab')) {
      const url = new URL(window.location.href);
      url.searchParams.set('tab', 'overview');
      window.history.replaceState({}, '', url.toString());
    }
  }, [searchParams]);

  // Mock data
  const activeCareerPaths = 3;
  const completedCourses = 12;
  const skillsAcquired = 8;
  const assessmentScore = 85;

  const careerPaths = [
    {
      id: 1,
      name: 'Full Stack Developer',
      progress: 65,
      skillsToLearn: 3,
      skillsAcquired: 5,
      timeline: '6-12 months',
      status: 'In Progress'
    },
    {
      id: 2,
      name: 'Senior Software Engineer',
      progress: 45,
      skillsToLearn: 5,
      skillsAcquired: 4,
      timeline: '8-14 months',
      status: 'In Progress'
    },
    {
      id: 3,
      name: 'Technical Lead',
      progress: 30,
      skillsToLearn: 7,
      skillsAcquired: 2,
      timeline: '12-18 months',
      status: 'Planning'
    }
  ];

  const learningProgress = [
    {
      course: 'Advanced Software Architecture',
      progress: 75,
      status: 'In Progress',
      duration: '40 hours',
      difficulty: 'Advanced',
      type: 'Course'
    },
    {
      course: 'Test-Driven Development (TDD)',
      progress: 100,
      status: 'Completed',
      duration: '20 hours',
      difficulty: 'Intermediate',
      type: 'Course'
    },
    {
      course: 'Performance Engineering',
      progress: 30,
      status: 'In Progress',
      duration: '30 hours',
      difficulty: 'Advanced',
      type: 'Course'
    },
    {
      course: 'Clean Code Principles',
      progress: 0,
      status: 'Not Started',
      duration: '15 hours',
      difficulty: 'Beginner',
      type: 'Course'
    },
    {
      course: 'Open Source Contribution',
      progress: 50,
      status: 'In Progress',
      duration: 'Ongoing',
      difficulty: 'Intermediate',
      type: 'Practice'
    }
  ];

  const skillsAnalysis = [
    { skill: 'JavaScript', level: 'Advanced', progress: 90, trend: '↑', status: 'Acquired' },
    { skill: 'React', level: 'Advanced', progress: 85, trend: '↑', status: 'Acquired' },
    { skill: 'Node.js', level: 'Intermediate', progress: 70, trend: '→', status: 'Acquired' },
    { skill: 'Next.js', level: 'Intermediate', progress: 60, trend: '↑', status: 'Learning' },
    { skill: 'TypeScript', level: 'Intermediate', progress: 55, trend: '↑', status: 'Learning' },
    { skill: 'MongoDB', level: 'Beginner', progress: 40, trend: '→', status: 'Learning' },
    { skill: 'AWS', level: 'Beginner', progress: 30, trend: '→', status: 'To Learn' },
    { skill: 'Docker', level: 'Beginner', progress: 25, trend: '→', status: 'To Learn' }
  ];

  const recentActivities = [
    { action: 'Completed assessment', item: 'Test-Driven Development', time: '2 hours ago', type: 'success' },
    { action: 'Started course', item: 'Performance Engineering', time: '1 day ago', type: 'info' },
    { action: 'Skill updated', item: 'React - Advanced', time: '2 days ago', type: 'success' },
    { action: 'Career path selected', item: 'Full Stack Developer', time: '3 days ago', type: 'info' },
    { action: 'Assessment completed', item: 'JavaScript Skills', time: '5 days ago', type: 'success' },
    { action: 'Course completed', item: 'Test-Driven Development', time: '1 week ago', type: 'success' }
  ];

  const recommendations = [
    {
      type: 'Course',
      title: 'System Design Masterclass',
      description: 'Deep dive into scalable system architecture and design patterns',
      reason: 'Matches your career goals for Technical Lead role',
      priority: 'High',
      duration: '50 hours'
    },
    {
      type: 'Skill',
      title: 'Advanced TypeScript',
      description: 'Improve TypeScript proficiency to advanced level',
      reason: 'Gap identified in your current skill profile',
      priority: 'Medium',
      duration: '25 hours'
    },
    {
      type: 'Assessment',
      title: 'AWS Cloud Certification',
      description: 'Validate your cloud infrastructure knowledge',
      reason: 'Industry standard requirement for Senior roles',
      priority: 'High',
      duration: '40 hours'
    },
    {
      type: 'Book',
      title: 'Clean Architecture by Robert Martin',
      description: 'Essential reading for software architects',
      reason: 'Recommended for Technical Lead path',
      priority: 'Medium',
      duration: '2-3 weeks'
    }
  ];

  // People list mock data
  const peopleList = [
    {
      id: 1,
      name: 'Mehmet Özkan',
      email: 'mehmet.ozkan@company.com',
      role: 'Full Stack Developer',
      skills: ['JavaScript', 'React', 'Node.js'],
      careerPath: 'Full Stack Developer',
      progress: 65,
      cvUploaded: true,
      lastUpdated: '2 days ago'
    },
    {
      id: 2,
      name: 'Ayşe Yılmaz',
      email: 'ayse.yilmaz@company.com',
      role: 'Software Engineer',
      skills: ['Python', 'Django', 'PostgreSQL'],
      careerPath: 'Senior Software Engineer',
      progress: 45,
      cvUploaded: true,
      lastUpdated: '5 days ago'
    },
    {
      id: 3,
      name: 'Fatma Demir',
      email: 'fatma.demir@company.com',
      role: 'Frontend Developer',
      skills: ['React', 'TypeScript', 'Next.js'],
      careerPath: 'Technical Lead',
      progress: 30,
      cvUploaded: false,
      lastUpdated: 'Never'
    },
    {
      id: 4,
      name: 'Ali Kaya',
      email: 'ali.kaya@company.com',
      role: 'Backend Developer',
      skills: ['Java', 'Spring Boot', 'MySQL'],
      careerPath: 'Senior Backend Developer',
      progress: 55,
      cvUploaded: true,
      lastUpdated: '1 week ago'
    },
    {
      id: 5,
      name: 'Zeynep Şahin',
      email: 'zeynep.sahin@company.com',
      role: 'DevOps Engineer',
      skills: ['AWS', 'Docker', 'Kubernetes'],
      careerPath: 'Cloud Architect',
      progress: 40,
      cvUploaded: true,
      lastUpdated: '3 days ago'
    }
  ];

  // Performance ratings data for overview (only 3 people)
  const performanceRatings = [
    { name: 'Mehmet Özkan', taskCompleted: 85, presence: 95, completedMeeting: 90 },
    { name: 'Ayşe Yılmaz', taskCompleted: 78, presence: 92, completedMeeting: 88 },
    { name: 'Fatma Demir', taskCompleted: 70, presence: 85, completedMeeting: 80 }
  ];

  // Learning statistics data (last 6 months) - values adjusted for 0-10 range
  const learningStats = [
    { month: 'Jul', courses: 8, skills: 6 },
    { month: 'Aug', courses: 9, skills: 7 },
    { month: 'Sep', courses: 8, skills: 6 },
    { month: 'Oct', courses: 10, skills: 8 },
    { month: 'Nov', courses: 7, skills: 5 },
    { month: 'Dec', courses: 9, skills: 7 }
  ];

  const maxCourses = Math.max(...learningStats.map(s => s.courses));
  const maxSkills = Math.max(...learningStats.map(s => s.skills));

  // Get current date range
  const getDateRange = () => {
    const now = new Date();
    const startDate = new Date(now.getFullYear(), now.getMonth(), 1);
    return `${startDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`;
  };

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All Status');
  const [roleFilter, setRoleFilter] = useState('All Role');

  const filteredPeopleList = peopleList.filter(person => {
    const matchesSearch = person.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         person.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All Status' || 
                         (statusFilter === 'Active' && person.cvUploaded) ||
                         (statusFilter === 'Pending' && !person.cvUploaded);
    const matchesRole = roleFilter === 'All Role' || person.role === roleFilter;
    return matchesSearch && matchesStatus && matchesRole;
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      
      if (selectedFile.type !== 'application/pdf') {
        toast.error('Please upload only PDF files');
        return;
      }
      
      if (selectedFile.size > 10 * 1024 * 1024) {
        toast.error('File size must be less than 10MB');
        return;
      }
      
      setFile(selectedFile);
      setFileName(selectedFile.name);
      toast.success('CV uploaded successfully!');
    }
  };

  const handleAnalyzeCV = async () => {
    if (!file) return;
    
    setIsAnalyzing(true);
    setAnalysisComplete(false);
    
    try {
      const formData = new FormData();
      formData.append('file', file);
      
      toast.loading('Analyzing CV...', { id: 'cv-analysis' });
      
      const response = await fetch('/api/analyze-cv', {
        method: 'POST',
        body: formData,
      });
      
      if (!response.ok) {
        throw new Error('CV analysis failed');
      }
      
      const data = await response.json();
      
      // Store analysis results
      setAnalysisResults(data);
      sessionStorage.setItem('cvAnalysisResults', JSON.stringify(data));
      
      // Store in upload history
      const uploadHistory = JSON.parse(sessionStorage.getItem('cvUploadHistory') || '[]');
      uploadHistory.push({
        fileName: file.name,
        date: new Date().toISOString(),
        status: 'completed'
      });
      sessionStorage.setItem('cvUploadHistory', JSON.stringify(uploadHistory));
      
      setIsAnalyzing(false);
      setAnalysisComplete(true);
      toast.success('CV analysis completed successfully!', { id: 'cv-analysis' });
      
    } catch (error) {
      console.error('CV analysis error:', error);
      toast.error('An error occurred during CV analysis. Please try again.', { id: 'cv-analysis' });
      setIsAnalyzing(false);
      setAnalysisComplete(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-6 py-8">

        {/* Tab Content */}
        <div className="space-y-6">
          {/* Minimal Summary Cards - Only for non-overview tabs */}
          {activeTab !== 'overview' && (
            activeTab === 'people' ? (
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 flex items-center justify-between">
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Total People</div>
                    <div className="text-xl font-bold text-gray-900">{peopleList.length}</div>
                  </div>
                </div>
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 flex items-center justify-between">
                  <div>
                    <div className="text-xs text-gray-500 mb-1">CV Uploaded</div>
                    <div className="text-xl font-bold text-gray-900">{peopleList.filter(p => p.cvUploaded).length}</div>
                  </div>
                </div>
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 flex items-center justify-between">
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Pending CV</div>
                    <div className="text-xl font-bold text-gray-900">{peopleList.filter(p => !p.cvUploaded).length}</div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid md:grid-cols-4 gap-4">
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 flex items-center justify-between">
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Active Career Paths</div>
                    <div className="text-xl font-bold text-gray-900">{activeCareerPaths}</div>
                  </div>
                </div>
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 flex items-center justify-between">
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Completed Courses</div>
                    <div className="text-xl font-bold text-gray-900">{completedCourses}</div>
                  </div>
                </div>
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 flex items-center justify-between">
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Skills Acquired</div>
                    <div className="text-xl font-bold text-gray-900">{skillsAcquired}</div>
                  </div>
                </div>
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 flex items-center justify-between">
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Assessment Score</div>
                    <div className="text-xl font-bold text-gray-900">{assessmentScore}%</div>
                  </div>
                </div>
              </div>
            )
          )}

          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Header Section: Greeting + Date Range + Export */}
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900">Good Morning, Demo</h2>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg bg-white cursor-pointer hover:bg-gray-50">
                    <span className="text-sm text-gray-700">{getDateRange()}</span>
                    <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                  <Button variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-50">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Export Data
                  </Button>
                </div>
              </div>

              {/* Top Row - Career Path Create (2/3) and Stats Cards (1/3) */}
              <div className="grid md:grid-cols-3 gap-6">
                {/* Career Path Create Section - Left 2/3 */}
                <div className="md:col-span-2 bg-white border border-gray-200 rounded-xl p-6 shadow-sm flex flex-col">
                  <h2 className="text-lg font-medium mb-4">Career Path Create</h2>
                  
                  {/* Action Buttons */}
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    <Button
                      className="bg-purple-600 hover:bg-purple-700 text-white"
                      onClick={() => setShowAddEmployeeModal(true)}
                    >
                      Add New Employee
                    </Button>
                    <Button
                      variant="outline"
                      className="border-purple-300 text-purple-700 hover:bg-purple-50"
                      onClick={() => setShowSelectStaffModal(true)}
                    >
                      Select from Staff
                    </Button>
                  </div>

                  {/* CV Upload Section */}
                  <div className="flex-1 space-y-6">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-sm font-medium text-gray-700">CV Upload</h3>
                      {selectedStaff && (
                        <div className="flex items-center gap-2 px-3 py-1.5 bg-purple-50 border border-purple-200 rounded-lg">
                          <div className="w-6 h-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-white text-xs font-semibold">
                              {selectedStaff.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                            </span>
                          </div>
                          <span className="text-sm font-medium text-purple-700">{selectedStaff.name}</span>
                          <button
                            onClick={() => setSelectedStaff(null)}
                            className="text-purple-500 hover:text-purple-700 ml-1"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                          </button>
                        </div>
                      )}
                    </div>
                    {!file ? (
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                        <div className="mb-4">
                          <div className="mx-auto h-12 w-12 text-gray-400 flex items-center justify-center rounded-full bg-gray-100">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                              <polyline points="17 8 12 3 7 8"></polyline>
                              <line x1="12" y1="3" x2="12" y2="15"></line>
                            </svg>
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 mb-4">
                          Select a PDF file or drag and drop it here
                        </p>
                        <div className="flex flex-col items-center">
                          <input
                            type="file"
                            accept="application/pdf"
                            onChange={handleFileChange}
                            className="hidden"
                            ref={fileInputRef}
                          />
                          <Button
                            onClick={() => fileInputRef.current?.click()}
                            className="bg-purple-600 hover:bg-purple-700 mb-2"
                          >
                            Select File
                          </Button>
                          <div 
                            className={`border-2 border-dashed rounded-lg p-8 w-full mt-2 cursor-pointer transition-colors ${
                              isDragging 
                                ? 'border-purple-500 bg-purple-50' 
                                : 'border-gray-300 hover:border-purple-300 hover:bg-purple-50/50'
                            }`}
                            onClick={() => fileInputRef.current?.click()}
                            onDragOver={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              setIsDragging(true);
                            }}
                            onDragLeave={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              setIsDragging(false);
                            }}
                            onDrop={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              setIsDragging(false);
                              
                              if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                                const droppedFile = e.dataTransfer.files[0];
                                
                                if (droppedFile.type !== 'application/pdf') {
                                  toast.error('Please upload only PDF files');
                                  return;
                                }
                                
                                if (droppedFile.size > 10 * 1024 * 1024) {
                                  toast.error('File size must be less than 10MB');
                                  return;
                                }
                                
                                setFile(droppedFile);
                                setFileName(droppedFile.name);
                                toast.success('CV uploaded successfully!');
                              }
                            }}
                          >
                            <p className="text-center text-gray-500 text-sm">
                              {isDragging ? 'Drop the file here' : 'or drag and drop the file here'}
                            </p>
                          </div>
                        </div>
                        <p className="text-xs text-gray-500 mt-2">
                          Supported formats: PDF (max 10MB)
                        </p>
                      </div>
                    ) : analysisComplete ? (
                      <div className="space-y-6">
                        <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
                          <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                              <polyline points="22 4 12 14.01 9 11.01"></polyline>
                            </svg>
                          </div>
                          <h3 className="text-lg font-medium text-green-800 mb-2">CV Analysis Completed</h3>
                          <p className="text-green-700 mb-4">CV has been successfully analyzed and career paths have been created.</p>
                          <Button
                            onClick={() => setShowModal(true)}
                            className="bg-purple-600 hover:bg-purple-700"
                          >
                            View Analysis Results
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <div className="flex items-center p-4 bg-gray-50 rounded-md">
                          <div className="mr-4 p-2 bg-purple-100 rounded-md text-purple-600">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                              <polyline points="14 2 14 8 20 8"></polyline>
                              <line x1="16" y1="13" x2="8" y2="13"></line>
                              <line x1="16" y1="17" x2="8" y2="17"></line>
                              <polyline points="10 9 9 9 8 9"></polyline>
                            </svg>
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-900 truncate">
                              {fileName}
                            </p>
                            <p className="text-xs text-gray-500">
                              PDF Document • {file ? (file.size / 1024 / 1024).toFixed(2) + ' MB' : ''}
                            </p>
                          </div>
                          <div className="ml-4 flex-shrink-0">
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-red-600 hover:text-red-800 hover:bg-red-50"
                              onClick={() => {
                                setFile(null);
                                setFileName(null);
                                setAnalysisComplete(false);
                              }}
                            >
                              Remove
                            </Button>
                          </div>
                        </div>

                        {!analysisComplete && (
                          <Button 
                            onClick={handleAnalyzeCV} 
                            disabled={isAnalyzing}
                            className="w-full bg-purple-600 hover:bg-purple-700"
                          >
                            {isAnalyzing ? (
                              <>
                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Analyzing...
                              </>
                            ) : (
                              'Analyze CV'
                            )}
                          </Button>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Column - 1/3 - Stats Cards */}
                <div className="md:col-span-1 space-y-4">
                  {/* Total Learners */}
                  <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center shadow-sm">
                          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                          </svg>
                        </div>
                        <span className="text-sm font-medium text-gray-600">Total Learners</span>
                      </div>
                    </div>
                    
                    <div className="flex items-baseline justify-between mb-4">
                      <div className="text-5xl font-bold text-gray-900">{peopleList.length}</div>
                      <div className="flex items-center gap-1 text-green-600 text-xs font-semibold bg-green-50 px-2.5 py-1 rounded-full border border-green-200">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                        <span>+{Math.floor(peopleList.length * 0.3)}</span>
                      </div>
                    </div>
                    
                    <div className="space-y-3 pt-4 border-t border-gray-100">
                      <div className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-50 transition-colors">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                            <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          </div>
                          <span className="text-sm text-gray-700 font-medium">Active Paths</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-lg font-bold text-gray-900">{activeCareerPaths}</span>
                          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-50 transition-colors">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                            <svg className="w-4 h-4 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                            </svg>
                          </div>
                          <span className="text-sm text-gray-700 font-medium">Completed Courses</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-lg font-bold text-orange-600">{completedCourses}</span>
                          <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Completion Rate */}
                  <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                    <div className="text-sm text-gray-600 mb-2">Completion Rate</div>
                    <div className="flex items-baseline justify-between mb-4">
                      <div className="text-4xl font-bold text-gray-900">{(completedCourses / (completedCourses + 5) * 100).toFixed(0)}%</div>
                      <div className="flex items-center gap-1 text-green-600 text-sm font-medium bg-green-50 px-2 py-1 rounded-full">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                        20%
                      </div>
                    </div>
                    <div className="space-y-3 pt-3 border-t border-gray-100">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-gray-600">Progress Overview</span>
                        </div>
                        <div className="w-full bg-gray-100 rounded-full h-2">
                          <div className="flex h-full rounded-full overflow-hidden">
                            <div className="bg-red-500" style={{ width: '15%' }}></div>
                            <div className="bg-yellow-500" style={{ width: '25%' }}></div>
                            <div className="bg-purple-500" style={{ width: '60%' }}></div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-xs text-gray-600">
                          <div className="flex items-center gap-1">
                            <div className="w-2 h-2 rounded-full bg-red-500"></div>
                            <span>Pending (15%)</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                            <span>In Progress (25%)</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <div className="w-2 h-2 rounded-full bg-purple-500"></div>
                            <span>Completed (60%)</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Middle Row - Two Large Cards */}
              <div className="grid md:grid-cols-2 gap-6">
                {/* Career Progress Ratings */}
                <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Career Progress Ratings</h3>
                  <div className="mb-4">
                    <div className="text-4xl font-bold text-purple-600 mb-2">98%</div>
                    <p className="text-sm text-gray-600">
                      At Pathway, we're proud of our learners' consistent progress and skill development.
                    </p>
                  </div>
                  <div className="space-y-4 mt-6">
                    {performanceRatings.map((person, index) => {
                      const total = (person.taskCompleted + person.presence + person.completedMeeting) / 3;
                      return (
                        <div key={index} className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-gray-900">{person.name}</span>
                            <span className="text-sm font-semibold text-gray-700">{total.toFixed(0)}%</span>
                          </div>
                          <div className="flex gap-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                            <div className="bg-blue-500" style={{ width: `${person.taskCompleted}%` }}></div>
                            <div className="bg-purple-500" style={{ width: `${person.presence}%` }}></div>
                            <div className="bg-green-500" style={{ width: `${person.completedMeeting}%` }}></div>
                          </div>
                          <div className="flex gap-2 text-xs text-gray-600">
                            <span>Task: {person.taskCompleted}%</span>
                            <span>Progress: {person.presence}%</span>
                            <span>Completed: {person.completedMeeting}%</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Learning Statistics */}
                <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-gray-900">Learning Statistics</h3>
                    <a href="#" className="text-sm text-purple-600 hover:text-purple-700 font-medium">
                      Advance Filter &gt;
                    </a>
                  </div>
                  <div className="space-y-4">
                    {/* Y-axis labels */}
                    <div className="flex items-end justify-between gap-3 h-64 relative">
                      {/* Y-axis grid lines and labels - reversed order (0 at bottom) */}
                      <div className="absolute left-0 top-0 bottom-12 flex flex-col justify-between w-full pr-12">
                        {[10, 8, 6, 4, 2, 0].map((val) => (
                          <div key={val} className="flex items-center w-full">
                            <span className="text-xs text-gray-400 w-12 font-medium">{val}</span>
                            <div className="flex-1 border-t border-gray-100"></div>
                          </div>
                        ))}
                      </div>
                      {/* Bars */}
                      <div className="flex items-end justify-between gap-3 w-full relative z-10 pl-12" style={{ height: '100%' }}>
                        {learningStats.map((stat, index) => {
                          // Chart height is approximately 208px (h-64 minus bottom padding)
                          // Max value is now 10 instead of 20
                          const chartHeight = 208;
                          const maxValue = 10;
                          const coursesHeightPx = (stat.courses / maxValue) * chartHeight;
                          const skillsHeightPx = (stat.skills / maxValue) * chartHeight;
                          return (
                            <div key={index} className="flex-1 flex flex-col items-center gap-2 group">
                              <div className="w-full flex items-end justify-center gap-1.5 relative" style={{ height: `${chartHeight}px` }}>
                                {/* Tooltip on hover */}
                                <div className="absolute bottom-full mb-2 hidden group-hover:block bg-gray-800 text-white text-xs rounded px-2 py-1 whitespace-nowrap z-20 shadow-lg">
                                  <div className="font-semibold">{stat.month} 2024</div>
                                  <div>Courses: {stat.courses}</div>
                                  <div>Skills: {stat.skills}</div>
                                </div>
                                {/* Courses bar - solid purple */}
                                <div 
                                  className="bg-purple-500 rounded-t hover:bg-purple-600 transition-all relative group cursor-pointer shadow-md"
                                  style={{ 
                                    height: `${coursesHeightPx}px`, 
                                    minHeight: coursesHeightPx < 4 ? '4px' : undefined,
                                    width: '47%'
                                  }}
                                  title={`Courses: ${stat.courses}`}
                                ></div>
                                {/* Skills bar - striped pattern */}
                                <div 
                                  className="bg-purple-300 rounded-t hover:bg-purple-400 transition-all border border-purple-400 relative group cursor-pointer shadow-md"
                                  style={{ 
                                    height: `${skillsHeightPx}px`, 
                                    minHeight: skillsHeightPx < 4 ? '4px' : undefined,
                                    width: '47%',
                                    backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 3px, rgba(147, 51, 234, 0.4) 3px, rgba(147, 51, 234, 0.4) 6px)'
                                  }}
                                  title={`Skills: ${stat.skills}`}
                                ></div>
                              </div>
                              <span className="text-xs text-gray-600 font-medium mt-1">{stat.month}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                    {/* Legend */}
                    <div className="flex items-center justify-center gap-6 pt-3 border-t border-gray-200">
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 bg-purple-500 rounded"></div>
                        <span className="text-xs text-gray-600 font-medium">Courses Completed</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 bg-purple-300 border border-purple-400 rounded" style={{
                          backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 2px, rgba(147, 51, 234, 0.3) 2px, rgba(147, 51, 234, 0.3) 4px)'
                        }}></div>
                        <span className="text-xs text-gray-600 font-medium">Skills Acquired</span>
                      </div>
                    </div>
                    {/* Summary stats */}
                    <div className="grid grid-cols-3 gap-4 pt-2 border-t border-gray-100">
                      <div className="text-center">
                        <div className="text-xs text-gray-500 mb-1">Total Courses</div>
                        <div className="text-lg font-bold text-gray-900">{learningStats.reduce((sum, s) => sum + s.courses, 0)}</div>
                      </div>
                      <div className="text-center">
                        <div className="text-xs text-gray-500 mb-1">Total Skills</div>
                        <div className="text-lg font-bold text-gray-900">{learningStats.reduce((sum, s) => sum + s.skills, 0)}</div>
                      </div>
                      <div className="text-center">
                        <div className="text-xs text-gray-500 mb-1">Avg/Month</div>
                        <div className="text-lg font-bold text-gray-900">{(learningStats.reduce((sum, s) => sum + s.courses, 0) / learningStats.length).toFixed(1)}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Section - All People Table */}
              <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-gray-900">All People</h3>
                  <Button variant="outline" size="sm" className="border-gray-300 text-gray-700">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Export
                  </Button>
                </div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex-1 relative">
                    <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    <input
                  type="text"
                  placeholder="Search People"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option>All Status</option>
                <option>Active</option>
                <option>Pending</option>
              </select>
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option>All Role</option>
                <option>Full Stack Developer</option>
                <option>Software Engineer</option>
                <option>Frontend Developer</option>
                <option>Backend Developer</option>
                <option>DevOps Engineer</option>
              </select>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-semibold text-gray-900 text-sm">ID</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900 text-sm">Name</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900 text-sm">Email</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900 text-sm">Role</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900 text-sm">Department</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900 text-sm">Status</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900 text-sm">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredPeopleList.map((person) => (
                    <tr key={person.id} className="hover:bg-gray-50 transition-colors">
                      <td className="py-3 px-4">
                        <span className="text-sm text-gray-700">PW{String(person.id).padStart(6, '0')}</span>
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-sm font-medium text-gray-900">{person.name}</span>
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-sm text-gray-700">{person.email}</span>
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-sm text-gray-700">{person.role}</span>
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-sm text-gray-700">Career Development</span>
                      </td>
                      <td className="py-3 px-4">
                        {person.cvUploaded ? (
                          <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">
                            Active
                          </span>
                        ) : (
                          <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded text-xs font-medium">
                            Pending
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4">
                        <button className="text-gray-400 hover:text-gray-600">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                          </svg>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

          {/* People Tab */}
          {activeTab === 'people' && (
            <div className="space-y-6">
              {/* People List Table */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">People List</h3>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 font-semibold text-gray-900">Name</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-900">Email</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-900">Role</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-900">Skills</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-900">Career Path</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-900">Progress</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-900">CV Status</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-900">Last Updated</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-900">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {peopleList.map((person) => (
                        <tr key={person.id} className="hover:bg-gray-50 transition-colors">
                          <td className="py-3 px-4">
                            <span className="text-sm font-medium text-gray-900">{person.name}</span>
                          </td>
                          <td className="py-3 px-4">
                            <span className="text-sm text-gray-700">{person.email}</span>
                          </td>
                          <td className="py-3 px-4">
                            <span className="text-sm text-gray-700">{person.role}</span>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex flex-wrap gap-1">
                              {person.skills.slice(0, 3).map((skill, index) => (
                                <span key={index} className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                                  {skill}
                                </span>
                              ))}
                              {person.skills.length > 3 && (
                                <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs font-medium">
                                  +{person.skills.length - 3}
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <span className="text-sm text-gray-700">{person.careerPath}</span>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-2">
                              <div className="w-24 h-2 bg-gray-200 rounded-full">
                                <div className={`h-full bg-blue-500 rounded-full`} style={{ width: `${person.progress}%` }}></div>
                              </div>
                              <span className="text-sm text-gray-700">{person.progress}%</span>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            {person.cvUploaded ? (
                              <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">
                                Uploaded
                              </span>
                            ) : (
                              <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded text-xs font-medium">
                                Pending
                              </span>
                            )}
                          </td>
                          <td className="py-3 px-4">
                            <span className="text-sm text-gray-500">{person.lastUpdated}</span>
                          </td>
                          <td className="py-3 px-4">
                            <Link href={`/development-plan?pathId=${person.id}`}>
                              <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                                View Plan
                              </Button>
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Career Paths Tab */}
          {activeTab === 'career-paths' && (
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Active Career Paths</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Career Path</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Progress</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Skills Acquired</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Skills Remaining</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Timeline</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Status</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {careerPaths.map((path) => (
                      <tr key={path.id} className="hover:bg-gray-50 transition-colors">
                        <td className="py-3 px-4">
                          <span className="text-sm font-medium text-gray-900">{path.name}</span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <div className="w-24 h-2 bg-gray-200 rounded-full">
                              <div className={`h-full bg-blue-500 rounded-full`} style={{ width: `${path.progress}%` }}></div>
                            </div>
                            <span className="text-sm text-gray-700">{path.progress}%</span>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-sm text-gray-700">{path.skillsAcquired}</span>
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-sm text-gray-700">{path.skillsToLearn}</span>
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-sm text-gray-700">{path.timeline}</span>
                        </td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-1 rounded text-xs font-medium ${
                            path.status === 'In Progress' 
                              ? 'bg-blue-100 text-blue-700' 
                              : 'bg-yellow-100 text-yellow-700'
                          }`}>
                            {path.status}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <Link href={`/development-plan?pathId=${path.id}`}>
                            <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                              View Plan
                            </Button>
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Learning Progress Tab */}
          {activeTab === 'learning' && (
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Learning Progress</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Course</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Type</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Progress</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Duration</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Difficulty</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Status</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {learningProgress.map((course, index) => (
                      <tr key={index} className="hover:bg-gray-50 transition-colors">
                        <td className="py-3 px-4">
                          <span className="text-sm font-medium text-gray-900">{course.course}</span>
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-sm text-gray-700">{course.type}</span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <div className="w-24 h-2 bg-gray-200 rounded-full">
                              <div className={`h-full rounded-full ${
                                course.progress === 100 ? 'bg-green-500' : 'bg-blue-500'
                              }`} style={{ width: `${course.progress}%` }}></div>
                            </div>
                            <span className="text-sm text-gray-700">{course.progress}%</span>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-sm text-gray-700">{course.duration}</span>
                        </td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-1 rounded text-xs font-medium ${
                            course.difficulty === 'Advanced' 
                              ? 'bg-red-100 text-red-700'
                              : course.difficulty === 'Intermediate'
                              ? 'bg-yellow-100 text-yellow-700'
                              : 'bg-green-100 text-green-700'
                          }`}>
                            {course.difficulty}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-1 rounded text-xs font-medium ${
                            course.status === 'Completed'
                              ? 'bg-green-100 text-green-700'
                              : course.status === 'In Progress'
                              ? 'bg-blue-100 text-blue-700'
                              : 'bg-gray-100 text-gray-700'
                          }`}>
                            {course.status}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          {course.status === 'Completed' ? (
                            <a href="#" className="text-xs text-green-600 hover:text-green-800 underline">
                              View Certificate
                            </a>
                          ) : (
                            <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                              Continue
                            </Button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Skills Analysis Tab */}
          {activeTab === 'skills' && (
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Skills Analysis</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Skill</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Status</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Level</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Progress</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Trend</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {skillsAnalysis.map((skill, index) => (
                      <tr key={index} className="hover:bg-gray-50 transition-colors">
                        <td className="py-3 px-4">
                          <span className="text-sm font-medium text-gray-900">{skill.skill}</span>
                        </td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-1 rounded text-xs font-medium ${
                            skill.status === 'Acquired'
                              ? 'bg-green-100 text-green-700'
                              : skill.status === 'Learning'
                              ? 'bg-blue-100 text-blue-700'
                              : 'bg-yellow-100 text-yellow-700'
                          }`}>
                            {skill.status}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-1 rounded text-xs font-medium ${
                            skill.level === 'Advanced'
                              ? 'bg-purple-100 text-purple-700'
                              : skill.level === 'Intermediate'
                              ? 'bg-blue-100 text-blue-700'
                              : 'bg-green-100 text-green-700'
                          }`}>
                            {skill.level}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <div className="w-24 h-2 bg-gray-200 rounded-full">
                              <div className={`h-full rounded-full ${
                                skill.progress >= 80 ? 'bg-green-500' : skill.progress >= 50 ? 'bg-blue-500' : 'bg-yellow-500'
                              }`} style={{ width: `${skill.progress}%` }}></div>
                            </div>
                            <span className="text-sm text-gray-700">{skill.progress}%</span>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <span className={`text-lg ${
                            skill.trend === '↑' ? 'text-green-600' : skill.trend === '↓' ? 'text-red-600' : 'text-gray-600'
                          }`}>
                            {skill.trend}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Recent Activities Tab */}
          {activeTab === 'activities' && (
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Recent Activities</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Action</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Item</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Time</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {recentActivities.map((activity, index) => (
                      <tr key={index} className="hover:bg-gray-50 transition-colors">
                        <td className="py-3 px-4">
                          <span className="text-sm font-medium text-gray-900">{activity.action}</span>
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-sm text-gray-700">{activity.item}</span>
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-sm text-gray-500">{activity.time}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Recommendations Tab */}
          {activeTab === 'recommendations' && (
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Personalized Recommendations</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Type</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Title</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Description</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Duration</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Priority</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {recommendations.map((rec, index) => (
                      <tr key={index} className="hover:bg-gray-50 transition-colors">
                        <td className="py-3 px-4">
                          <span className={`px-2 py-1 rounded text-xs font-medium ${
                            rec.type === 'Course' 
                              ? 'bg-blue-100 text-blue-700'
                              : rec.type === 'Skill'
                              ? 'bg-purple-100 text-purple-700'
                              : rec.type === 'Assessment'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-gray-100 text-gray-700'
                          }`}>
                            {rec.type}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-sm font-medium text-gray-900">{rec.title}</span>
                        </td>
                        <td className="py-3 px-4">
                          <div>
                            <p className="text-sm text-gray-700">{rec.description}</p>
                            <p className="text-xs text-gray-500 mt-1">{rec.reason}</p>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-sm text-gray-700">{rec.duration}</span>
                        </td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-1 rounded text-xs font-medium ${
                            rec.priority === 'High'
                              ? 'bg-red-100 text-red-700'
                              : rec.priority === 'Medium'
                              ? 'bg-yellow-100 text-yellow-700'
                              : 'bg-gray-100 text-gray-700'
                          }`}>
                            {rec.priority}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <Button size="sm" className="bg-purple-600 hover:bg-purple-700 text-white">
                            Explore
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

      </div>

      {/* Analiz Sonuçları Modal */}
      {analysisResults && (
        <Dialog open={showModal} onOpenChange={setShowModal}>
          <DialogContent className="sm:max-w-[800px] max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-xl font-semibold">CV Analiz Sonuçları</DialogTitle>
              <DialogDescription>
                CV'den çıkarılan beceriler ve önerilen kariyer yolları
              </DialogDescription>
            </DialogHeader>
            
            <div className="mt-4 space-y-6">
              {/* Beceriler Bölümü */}
              <div>
                <h3 className="text-lg font-medium mb-2">Tespit Edilen Beceriler</h3>
                <div className="flex flex-wrap gap-2 bg-gray-50 p-4 rounded-lg border border-gray-200">
                  {analysisResults.extractedSkills.map((skill, index) => (
                    <span 
                      key={index} 
                      className="px-2.5 py-1 bg-blue-50 text-blue-700 rounded-full text-sm border border-blue-100"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              
              {/* Kariyer Yolları Özeti */}
              <div>
                <h3 className="text-lg font-medium mb-2">Önerilen Kariyer Yolları</h3>
                <div className="space-y-4">
                  {analysisResults.careerPaths.map((path) => (
                    <div key={path.id} className="bg-white border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-medium text-lg">{path.pathName}</h4>
                          <p className="text-gray-600 text-sm mt-1">{path.description}</p>
                        </div>
                        <div className="bg-blue-50 px-3 py-1 rounded-full text-blue-700 text-sm">
                          {path.timeToAchieve}
                        </div>
                      </div>
                      
                      <div className="mt-3 grid grid-cols-2 gap-4">
                        <div>
                          <h5 className="text-sm font-medium mb-1">Mevcut Beceriler</h5>
                          <div className="flex flex-wrap gap-1">
                            {path.requiredSkills.existing.map((skill, idx) => (
                              <span key={idx} className="px-2 py-0.5 bg-green-50 text-green-700 rounded text-xs">
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h5 className="text-sm font-medium mb-1">Geliştirilecek Beceriler</h5>
                          <div className="flex flex-wrap gap-1">
                            {path.requiredSkills.toAcquire.map((skill, idx) => (
                              <span key={idx} className="px-2 py-0.5 bg-amber-50 text-amber-700 rounded text-xs">
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Butonlar */}
              <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                <Button 
                  variant="outline" 
                  onClick={() => setShowModal(false)}
                  className="border-gray-300"
                >
                  Kapat
                </Button>
                <Button 
                  className="bg-blue-600 hover:bg-blue-700"
                  asChild
                >
                  <Link href="/career-paths">
                    Detaylı İncele
                  </Link>
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Add New Employee Modal */}
      <Dialog open={showAddEmployeeModal} onOpenChange={setShowAddEmployeeModal}>
        <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
          <div className="bg-white rounded-lg">
            {/* Header */}
            <div className="p-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Add New Employee</h3>
            </div>

            {/* Filter Tabs */}
            <div className="px-4 pt-4 border-b border-gray-200 flex gap-1 overflow-x-auto">
              <button 
                onClick={() => setAddEmployeeTab('manual')}
                className={`px-3 py-2 text-sm font-medium whitespace-nowrap ${
                  addEmployeeTab === 'manual'
                    ? 'border-b-2 border-purple-600 text-purple-600'
                    : 'text-gray-600'
                }`}
              >
                Manual Entry
              </button>
              <button 
                onClick={() => setAddEmployeeTab('hris')}
                className={`px-3 py-2 text-sm font-medium whitespace-nowrap ${
                  addEmployeeTab === 'hris'
                    ? 'border-b-2 border-purple-600 text-purple-600'
                    : 'text-gray-600'
                }`}
              >
                Import from HRIS
              </button>
            </div>

            {/* Content */}
            <div className="p-6 space-y-4 pb-8">
              {addEmployeeTab === 'manual' && (
                <>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Full Name</label>
                    <input
                      type="text"
                      placeholder="Enter full name"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Email</label>
                    <input
                      type="email"
                      placeholder="Enter email address"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Role</label>
                    <input
                      type="text"
                      placeholder="Enter role/title"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Department</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent">
                      <option value="">Select department</option>
                      <option value="engineering">Engineering</option>
                      <option value="sales">Sales</option>
                      <option value="marketing">Marketing</option>
                      <option value="hr">Human Resources</option>
                    </select>
                  </div>
                  <div className="flex gap-3 pt-4">
                    <Button
                      onClick={() => {
                        toast.success('Employee added successfully');
                        setShowAddEmployeeModal(false);
                      }}
                      className="flex-1 bg-purple-600 hover:bg-purple-700 text-white"
                    >
                      Add Employee
                    </Button>
                    <Button
                      onClick={() => setShowAddEmployeeModal(false)}
                      variant="outline"
                      className="flex-1 border-gray-300 text-gray-700"
                    >
                      Cancel
                    </Button>
                  </div>
                </>
              )}

              {addEmployeeTab === 'hris' && (
                <>
                  <div className="space-y-4">
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                          </svg>
                        </div>
                        <div className="flex-1">
                          <h4 className="text-sm font-medium text-blue-900 mb-1">HRIS Integration</h4>
                          <p className="text-xs text-blue-700">
                            Connect your HRIS system to automatically import employee data
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">HRIS Provider</label>
                      <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent">
                        <option value="">Select HRIS provider</option>
                        <option value="bamboohr">BambooHR</option>
                        <option value="workday">Workday</option>
                        <option value="adp">ADP</option>
                        <option value="paycor">Paycor</option>
                        <option value="gusto">Gusto</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">API Key</label>
                      <input
                        type="text"
                        placeholder="Enter your API key"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">API Secret</label>
                      <input
                        type="password"
                        placeholder="Enter your API secret"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      />
                    </div>

                    <div className="flex gap-3 pt-4">
                      <Button
                        onClick={() => {
                          toast.success('HRIS connection established successfully');
                          setShowAddEmployeeModal(false);
                        }}
                        className="flex-1 bg-purple-600 hover:bg-purple-700 text-white"
                      >
                        Connect & Import
                      </Button>
                      <Button
                        onClick={() => setShowAddEmployeeModal(false)}
                        variant="outline"
                        className="flex-1 border-gray-300 text-gray-700"
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Select from Staff Modal */}
      <Dialog open={showSelectStaffModal} onOpenChange={setShowSelectStaffModal}>
        <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
          <div className="bg-white rounded-lg">
            {/* Header */}
            <div className="p-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Select from Staff</h3>
            </div>

            {/* Filter Tabs */}
            <div className="px-4 pt-4 border-b border-gray-200 flex gap-1 overflow-x-auto">
              <button 
                onClick={() => setSelectStaffTab('all')}
                className={`px-3 py-2 text-sm font-medium whitespace-nowrap relative ${
                  selectStaffTab === 'all'
                    ? 'border-b-2 border-purple-600 text-purple-600'
                    : 'text-gray-600'
                }`}
              >
                All Staff
              </button>
              <button 
                onClick={() => setSelectStaffTab('engineering')}
                className={`px-3 py-2 text-sm font-medium whitespace-nowrap relative ${
                  selectStaffTab === 'engineering'
                    ? 'border-b-2 border-purple-600 text-purple-600'
                    : 'text-gray-600'
                }`}
              >
                Engineering
                <span className="absolute top-1 right-1 w-2 h-2 bg-purple-500 rounded-full"></span>
              </button>
              <button 
                onClick={() => setSelectStaffTab('sales')}
                className={`px-3 py-2 text-sm font-medium whitespace-nowrap ${
                  selectStaffTab === 'sales'
                    ? 'border-b-2 border-purple-600 text-purple-600'
                    : 'text-gray-600'
                }`}
              >
                Sales
              </button>
              <button 
                onClick={() => setSelectStaffTab('marketing')}
                className={`px-3 py-2 text-sm font-medium whitespace-nowrap ${
                  selectStaffTab === 'marketing'
                    ? 'border-b-2 border-purple-600 text-purple-600'
                    : 'text-gray-600'
                }`}
              >
                Marketing
              </button>
            </div>

            {/* Search */}
            <div className="p-4 border-b border-gray-200">
              <input
                type="text"
                placeholder="Search by name or email..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>

            {/* Staff List */}
            <div className="max-h-[400px] overflow-y-auto">
              {peopleList
                .filter(person => {
                  if (selectStaffTab === 'all') return true;
                  const roleLower = person.role.toLowerCase();
                  if (selectStaffTab === 'engineering') {
                    return roleLower.includes('engineer') || roleLower.includes('developer') || roleLower.includes('software');
                  }
                  if (selectStaffTab === 'sales') {
                    return roleLower.includes('sales') || roleLower.includes('account');
                  }
                  if (selectStaffTab === 'marketing') {
                    return roleLower.includes('marketing') || roleLower.includes('brand') || roleLower.includes('content');
                  }
                  return true;
                })
                .slice(0, 10)
                .map((person, idx) => (
                  <div
                    key={idx}
                    className="p-4 border-b border-gray-100 hover:bg-gray-50 transition-colors cursor-pointer"
                    onClick={() => {
                      setSelectedStaff({ name: person.name, email: person.email });
                      toast.success(`${person.name} selected`);
                      setShowSelectStaffModal(false);
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-white text-sm font-semibold">
                          {person.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900">{person.name}</p>
                        <p className="text-xs text-gray-500">{person.email}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs text-gray-600">{person.role}</span>
                          {person.cvUploaded && (
                            <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                              CV Uploaded
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex-shrink-0">
                        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
