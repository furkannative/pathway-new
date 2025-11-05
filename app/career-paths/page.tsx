'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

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

export default function CareerPathsPage() {
  const [analysisResults, setAnalysisResults] = useState<CVAnalysisResults | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedPath, setSelectedPath] = useState<number | null>(null);

  useEffect(() => {
    // Session storage'dan CV analiz sonuçlarını al
    const fetchResults = () => {
      try {
        const storedResults = sessionStorage.getItem('cvAnalysisResults');
        
        if (storedResults) {
          const parsedResults = JSON.parse(storedResults);
          setAnalysisResults(parsedResults);
        } else {
          // Demo amaçlı örnek veri
          const demoResults: CVAnalysisResults = {
            success: true,
            fileName: 'example-cv.pdf',
            extractedSkills: ['JavaScript', 'React', 'Node.js', 'TypeScript', 'Project Management'],
            careerPaths: [
              {
                id: 1,
                pathName: 'Senior Software Engineer',
                description: 'Advance to a senior technical role with deep expertise in software development',
                requiredSkills: {
                  existing: ['JavaScript', 'React', 'Node.js'],
                  toAcquire: ['System Design', 'Team Leadership', 'Architecture Patterns']
                },
                timeToAchieve: '2-3 years',
                potentialRoles: ['Senior Developer', 'Tech Lead', 'Software Architect']
              },
              {
                id: 2,
                pathName: 'Engineering Manager',
                description: 'Transition to a management role overseeing development teams',
                requiredSkills: {
                  existing: ['Project Management', 'Communication'],
                  toAcquire: ['People Management', 'Resource Planning', 'Performance Reviews']
                },
                timeToAchieve: '3-4 years',
                potentialRoles: ['Team Lead', 'Engineering Manager', 'Director of Engineering']
              },
              {
                id: 3,
                pathName: 'Product Management',
                description: 'Shift to a product-focused role bridging technical and business needs',
                requiredSkills: {
                  existing: ['Technical Knowledge', 'Problem Solving'],
                  toAcquire: ['User Research', 'Market Analysis', 'Product Strategy']
                },
                timeToAchieve: '2-3 years',
                potentialRoles: ['Associate Product Manager', 'Product Manager', 'Senior Product Manager']
              }
            ]
          };
          setAnalysisResults(demoResults);
        }
      } catch (err) {
        console.error('Error fetching analysis results:', err);
        setError('Failed to load career path recommendations');
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, []);

  if (loading) {
    return (
      <div className="p-6 md:p-8 lg:p-10 flex flex-col items-center justify-center min-h-screen">
        <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 text-gray-600">Loading career path recommendations...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 md:p-8 lg:p-10 flex flex-col items-center justify-center min-h-screen">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md text-center">
          <h2 className="text-xl font-semibold text-red-700 mb-2">Error</h2>
          <p className="text-red-600 mb-4">{error}</p>
          <Link href="/cv-upload">
            <Button className="bg-blue-600 hover:bg-blue-700">Return to CV Upload</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 md:p-8 lg:p-10 bg-gradient-to-br from-gray-50 to-slate-100 min-h-screen">
      <div className="max-w-[1200px] mx-auto">
        <h1 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-2">Career Path Recommendations</h1>
        <p className="text-gray-600 mb-6">AI-driven career path suggestions based on CV analysis</p>
        
        {analysisResults && (
          <div className="mb-8">
            <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
              <h2 className="text-lg font-medium mb-4">Extracted Skills</h2>
              <div className="flex flex-wrap gap-2">
                {analysisResults.extractedSkills.map((skill, index) => (
                  <span 
                    key={index} 
                    className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm border border-blue-100"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {analysisResults?.careerPaths.map((path) => (
            <div 
              key={path.id} 
              className={`bg-white border rounded-2xl overflow-hidden shadow-lg transition-all duration-300 hover:shadow-xl ${selectedPath === path.id ? 'border-blue-400 ring-2 ring-blue-200' : 'border-gray-200'}`}
              onClick={() => setSelectedPath(path.id)}
            >
              <div className="p-6">
                <h2 className="text-xl font-semibold mb-2">{path.pathName}</h2>
                <p className="text-gray-600 mb-4">{path.description}</p>
                
                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium">Estimated Time</span>
                    <span>{path.timeToAchieve}</span>
                  </div>
                  <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-blue-500 to-indigo-600" 
                      style={{ width: path.id === 1 ? '70%' : path.id === 2 ? '50%' : '60%' }}
                    ></div>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <h3 className="text-sm font-medium mb-2">Current Skills</h3>
                    <div className="flex flex-wrap gap-1.5">
                      {path.requiredSkills.existing.map((skill, idx) => (
                        <span key={idx} className="px-2 py-0.5 bg-green-50 text-green-700 rounded text-xs border border-green-100">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-sm font-medium mb-2">Skills to Develop</h3>
                    <div className="flex flex-wrap gap-1.5">
                      {path.requiredSkills.toAcquire.map((skill, idx) => (
                        <span key={idx} className="px-2 py-0.5 bg-amber-50 text-amber-700 rounded text-xs border border-amber-100">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-gray-50 px-6 py-4 border-t border-gray-100">
                <div className="flex justify-between items-center">
                  <h3 className="text-sm font-medium">Potential Roles</h3>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="text-xs border-blue-200 text-blue-700 hover:bg-blue-50"
                    onClick={(e) => {
                      e.stopPropagation();
                      window.location.href = `/development-plan?pathId=${path.id}`;
                    }}
                  >
                    Create Plan
                  </Button>
                </div>
                <div className="mt-2">
                  {path.potentialRoles.map((role, idx) => (
                    <div key={idx} className="flex items-center text-sm text-gray-600">
                      <span className="mr-2">•</span>
                      <span>{role}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="flex justify-between">
          <Link href="/cv-upload">
            <Button variant="outline" className="border-gray-300">
              Back to CV Upload
            </Button>
          </Link>
          
          {selectedPath && (
            <Link href={`/development-plan?pathId=${selectedPath}`}>
              <Button className="bg-blue-600 hover:bg-blue-700">
                Create Training Plan
              </Button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
