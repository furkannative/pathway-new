'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"; // Import table components
import { Lightbulb, BookOpen, TrendingUp, BarChart3, Users, Target, CheckCircle, UsersRound, Percent } from 'lucide-react';

// Dummy data for dashboard cards
const skillRecommendations = [
  { id: 1, department: 'Marketing', skill: 'AI Content Strategy', description: 'Leverage AI for enhanced content.' },
  { id: 2, department: 'Sales', skill: 'Consultative Selling', description: 'Build deeper client relationships.' },
  { id: 3, department: 'Engineering', skill: 'Cloud Security', description: 'Ensure robust cloud security.' },
];

const recommendedTrainings = [
  { id: 1, title: 'Data Analysis with Python', provider: 'Coursera', icon: '📊' },
  { id: 2, title: 'Leadership Communication', provider: 'Internal', icon: '🗣️' },
  { id: 3, title: 'PMP Prep Course', provider: 'Udemy', icon: '📜' },
];

const ongoingTrainings = [
  { id: 1, user: 'Ayşe Y.', title: 'Agile Masterclass', progress: 75 },
  { id: 2, user: 'Mehmet Ö.', title: 'Cybersecurity Essentials', progress: 40 },
  { id: 3, user: 'Fatma D.', title: 'Financial Modeling', progress: 90 },
];

const teamAnalysis = {
  department: 'Sales Team',
  strength: 'High CRM proficiency.',
  opportunity: 'Advanced negotiation skills.',
};

// Dummy data for stats card
const keyStats = [
    { id: 1, title: 'Avg. Training Completion', value: '82%', icon: Percent, color: 'text-green-600' },
    { id: 2, title: 'Active Learners', value: '156', icon: UsersRound, color: 'text-blue-600' },
    { id: 3, title: 'Skills Added (Last 30d)', value: '25', icon: CheckCircle, color: 'text-purple-600' },
];

// Dummy data for table card
const departmentSkills = [
    { id: 1, department: 'Engineering', topSkill: 'Backend Development', avgLevel: 'Advanced', trend: '↑' },
    { id: 2, department: 'Marketing', topSkill: 'SEO Optimization', avgLevel: 'Intermediate', trend: '→' },
    { id: 3, department: 'Sales', topSkill: 'CRM Management', avgLevel: 'Advanced', trend: '↑' },
    { id: 4, department: 'HR', topSkill: 'Talent Acquisition', avgLevel: 'Intermediate', trend: '↓' },
];

export default function HomePage() { // Renamed component

  return (
    // Main container with WHITE background and padding
    <div className="p-6 md:p-8 lg:p-10 bg-white min-h-screen">
      {/* Dashboard Header */}
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-semibold text-gray-800">Talent Development Dashboard</h1>
        <p className="text-sm text-gray-600 mt-1">Overview of skills, trainings, and team insights.</p>
      </div>

      {/* Grid for Dashboard Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {/* Card 1: Skill Opportunities - Light Blue BG */}
        <div className="bg-blue-50 p-4 rounded-lg shadow-sm border border-blue-100 hover:shadow-md transition-shadow duration-300">
          <div className="flex items-center mb-3 pb-2 border-b border-blue-100">
            <Lightbulb className="h-5 w-5 text-blue-500 mr-2" />
            <h2 className="text-lg font-medium text-gray-700">Skill Opportunities</h2>
          </div>
          <div className="space-y-3">
            {skillRecommendations.map((rec) => (
              <div key={rec.id} className="text-sm">
                <p className="font-semibold text-gray-800">{rec.department}: <span className="font-medium text-blue-600">{rec.skill}</span></p>
                <p className="text-gray-600 text-xs mt-0.5">{rec.description}</p>
              </div>
            ))}
          </div>
           <Button variant="link" size="sm" className="mt-3 p-0 h-auto text-blue-600 hover:text-blue-700 text-xs">View All →</Button>
        </div>

        {/* Card 2: Recommended Trainings - Light Green BG */}
        <div className="bg-green-50 p-4 rounded-lg shadow-sm border border-green-100 hover:shadow-md transition-shadow duration-300">
          <div className="flex items-center mb-3 pb-2 border-b border-green-100">
            <BookOpen className="h-5 w-5 text-green-500 mr-2" />
            <h2 className="text-lg font-medium text-gray-700">Recommended Trainings</h2>
          </div>
          <div className="space-y-3">
            {recommendedTrainings.map((training) => (
              <div key={training.id} className="flex items-center text-sm">
                <span className="mr-2 text-lg">{training.icon}</span>
                <div>
                    <p className="font-medium text-gray-800">{training.title}</p>
                    <p className="text-xs text-gray-500">Provider: {training.provider}</p>
                </div>
              </div>
            ))}
          </div>
          <Button variant="link" size="sm" className="mt-3 p-0 h-auto text-green-600 hover:text-green-700 text-xs">Explore Catalog →</Button>
        </div>

        {/* Card 3: Ongoing Development - Light Purple BG */}
        <div className="bg-purple-50 p-4 rounded-lg shadow-sm border border-purple-100 hover:shadow-md transition-shadow duration-300">
          <div className="flex items-center mb-3 pb-2 border-b border-purple-100">
            <TrendingUp className="h-5 w-5 text-purple-500 mr-2" />
            <h2 className="text-lg font-medium text-gray-700">Ongoing Development</h2>
          </div>
          <div className="space-y-3">
            {ongoingTrainings.map((training) => (
              <div key={training.id} className="text-sm">
                <div className="flex justify-between items-center mb-1">
                  <p className="font-medium text-gray-800">{training.user}</p>
                  <span className="text-xs font-semibold text-purple-600">{training.progress}%</span>
                </div>
                <p className="text-gray-600 text-xs mb-1">{training.title}</p>
                <div className="w-full bg-gray-200 rounded-full h-1.5">
                  <div className="bg-purple-500 h-1.5 rounded-full" style={{ width: `${training.progress}%` }}></div>
                </div>
              </div>
            ))}
          </div>
           <Button variant="link" size="sm" className="mt-3 p-0 h-auto text-purple-600 hover:text-purple-700 text-xs">Track Progress →</Button>
        </div>

        {/* Card 4: Key Stats - White BG */}
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-300">
          <div className="flex items-center mb-3 pb-2 border-b border-gray-100">
            <BarChart3 className="h-5 w-5 text-yellow-500 mr-2" />
            <h2 className="text-lg font-medium text-gray-700">Key Statistics</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {keyStats.map((stat) => (
              <div key={stat.id} className="text-center p-2 bg-gray-50 rounded">
                <stat.icon className={`h-6 w-6 ${stat.color} mx-auto mb-1`} />
                <p className="text-xl font-semibold text-gray-800">{stat.value}</p>
                <p className="text-xs text-gray-500 mt-0.5">{stat.title}</p>
              </div>
            ))}
          </div>
           <Button variant="link" size="sm" className="mt-3 p-0 h-auto text-yellow-600 hover:text-yellow-700 text-xs">View Full Report →</Button>
        </div>

        {/* Card 5: Department Skills Table - White BG, Full Width on Medium */}
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-300 md:col-span-2">
          <div className="flex items-center mb-3 pb-2 border-b border-gray-100">
            <Users className="h-5 w-5 text-indigo-500 mr-2" />
            <h2 className="text-lg font-medium text-gray-700">Department Skill Levels</h2>
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[150px]">Department</TableHead>
                <TableHead>Top Skill</TableHead>
                <TableHead>Avg. Level</TableHead>
                <TableHead className="text-right">Trend</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {departmentSkills.map((skill) => (
                <TableRow key={skill.id}>
                  <TableCell className="font-medium">{skill.department}</TableCell>
                  <TableCell>{skill.topSkill}</TableCell>
                  <TableCell>{skill.avgLevel}</TableCell>
                  <TableCell className={`text-right font-semibold ${skill.trend === '↑' ? 'text-green-600' : skill.trend === '↓' ? 'text-red-600' : 'text-gray-500'}`}>{skill.trend}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <Button variant="link" size="sm" className="mt-3 p-0 h-auto text-indigo-600 hover:text-indigo-700 text-xs">Detailed Skill Matrix →</Button>
        </div>

        {/* Card 6: Upload CV / Call to Action - Gradient BG */}
        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-4 rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300 flex flex-col justify-center items-center text-center">
           <Target className="h-8 w-8 mb-2" />
           <h2 className="text-lg font-semibold mb-1">Plan a Career Path?</h2>
           <p className="text-sm opacity-90 mb-3">Upload a CV to explore growth trajectories.</p>
           <Button
            asChild
            variant="secondary" // Use a contrasting variant
            className="bg-white text-blue-600 hover:bg-gray-100 font-medium"
           >
             <Link href="/upload-cv"> {/* Assuming a future route */}
               Upload CV
             </Link>
           </Button>
        </div>
      </div>
    </div>
  );
}
