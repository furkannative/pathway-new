'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { BackButton } from '@/components/ui/back-button';
import toast from 'react-hot-toast';

interface Skill {
  id: string;
  name: string;
  resources: Resource[];
}

interface Resource {
  id: string;
  type: 'course' | 'shadowing' | 'community' | 'practice' | 'book' | 'webinar';
  title: string;
  description: string;
  duration?: string;
  difficulty?: string;
}

interface CareerPath {
  id: number;
  pathName: string;
  description: string;
  requiredSkills: {
    existing: string[];
    toAcquire: string[];
  };
  timeToAchieve: string;
  potentialRoles: string[];
}

interface DevelopmentPlanData {
  careerPath: CareerPath;
  skills: Skill[];
  timeline: string;
}

export default function DevelopmentPlan() {
  const searchParams = useSearchParams();
  const [pathId, setPathId] = useState<number | null>(null);
  const [careerPath, setCareerPath] = useState<CareerPath | null>(null);
  const [developmentPlan, setDevelopmentPlan] = useState<DevelopmentPlanData | null>(null);
  const [loading, setLoading] = useState(false);
  
  // Get active tab from URL, default to 'general'
  const activeTab = searchParams?.get('tab') || 'general';

  useEffect(() => {
    if (searchParams) {
      const id = searchParams.get('pathId');
      const tab = searchParams.get('tab');
      
      if (id) {
        setPathId(parseInt(id));
        fetchCareerPath(parseInt(id));
      }
      
      // If no tab is specified, set default tab in URL
      if (!tab) {
        const url = new URL(window.location.href);
        url.searchParams.set('tab', 'general');
        window.history.replaceState({}, '', url.toString());
      }
    }
  }, [searchParams]);

  const fetchCareerPath = async (id: number) => {
    setLoading(true);
    try {
      const storedResults = sessionStorage.getItem('cvAnalysisResults');
      
      if (storedResults) {
        const parsedResults = JSON.parse(storedResults);
        const foundPath = parsedResults.careerPaths.find((path: CareerPath) => path.id === id);
        
        if (foundPath) {
          setCareerPath(foundPath);
          generateDevelopmentPlan(foundPath);
        } else {
          toast.error('Career path not found');
        }
      } else {
        const demoPath: CareerPath = {
          id: id,
          pathName: 'Full Stack Developer',
          description: 'A software developer specialized in both frontend and backend development',
          requiredSkills: {
            existing: ['JavaScript', 'React', 'Node.js'],
            toAcquire: ['Next.js', 'TypeScript', 'MongoDB', 'AWS', 'Docker']
          },
          timeToAchieve: '6-12 months',
          potentialRoles: ['Senior Full Stack Developer', 'Technical Lead', 'Solution Architect']
        };
        setCareerPath(demoPath);
        generateDevelopmentPlan(demoPath);
      }
    } catch (error) {
      console.error('Error fetching career path:', error);
      toast.error('Failed to load career path');
    } finally {
      setLoading(false);
    }
  };

  const generateDevelopmentPlan = (path: CareerPath) => {
    let skills: Skill[] = [];
    
    if (path.pathName.toLowerCase().includes('senior') || path.pathName.toLowerCase().includes('engineer')) {
      skills = [
        {
          id: '1',
          name: 'Technical Depth',
          resources: [
            {
              id: '1',
              type: 'course',
              title: 'Advanced Software Architecture',
              description: 'Master the design and architectural patterns of complex systems.',
              duration: '40 hours',
              difficulty: 'Advanced'
            },
            {
              id: '2',
              type: 'practice',
              title: 'Open Source Contribution',
              description: 'Gain real-world experience by contributing to major open source projects.',
              duration: 'Ongoing',
              difficulty: 'Intermediate'
            },
            {
              id: '3',
              type: 'book',
              title: 'Clean Architecture by Robert Martin',
              description: 'Comprehensive guide on clean code and architectural principles.',
              duration: '2-3 weeks',
              difficulty: 'Advanced'
            }
          ]
        },
        {
          id: '2',
          name: 'Code Quality & Testing',
          resources: [
            {
              id: '1',
              type: 'course',
              title: 'Test-Driven Development (TDD)',
              description: 'Learn and apply test-driven development methodology.',
              duration: '20 hours',
              difficulty: 'Intermediate'
            },
            {
              id: '2',
              type: 'practice',
              title: 'Code Review Best Practices',
              description: 'Effective code review techniques and team collaboration.',
              duration: 'Ongoing',
              difficulty: 'Beginner'
            }
          ]
        },
        {
          id: '3',
          name: 'Performance & Optimization',
          resources: [
            {
              id: '1',
              type: 'course',
              title: 'Performance Engineering',
              description: 'Measure, analyze and optimize application performance.',
              duration: '30 hours',
              difficulty: 'Advanced'
            }
          ]
        }
      ];
    } else if (path.pathName.toLowerCase().includes('manager') || path.pathName.toLowerCase().includes('lead')) {
      skills = [
        {
          id: '1',
          name: 'Team Management',
          resources: [
            {
              id: '1',
              type: 'course',
              title: 'Engineering Management Fundamentals',
              description: 'Managing technical teams and leadership skills.',
              duration: '50 hours',
              difficulty: 'Intermediate'
            },
            {
              id: '2',
              type: 'book',
              title: 'The Manager\'s Path by Camille Fournier',
              description: 'Comprehensive guide for technical management careers.',
              duration: '3-4 weeks',
              difficulty: 'Intermediate'
            }
          ]
        },
        {
          id: '2',
          name: 'Project Management',
          resources: [
            {
              id: '1',
              type: 'course',
              title: 'Agile Project Management',
              description: 'Agile methodologies and project management tools.',
              duration: '35 hours',
              difficulty: 'Intermediate'
            }
          ]
        }
      ];
    } else {
      skills = [
        {
          id: '1',
          name: 'Core Skills',
          resources: [
            {
              id: '1',
              type: 'course',
              title: `${path.requiredSkills.toAcquire[0] || 'Core Technology'} Course`,
              description: `Learn the fundamentals of ${path.requiredSkills.toAcquire[0] || 'selected technology'}.`,
              duration: '20 hours',
              difficulty: 'Beginner'
            },
            {
              id: '2',
              type: 'practice',
              title: 'Portfolio Project',
              description: 'Build a real project using the technologies you\'ve learned.',
              duration: '2-4 weeks',
              difficulty: 'Intermediate'
            }
          ]
        }
      ];
    }

    setDevelopmentPlan({
      careerPath: path,
      skills: skills,
      timeline: path.timeToAchieve
    });
  };

  const getResourceTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      course: 'Course',
      shadowing: 'Shadowing',
      community: 'Community',
      practice: 'Practice',
      book: 'Book',
      webinar: 'Webinar'
    };
    return labels[type] || type;
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'Intermediate':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'Advanced':
        return 'bg-red-100 text-red-700 border-red-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };


  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!careerPath || !developmentPlan) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-semibold mb-4">Career Path Not Found</h2>
          <p className="text-gray-600 mb-4">The career path you're looking for doesn't exist.</p>
          <Link href="/career-paths">
            <Button className="bg-blue-600 hover:bg-blue-700">
              Back to Career Paths
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const totalResources = developmentPlan.skills.reduce((total, skill) => total + skill.resources.length, 0);
  const totalSkills = developmentPlan.skills.length;
  const totalRoles = careerPath.potentialRoles.length;

  const getCurrentDate = () => {
    const now = new Date();
    return now.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <h1 className="text-4xl font-bold text-gray-900 mb-2">
                {careerPath.pathName} Development Plan 2025
              </h1>
              <div className="flex items-center gap-3 mt-2">
                <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                  READY TO USE
                </span>
                <span className="text-sm text-gray-500">
                  Last updated on {getCurrentDate()}
                </span>
              </div>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" className="border-gray-300">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                </svg>
                Save Plan
              </Button>
              <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                Use Template
              </Button>
            </div>
          </div>
        </div>

        {/* Tab Content */}
        <div className="space-y-6">
          {/* Minimal Summary Cards - All Tabs */}
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 flex items-center justify-between">
              <div>
                <div className="text-xs text-gray-500 mb-1">Total Skills Areas</div>
                <div className="text-xl font-bold text-gray-900">{totalSkills}</div>
              </div>
            </div>
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 flex items-center justify-between">
              <div>
                <div className="text-xs text-gray-500 mb-1">Learning Resources</div>
                <div className="text-xl font-bold text-gray-900">{totalResources}</div>
              </div>
            </div>
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 flex items-center justify-between">
              <div>
                <div className="text-xs text-gray-500 mb-1">Timeline</div>
                <div className="text-xl font-bold text-gray-900">{careerPath.timeToAchieve}</div>
              </div>
            </div>
          </div>

          {/* General Info Tab */}
          {activeTab === 'general' && (
            <div className="space-y-6">
              {/* About Section */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">About {careerPath.pathName} Development Plan 2025</h2>
                <p className="text-gray-700 leading-relaxed mb-6">
                  {careerPath.description}. This comprehensive development plan combines technical expertise with 
                  career assessment tools and optimized learning workflows. It's designed specifically for professionals 
                  seeking to advance their career in {careerPath.pathName.toLowerCase()} and related technical roles.
                </p>

                {/* Key Features */}
                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Key Features</h3>
                    <ul className="space-y-3">
                      {[
                        'Comprehensive skill assessment and gap analysis',
                        'Personalized learning roadmap with milestones',
                        'Multiple learning resource types (courses, books, practice)',
                        'Career progression tracking and metrics',
                        'Industry-aligned competency development',
                        'Flexible timeline with estimated completion dates'
                      ].map((feature, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <svg className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Included Components */}
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Included Components</h3>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { name: 'Skill Assessment', color: 'bg-blue-100', icon: '📋' },
                        { name: 'Learning Path', color: 'bg-green-100', icon: '🎓' },
                        { name: 'Resource Library', color: 'bg-purple-100', icon: '📚' },
                        { name: 'Progress Tracking', color: 'bg-red-100', icon: '📊' },
                        { name: 'Career Metrics', color: 'bg-gray-100', icon: '⚙️' }
                      ].map((component, index) => (
                        <div key={index} className={`${component.color} rounded-lg p-4 flex flex-col items-center justify-center text-center min-h-[100px] cursor-pointer hover:opacity-90 transition-opacity`}>
                          <span className="text-2xl mb-2">{component.icon}</span>
                          <span className="text-sm font-medium text-gray-900">{component.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Skills Development Tab */}
          {activeTab === 'skills' && (
            <div className="space-y-6">
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Skills Overview</h3>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 font-semibold text-gray-900">Skill Name</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-900">Status</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-900">Progress</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-900">Assessment</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {careerPath.requiredSkills.existing.map((skill, index) => {
                        const isComplete = index % 2 === 0;
                        return (
                          <tr key={`existing-${index}`} className="hover:bg-green-50 transition-colors">
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                                <span className="text-sm font-medium text-gray-900">{skill}</span>
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">
                                Acquired
                              </span>
                            </td>
                            <td className="py-3 px-4">
                              <div className="w-24 h-2 bg-green-200 rounded-full">
                                <div className="w-full h-full bg-green-500 rounded-full"></div>
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              {isComplete ? (
                                <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">
                                  Complete
                                </span>
                              ) : (
                                <a href="#" className="text-xs text-blue-600 hover:text-blue-800 underline">
                                  Take Assessment
                                </a>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                      {careerPath.requiredSkills.toAcquire.map((skill, index) => {
                        const isFreeze = index % 3 === 0;
                        return (
                          <tr key={`acquire-${index}`} className="hover:bg-blue-50 transition-colors">
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                </svg>
                                <span className="text-sm font-medium text-gray-900">{skill}</span>
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                                To Learn
                              </span>
                            </td>
                            <td className="py-3 px-4">
                              <div className="w-24 h-2 bg-blue-200 rounded-full">
                                <div className="w-1/4 h-full bg-blue-500 rounded-full"></div>
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              {isFreeze ? (
                                <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs font-medium">
                                  Freeze
                                </span>
                              ) : (
                                <a href="#" className="text-xs text-blue-600 hover:text-blue-800 underline">
                                  Take Assessment
                                </a>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Development Plan Skills */}
              <div className="space-y-4">
                {developmentPlan.skills.map((skill, skillIndex) => (
                  <div key={skill.id} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                    <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-semibold text-sm">
                          {skillIndex + 1}
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900">{skill.name}</h3>
                      </div>
                    </div>
                    
                    <div className="p-6">
                      <div className="overflow-x-auto">
                        <table className="w-full">
                          <thead>
                            <tr className="border-b border-gray-200">
                              <th className="text-left py-3 px-4 font-semibold text-gray-900">Resource</th>
                              <th className="text-left py-3 px-4 font-semibold text-gray-900">Type</th>
                              <th className="text-left py-3 px-4 font-semibold text-gray-900">Duration</th>
                              <th className="text-left py-3 px-4 font-semibold text-gray-900">Difficulty</th>
                              <th className="text-left py-3 px-4 font-semibold text-gray-900">Assessment</th>
                              <th className="text-left py-3 px-4 font-semibold text-gray-900">Action</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-100">
                            {skill.resources.map((resource, resIndex) => {
                              const isComplete = resIndex % 2 === 0;
                              const isFreeze = resIndex % 3 === 1 && !isComplete;
                              return (
                                <tr key={resource.id} className="hover:bg-gray-50 transition-colors">
                                  <td className="py-3 px-4">
                                    <div>
                                      <h4 className="font-semibold text-gray-900 text-sm mb-1">
                                        {resource.title}
                                      </h4>
                                      <p className="text-xs text-gray-600">
                                        {resource.description}
                                      </p>
                                    </div>
                                  </td>
                                  <td className="py-3 px-4">
                                    <span className="text-sm text-gray-700">
                                      {getResourceTypeLabel(resource.type)}
                                    </span>
                                  </td>
                                  <td className="py-3 px-4">
                                    <span className="text-sm text-gray-700">
                                      {resource.duration || 'N/A'}
                                    </span>
                                  </td>
                                  <td className="py-3 px-4">
                                    {resource.difficulty && (
                                      <span className={`px-2 py-1 rounded text-xs font-medium border ${getDifficultyColor(resource.difficulty)}`}>
                                        {resource.difficulty}
                                      </span>
                                    )}
                                  </td>
                                  <td className="py-3 px-4">
                                    {isComplete ? (
                                      <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">
                                        Complete
                                      </span>
                                    ) : isFreeze ? (
                                      <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs font-medium">
                                        Freeze
                                      </span>
                                    ) : (
                                      <a href="#" className="text-xs text-blue-600 hover:text-blue-800 underline">
                                        Take Assessment
                                      </a>
                                    )}
                                  </td>
                                  <td className="py-3 px-4">
                                    <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                                      Start
                                    </Button>
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Assessment Tab */}
          {activeTab === 'assessment' && (
            <div className="space-y-6">
              {/* Skills Assessment Table */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Skills Assessment</h3>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 font-semibold text-gray-900">Skill Name</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-900">Status</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-900">Assessment Status</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-900">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {careerPath.requiredSkills.existing.map((skill, index) => {
                        const isComplete = index % 2 === 0;
                        return (
                          <tr key={`existing-${index}`} className="hover:bg-green-50 transition-colors">
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                                <span className="text-sm font-medium text-gray-900">{skill}</span>
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">
                                Acquired
                              </span>
                            </td>
                            <td className="py-3 px-4">
                              {isComplete ? (
                                <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">
                                  Complete
                                </span>
                              ) : (
                                <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                                  Pending
                                </span>
                              )}
                            </td>
                            <td className="py-3 px-4">
                              {isComplete ? (
                                <a href="#" className="text-xs text-green-600 hover:text-green-800 underline">
                                  View Results
                                </a>
                              ) : (
                                <a href="#" className="text-xs text-blue-600 hover:text-blue-800 underline">
                                  Take Assessment
                                </a>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                      {careerPath.requiredSkills.toAcquire.map((skill, index) => {
                        const isFreeze = index % 3 === 0;
                        return (
                          <tr key={`acquire-${index}`} className="hover:bg-blue-50 transition-colors">
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                </svg>
                                <span className="text-sm font-medium text-gray-900">{skill}</span>
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                                To Learn
                              </span>
                            </td>
                            <td className="py-3 px-4">
                              {isFreeze ? (
                                <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs font-medium">
                                  Freeze
                                </span>
                              ) : (
                                <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded text-xs font-medium">
                                  Not Started
                                </span>
                              )}
                            </td>
                            <td className="py-3 px-4">
                              {isFreeze ? (
                                <span className="text-xs text-gray-400">Not Available</span>
                              ) : (
                                <a href="#" className="text-xs text-blue-600 hover:text-blue-800 underline">
                                  Take Assessment
                                </a>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Course Assessments */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Course Assessments</h3>
                <div className="space-y-4">
                  {developmentPlan.skills.map((skill, skillIndex) => (
                    <div key={skill.id} className="border border-gray-200 rounded-lg overflow-hidden">
                      <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
                        <div className="flex items-center gap-3">
                          <div className="w-6 h-6 bg-blue-600 rounded-lg flex items-center justify-center text-white font-semibold text-xs">
                            {skillIndex + 1}
                          </div>
                          <h4 className="font-semibold text-gray-900 text-sm">{skill.name}</h4>
                        </div>
                      </div>
                      <div className="p-4">
                        <div className="overflow-x-auto">
                          <table className="w-full">
                            <thead>
                              <tr className="border-b border-gray-200">
                                <th className="text-left py-2 px-3 font-semibold text-gray-900 text-xs">Course</th>
                                <th className="text-left py-2 px-3 font-semibold text-gray-900 text-xs">Assessment Status</th>
                                <th className="text-left py-2 px-3 font-semibold text-gray-900 text-xs">Action</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                              {skill.resources.map((resource, resIndex) => {
                                const isComplete = resIndex % 2 === 0;
                                const isFreeze = resIndex % 3 === 1 && !isComplete;
                                return (
                                  <tr key={resource.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="py-2 px-3">
                                      <span className="text-xs font-medium text-gray-900">{resource.title}</span>
                                    </td>
                                    <td className="py-2 px-3">
                                      {isComplete ? (
                                        <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">
                                          Complete
                                        </span>
                                      ) : isFreeze ? (
                                        <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs font-medium">
                                          Freeze
                                        </span>
                                      ) : (
                                        <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded text-xs font-medium">
                                          Pending
                                        </span>
                                      )}
                                    </td>
                                    <td className="py-2 px-3">
                                      {isComplete ? (
                                        <a href="#" className="text-xs text-green-600 hover:text-green-800 underline">
                                          View Results
                                        </a>
                                      ) : isFreeze ? (
                                        <span className="text-xs text-gray-400">Not Available</span>
                                      ) : (
                                        <a href="#" className="text-xs text-blue-600 hover:text-blue-800 underline">
                                          Take Assessment
                                        </a>
                                      )}
                                    </td>
                                  </tr>
                                );
                              })}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Learning Timeline Tab */}
          {activeTab === 'timeline' && (
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Learning Timeline</h3>
              <div className="space-y-4">
                {developmentPlan.skills.map((skill, index) => (
                  <div key={skill.id} className="border-l-4 border-blue-600 pl-6 pb-6 relative">
                    {index < developmentPlan.skills.length - 1 && (
                      <div className="absolute left-[-2px] top-12 bottom-0 w-0.5 bg-gray-200"></div>
                    )}
                    <div className="flex items-start gap-4">
                      <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold text-sm flex-shrink-0">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900 mb-2">{skill.name}</h4>
                        <p className="text-sm text-gray-600 mb-3">
                          Estimated duration: {skill.resources.reduce((total, r) => {
                            const hours = parseInt(r.duration?.match(/\d+/)?.[0] || '0');
                            return total + hours;
                          }, 0)} hours
                        </p>
                        <div className="space-y-2">
                          {skill.resources.map((resource) => (
                            <div key={resource.id} className="bg-gray-50 rounded-lg p-3">
                              <div className="flex items-center justify-between">
                                <span className="text-sm font-medium text-gray-900">{resource.title}</span>
                                <span className="text-xs text-gray-500">{resource.duration}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Career Roles Tab */}
          {activeTab === 'roles' && (
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Potential Career Roles</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Role</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Level</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Progress</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {careerPath.potentialRoles.map((role, index) => (
                      <tr key={index} className="hover:bg-gray-50 transition-colors">
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                            </svg>
                            <span className="text-sm font-medium text-gray-900">{role}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-sm text-gray-600">
                            {index === 0 ? 'Entry' : index === 1 ? 'Mid' : 'Senior'}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="w-24 h-2 bg-gray-200 rounded-full">
                            <div className={`h-full bg-blue-500 rounded-full`} style={{ width: `${(index + 1) * 30}%` }}></div>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Learning Resources Tab */}
          {activeTab === 'resources' && (
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Recommended Learning Resources</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Resource Name</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Category</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Description</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {[
                      { name: 'Clean Code by Robert Martin', category: 'Book', color: 'bg-purple-100 text-purple-700', desc: 'Essential reading for software developers' },
                      { name: 'System Design Interview', category: 'Book', color: 'bg-purple-100 text-purple-700', desc: 'Comprehensive guide to system design' },
                      { name: 'The Pragmatic Programmer', category: 'Book', color: 'bg-purple-100 text-purple-700', desc: 'Classic software development principles' },
                      { name: 'Coursera - Software Engineering', category: 'Course', color: 'bg-blue-100 text-blue-700', desc: 'Comprehensive software engineering course' },
                      { name: 'Udemy - Advanced Programming', category: 'Course', color: 'bg-blue-100 text-blue-700', desc: 'Advanced programming concepts and techniques' },
                      { name: 'Pluralsight - System Design', category: 'Course', color: 'bg-blue-100 text-blue-700', desc: 'Deep dive into system design patterns' },
                      { name: 'Stack Overflow', category: 'Community', color: 'bg-green-100 text-green-700', desc: 'Q&A platform for developers' },
                      { name: 'GitHub', category: 'Community', color: 'bg-green-100 text-green-700', desc: 'Code repository and collaboration platform' },
                      { name: 'Dev.to Community', category: 'Community', color: 'bg-green-100 text-green-700', desc: 'Developer community and blog platform' }
                    ].map((resource, index) => (
                      <tr key={index} className="hover:bg-gray-50 transition-colors">
                        <td className="py-3 px-4">
                          <span className="text-sm font-medium text-gray-900">{resource.name}</span>
                        </td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-1 rounded text-xs font-medium ${resource.color}`}>
                            {resource.category}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-sm text-gray-600">{resource.desc}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Progress Analysis Tab */}
          {activeTab === 'analysis' && (
            <div className="space-y-6">
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-blue-50 rounded-xl border border-blue-200 p-6">
                  <h4 className="font-semibold text-gray-900 mb-2">Overall Progress</h4>
                  <div className="text-3xl font-bold text-blue-600 mb-2">0%</div>
                  <div className="w-full h-2 bg-blue-200 rounded-full">
                    <div className="w-0 h-full bg-blue-600 rounded-full"></div>
                  </div>
                  <p className="text-sm text-gray-600 mt-2">Track your learning journey</p>
                </div>
                <div className="bg-green-50 rounded-xl border border-green-200 p-6">
                  <h4 className="font-semibold text-gray-900 mb-2">Completed Resources</h4>
                  <div className="text-3xl font-bold text-green-600 mb-2">0</div>
                  <p className="text-sm text-gray-600 mt-2">Out of {totalResources} total</p>
                </div>
                <div className="bg-purple-50 rounded-xl border border-purple-200 p-6">
                  <h4 className="font-semibold text-gray-900 mb-2">Skills Acquired</h4>
                  <div className="text-3xl font-bold text-purple-600 mb-2">{careerPath.requiredSkills.existing.length}</div>
                  <p className="text-sm text-gray-600 mt-2">Out of {careerPath.requiredSkills.existing.length + careerPath.requiredSkills.toAcquire.length} total</p>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Career Development Tips</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    'Continuous Learning - Stay updated with latest trends',
                    'Build Real Projects - Apply what you learn practically',
                    'Network Actively - Connect with industry professionals',
                    'Create Strong Portfolio - Showcase your best work',
                    'Seek Mentorship - Get guidance from experienced professionals',
                    'Get Certified - Validate your skills with certifications'
                  ].map((tip, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                      <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-white text-xs font-bold">{index + 1}</span>
                      </div>
                      <span className="text-sm text-gray-700">{tip}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="mt-8 flex justify-between items-center pt-6 border-t border-gray-200">
          <Link href="/career-paths">
            <Button variant="outline" className="border-gray-300">
              Back to Career Paths
            </Button>
          </Link>
          <div className="flex gap-3">
            <Button variant="outline" className="border-blue-300 text-blue-700">
              Export Plan
            </Button>
            <Button className="bg-purple-600 hover:bg-purple-700">
              Start Learning Journey
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
