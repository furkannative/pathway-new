import { NextResponse } from 'next/server';

// Skill type definition
interface Skill {
  id: string;
  name: string;
  resources: Resource[];
}

// Resource type definition
interface Resource {
  id: string;
  type: 'course' | 'shadowing' | 'community' | 'practice' | 'book' | 'webinar';
  title: string;
  description: string;
}

// Sample growth plan data for different job titles
const growthPlans: Record<string, { skills: Skill[] }> = {
  'Frontend Developer': {
    skills: [
      {
        id: '1',
        name: 'JavaScript Mastery',
        resources: [
          {
            id: '1',
            type: 'course',
            title: 'Advanced JavaScript Concepts',
            description: 'Deep dive into closures, prototypes, async/await, and modern JavaScript features.'
          },
          {
            id: '2',
            type: 'book',
            title: 'You Don\'t Know JS',
            description: 'A book series that explores JavaScript from the ground up.'
          },
          {
            id: '3',
            type: 'practice',
            title: 'Build a JavaScript Framework',
            description: 'Create a small framework to understand how libraries like React work under the hood.'
          }
        ]
      },
      {
        id: '2',
        name: 'Modern Frontend Frameworks',
        resources: [
          {
            id: '1',
            type: 'course',
            title: 'React Advanced Patterns',
            description: 'Learn advanced React patterns like compound components, render props, and hooks.'
          },
          {
            id: '2',
            type: 'community',
            title: 'Join Frontend Communities',
            description: 'Participate in React, Vue, or Angular communities to learn from peers.'
          },
          {
            id: '3',
            type: 'practice',
            title: 'Refactor Legacy Code',
            description: 'Take an existing project and refactor it using modern patterns and practices.'
          }
        ]
      }
    ]
  },
  'Backend Developer': {
    skills: [
      {
        id: '1',
        name: 'API Design',
        resources: [
          {
            id: '1',
            type: 'course',
            title: 'RESTful API Design',
            description: 'Learn best practices for designing scalable and maintainable APIs.'
          },
          {
            id: '2',
            type: 'book',
            title: 'API Design Patterns',
            description: 'A comprehensive guide to API design patterns and best practices.'
          },
          {
            id: '3',
            type: 'practice',
            title: 'Build a Microservice',
            description: 'Create a small microservice with well-designed API endpoints.'
          }
        ]
      },
      {
        id: '2',
        name: 'Database Optimization',
        resources: [
          {
            id: '1',
            type: 'course',
            title: 'Advanced SQL and NoSQL',
            description: 'Deep dive into database optimization, indexing, and query performance.'
          },
          {
            id: '2',
            type: 'shadowing',
            title: 'Shadow a Database Administrator',
            description: 'Learn from experienced DBAs about real-world database management.'
          },
          {
            id: '3',
            type: 'practice',
            title: 'Optimize a Slow Database',
            description: 'Identify and fix performance issues in an existing database.'
          }
        ]
      }
    ]
  },
  'Product Manager': {
    skills: [
      {
        id: '1',
        name: 'Product Strategy',
        resources: [
          {
            id: '1',
            type: 'course',
            title: 'Product Strategy Fundamentals',
            description: 'Learn how to develop and execute product strategies that align with business goals.'
          },
          {
            id: '2',
            type: 'book',
            title: 'Inspired: How to Create Products Customers Love',
            description: 'A comprehensive guide to building successful products.'
          },
          {
            id: '3',
            type: 'shadowing',
            title: 'Shadow a Senior Product Manager',
            description: 'Learn from experienced product managers about strategic decision-making.'
          }
        ]
      },
      {
        id: '2',
        name: 'User Research',
        resources: [
          {
            id: '1',
            type: 'course',
            title: 'User Research Methods',
            description: 'Learn various user research methods to understand customer needs.'
          },
          {
            id: '2',
            type: 'practice',
            title: 'Conduct User Interviews',
            description: 'Practice conducting user interviews and synthesizing findings.'
          },
          {
            id: '3',
            type: 'webinar',
            title: 'Data-Driven Product Decisions',
            description: 'Learn how to use data to inform product decisions.'
          }
        ]
      }
    ]
  },
  'UI/UX Designer': {
    skills: [
      {
        id: '1',
        name: 'User-Centered Design',
        resources: [
          {
            id: '1',
            type: 'course',
            title: 'Human-Centered Design',
            description: 'Learn the principles of designing products that meet user needs.'
          },
          {
            id: '2',
            type: 'book',
            title: 'Don\'t Make Me Think',
            description: 'A classic guide to web usability and user experience design.'
          },
          {
            id: '3',
            type: 'practice',
            title: 'Redesign a Poor User Experience',
            description: 'Identify and fix usability issues in an existing product.'
          }
        ]
      },
      {
        id: '2',
        name: 'Design Systems',
        resources: [
          {
            id: '1',
            type: 'course',
            title: 'Building Design Systems',
            description: 'Learn how to create and maintain scalable design systems.'
          },
          {
            id: '2',
            type: 'community',
            title: 'Join Design Communities',
            description: 'Participate in design communities to learn from peers and share work.'
          },
          {
            id: '3',
            type: 'practice',
            title: 'Create a Component Library',
            description: 'Build a reusable component library following design system principles.'
          }
        ]
      }
    ]
  },
  'Data Scientist': {
    skills: [
      {
        id: '1',
        name: 'Machine Learning',
        resources: [
          {
            id: '1',
            type: 'course',
            title: 'Applied Machine Learning',
            description: 'Learn practical machine learning techniques and their applications.'
          },
          {
            id: '2',
            type: 'book',
            title: 'Hands-On Machine Learning',
            description: 'A practical guide to implementing machine learning algorithms.'
          },
          {
            id: '3',
            type: 'practice',
            title: 'Build a Predictive Model',
            description: 'Create a machine learning model to solve a real-world problem.'
          }
        ]
      },
      {
        id: '2',
        name: 'Data Visualization',
        resources: [
          {
            id: '1',
            type: 'course',
            title: 'Data Visualization Techniques',
            description: 'Learn how to effectively communicate insights through visualizations.'
          },
          {
            id: '2',
            type: 'community',
            title: 'Join Data Visualization Communities',
            description: 'Participate in communities focused on data visualization.'
          },
          {
            id: '3',
            type: 'practice',
            title: 'Create an Interactive Dashboard',
            description: 'Build an interactive dashboard to visualize complex data.'
          }
        ]
      }
    ]
  },
  'DevOps Engineer': {
    skills: [
      {
        id: '1',
        name: 'Infrastructure as Code',
        resources: [
          {
            id: '1',
            type: 'course',
            title: 'Terraform and Infrastructure as Code',
            description: 'Learn how to manage infrastructure using code.'
          },
          {
            id: '2',
            type: 'book',
            title: 'Infrastructure as Code: Managing Servers in the Cloud',
            description: 'A comprehensive guide to infrastructure automation.'
          },
          {
            id: '3',
            type: 'practice',
            title: 'Automate Infrastructure Deployment',
            description: 'Create infrastructure as code templates for a sample application.'
          }
        ]
      },
      {
        id: '2',
        name: 'Containerization and Orchestration',
        resources: [
          {
            id: '1',
            type: 'course',
            title: 'Docker and Kubernetes',
            description: 'Learn container technologies and orchestration.'
          },
          {
            id: '2',
            type: 'community',
            title: 'Join DevOps Communities',
            description: 'Participate in DevOps communities to learn best practices.'
          },
          {
            id: '3',
            type: 'practice',
            title: 'Containerize an Application',
            description: 'Convert a traditional application to use containers and orchestration.'
          }
        ]
      }
    ]
  },
  'Marketing Specialist': {
    skills: [
      {
        id: '1',
        name: 'Digital Marketing',
        resources: [
          {
            id: '1',
            type: 'course',
            title: 'Comprehensive Digital Marketing',
            description: 'Learn various digital marketing channels and strategies.'
          },
          {
            id: '2',
            type: 'book',
            title: 'Digital Marketing for Dummies',
            description: 'A beginner-friendly guide to digital marketing.'
          },
          {
            id: '3',
            type: 'practice',
            title: 'Create a Digital Marketing Campaign',
            description: 'Plan and execute a small digital marketing campaign.'
          }
        ]
      },
      {
        id: '2',
        name: 'Marketing Analytics',
        resources: [
          {
            id: '1',
            type: 'course',
            title: 'Marketing Analytics and Measurement',
            description: 'Learn how to measure and analyze marketing performance.'
          },
          {
            id: '2',
            type: 'webinar',
            title: 'Data-Driven Marketing',
            description: 'Learn how to use data to inform marketing decisions.'
          },
          {
            id: '3',
            type: 'practice',
            title: 'Analyze a Marketing Campaign',
            description: 'Analyze the results of a marketing campaign and provide recommendations.'
          }
        ]
      }
    ]
  }
};

// Default growth plan for unknown job titles
const defaultGrowthPlan = {
  skills: [
    {
      id: '1',
      name: 'Professional Development',
      resources: [
        {
          id: '1',
          type: 'course',
          title: 'Career Development Fundamentals',
          description: 'Learn strategies for career growth and professional development.'
        },
        {
          id: '2',
          type: 'book',
          title: 'The 7 Habits of Highly Effective People',
          description: 'A classic guide to personal and professional effectiveness.'
        },
        {
          id: '3',
          type: 'practice',
          title: 'Set Professional Goals',
          description: 'Define clear, achievable professional goals and create an action plan.'
        }
      ]
    },
    {
      id: '2',
      name: 'Industry Knowledge',
      resources: [
        {
          id: '1',
          type: 'course',
          title: 'Industry Trends and Best Practices',
          description: 'Stay updated on the latest trends and best practices in your industry.'
        },
        {
          id: '2',
          type: 'community',
          title: 'Join Professional Communities',
          description: 'Participate in communities related to your field to learn from peers.'
        },
        {
          id: '3',
          type: 'webinar',
          title: 'Industry Expert Talks',
          description: 'Attend webinars featuring industry experts sharing insights and knowledge.'
        }
      ]
    }
  ]
};

export async function POST(request: Request) {
  try {
    const { jobTitle, timeframe, skills } = await request.json();
    
    // Find the growth plan for the specified job title or use the default
    const growthPlan = growthPlans[jobTitle] || defaultGrowthPlan;
    
    // Add metadata to the response
    const response = {
      jobTitle,
      timeframe,
      selectedSkills: skills,
      growthPlan
    };
    
    return NextResponse.json(response);
  } catch (error) {
    console.error('Error generating growth plan:', error);
    return NextResponse.json(
      { error: 'Failed to generate growth plan' },
      { status: 500 }
    );
  }
}
