import { memo } from 'react';
import { Handle, Position } from 'reactflow';
import type { NodeProps } from 'reactflow';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from './ui/button';
import { useRouter } from 'next/navigation';

type CareerNodeProps = {
  jobTitle?: string;
  jobDescription?: string;
  timeline?: string;
  salary?: string;
  difficulty?: string;
  connectPosition?: string;
  label?: string;
  workRequired?: string;
  aboutTheRole?: string;
  whyGoodFit?: string;
  roadmap?: string;
};

function CareerNode({ data }: NodeProps<CareerNodeProps>) {
  const router = useRouter();
  const {
    jobTitle,
    jobDescription,
    timeline,
    salary,
    difficulty,
    connectPosition,
    workRequired,
    aboutTheRole,
    whyGoodFit,
    roadmap,
  } = data;
  const position = connectPosition === 'top' ? Position.Top : Position.Bottom;

  // Parse roadmap string into bullet points
  const roadmapItems = roadmap?.split('\n').filter(item => item.trim() !== '') || [];

  const handleSaveChanges = () => {
    // Encode career data for URL parameters
    const params = new URLSearchParams();
    if (jobTitle) params.append('jobTitle', jobTitle);
    if (jobDescription) params.append('jobDescription', jobDescription);
    if (timeline) params.append('timeline', timeline);
    if (salary) params.append('salary', salary);
    if (difficulty) params.append('difficulty', difficulty);
    if (workRequired) params.append('workRequired', workRequired);
    if (roadmap) params.append('roadmap', roadmap);
    
    // Navigate to customize page with career data
    router.push(`/customize?${params.toString()}`);
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <div className='border border-gray-300 rounded-2xl py-4 px-7 max-w-[350px] bg-gray-50'>
          <Handle type='target' position={position} />
          <h1 className='text-2xl font-bold mb-2'>{jobTitle}</h1>
          <p className='mb-4 font-light'>{jobDescription}</p>
          <div className='flex flex-col gap-1'>
            <div className='flex justify-between'>
              <div className='font-light'>TIMELINE:</div>
              <div className='font-medium text-lg'>{timeline}</div>
            </div>
            <div className='flex justify-between'>
              <div className='font-light'>SALARY:</div>
              <div className='font-medium text-lg'>{salary}</div>
            </div>
            <div className='flex justify-between'>
              <div className='font-light'>DIFFICULTY:</div>
              <div
                className={`font-semibold ${
                  difficulty?.toLowerCase() == 'low'
                    ? 'text-green-600'
                    : difficulty?.toLowerCase() == 'high'
                    ? 'text-red-600'
                    : 'text-orange-600'
                } text-lg`}
              >
                {difficulty}
              </div>
            </div>
          </div>
        </div>
      </DialogTrigger>
      <DialogContent className='sm:max-w-6xl'>
        <DialogHeader>
          <DialogTitle className='flex justify-between'>
            <div className='flex items-center gap-3'>
              <span className='text-2xl'>{jobTitle ?? 'SEO Specialist'}</span>
              <span className='border rounded-3xl border-gray-200 px-3 py-1 text-sm'>
                {timeline}
              </span>
              <span className='border rounded-3xl border-gray-200 px-3 py-1 text-sm'>
                {salary}
              </span>
              <span
                className={`border rounded-3xl border-gray-200 px-3 py-1 text-sm font-semibold ${
                  difficulty?.toLowerCase() == 'low'
                    ? 'text-green-600'
                    : difficulty?.toLowerCase() == 'high'
                    ? 'text-red-600'
                    : 'text-orange-600'
                } text-lg`}
              >
                {difficulty}
              </span>
            </div>
            <div className='flex items-center gap-3 mr-5'>
              <div className='font-bold'>Work Required:</div>
              <span className='border rounded-3xl border-gray-200 px-3 py-1 text-sm'>
                {workRequired ?? '10-20 hrs/week'}
              </span>
            </div>
          </DialogTitle>
        </DialogHeader>
        <div className='flex gap-7 border-t border-black pt-6'>
          <div className='flex flex-col gap-4 w-2/5'>
            <div>
              <h2 className='text-lg font-semibold mb-2'>
                What's a {jobTitle}?
              </h2>
              <p>
                {aboutTheRole ?? jobDescription}
              </p>
            </div>
            <div>
              <h2 className='text-lg font-semibold mb-2 mt-6'>
                Why it's a good fit
              </h2>
              <p>{whyGoodFit || "No fit information available"}</p>
            </div>
          </div>
          <div className='w-3/5'>
            <h2 className='text-lg font-semibold mb-2'>Roadmap</h2>
            <div className='flex flex-col gap-2'>
              {roadmapItems.length > 0 ? (
                <ul className='list-disc ml-4'>
                  {roadmapItems.map((item, index) => (
                    <li key={index} className='mb-2'>{item}</li>
                  ))}
                </ul>
              ) : (
                <p>Roadmap not available</p>
              )}
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button type='submit' onClick={handleSaveChanges}>Save changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default memo(CareerNode);
