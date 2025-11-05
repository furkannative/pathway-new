import { NextRequest } from 'next/server';
import OpenAI from 'openai';

interface CareerRequest {
  resumeInfo: {
    resumeText: string;
    analysis: string;
  };
  context: string;
}

// Create OpenAI client with Together.ai API key
const together = new OpenAI({
  apiKey: '4ba082c2f07c49ea9b81466ff3c75318dc1a0201b2a134d0ecb8e7601896ab59',
  baseURL: 'https://api.together.xyz/v1',
});

export async function POST(request: NextRequest) {
  try {
    const { resumeInfo, context } = (await request.json()) as CareerRequest;
    
    console.log('Received career path request');
    console.log('Resume analysis:', resumeInfo.analysis);
    console.log('Additional context:', context);
    
    // Create a detailed prompt for the AI
    const prompt = `
Based on this resume information and additional context, suggest 6 career paths that would be a good fit.

Resume analysis: ${resumeInfo.analysis}

Additional context from the user: ${context || "No additional context provided."}

For each career path, provide the following information in a structured JSON format:
1. Job title
2. Brief job description (1-2 sentences)
3. Timeline to get job-ready (e.g., "3-6 months")
4. Salary range (e.g., "$60k-$80k")
5. Difficulty level (Low, Medium, or High)
6. A detailed roadmap with specific steps to achieve this career (provide as a string with bullet points)
7. Why this career is a good fit based on the resume (provide as a string with bullet points)

Return ONLY the JSON array with exactly 6 career options. Each career should have these fields: 
jobTitle, jobDescription, timeline, salary, difficulty, roadmap, whyGoodFit.

The format should be:
[
  {
    "jobTitle": "Career Title",
    "jobDescription": "Brief description",
    "timeline": "X-Y months",
    "salary": "$XXk-$YYk",
    "difficulty": "Low/Medium/High",
    "roadmap": "• Step 1\\n• Step 2\\n• Step 3\\n• Step 4\\n• Step 5",
    "whyGoodFit": "• Reason 1\\n• Reason 2\\n• Reason 3"
  },
  ...
]
`;

    console.log('Calling Together.ai API...');
    
    try {
      // Call the Together.ai API
      const completion = await together.chat.completions.create({
        model: "mistralai/Mixtral-8x7B-Instruct-v0.1",
        messages: [
          {
            role: "system",
            content: "You are a career advisor that provides structured career path recommendations in JSON format."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 2000
      });
      
      console.log('Together.ai API response received');
      
      // Extract the JSON content from the response
      const responseContent = completion.choices[0].message.content || '';
      console.log('Raw API response:', responseContent);
      
      // Try to extract JSON from the response
      let jsonMatch;
      let parsedData;
      
      try {
        // First, try to parse the entire response as JSON
        parsedData = JSON.parse(responseContent);
        console.log('Successfully parsed entire response as JSON');
      } catch (parseError) {
        console.log('Could not parse entire response as JSON, trying to extract JSON portion');
        
        // Try to extract JSON array using regex
        jsonMatch = responseContent.match(/\[\s*\{[\s\S]*\}\s*\]/);
        
        if (jsonMatch) {
          try {
            parsedData = JSON.parse(jsonMatch[0]);
            console.log('Successfully extracted and parsed JSON from response');
          } catch (extractError) {
            console.error('Error parsing extracted JSON:', extractError);
            throw new Error('Failed to parse JSON from response');
          }
        } else {
          console.error('No JSON array found in response');
          throw new Error('No JSON array found in response');
        }
      }
      
      // Validate and format the parsed data
      if (Array.isArray(parsedData)) {
        const formattedData = parsedData.map(career => ({
          jobTitle: career.jobTitle || 'Unknown Job Title',
          jobDescription: career.jobDescription || 'No description available',
          timeline: career.timeline || '3-6 months',
          salary: career.salary || '$50k-$80k',
          difficulty: career.difficulty || 'Medium',
          roadmap: career.roadmap || '• Learn relevant skills\n• Build portfolio\n• Apply for jobs',
          whyGoodFit: career.whyGoodFit || '• Matches your experience\n• Aligns with your skills'
        }));
        
        console.log('Returning formatted career data');
        
        return new Response(JSON.stringify(formattedData), {
          status: 200,
          headers: {
            'Content-Type': 'application/json',
            'Cache-Control': 'no-store, max-age=0'
          }
        });
      } else {
        throw new Error('API response is not an array');
      }
      
    } catch (apiError) {
      console.error('Error calling Together.ai API:', apiError);
      
      // Fallback to mock data if API call fails
      console.log('Falling back to mock career data');
      
      const mockCareers = [
        {
          jobTitle: "Full Stack Developer",
          jobDescription: "Builds and maintains both front-end and back-end components of web applications.",
          timeline: "6-9 months",
          salary: "$80k-$120k",
          difficulty: "Medium",
          roadmap: "• Master JavaScript, HTML, CSS fundamentals\n• Learn React for frontend development\n• Study Node.js and Express for backend\n• Learn database management (MongoDB, PostgreSQL)\n• Build full-stack projects for your portfolio\n• Practice with API integration\n• Learn deployment and CI/CD workflows",
          whyGoodFit: "• Strong foundation in software engineering\n• Experience with React and Node.js\n• Demonstrated ability to work on complex applications\n• Experience with CI/CD pipelines\n• Team leadership experience transfers well"
        },
        {
          jobTitle: "DevOps Engineer",
          jobDescription: "Implements and manages CI/CD pipelines and infrastructure automation.",
          timeline: "4-8 months",
          salary: "$90k-$130k",
          difficulty: "High",
          roadmap: "• Learn Linux fundamentals and shell scripting\n• Master Git and version control workflows\n• Study containerization with Docker\n• Learn Kubernetes for container orchestration\n• Explore infrastructure as code (Terraform, CloudFormation)\n• Study CI/CD tools (Jenkins, GitHub Actions)\n• Learn cloud platforms (AWS, Azure, GCP)\n• Practice monitoring and logging solutions",
          whyGoodFit: "• Direct experience with CI/CD pipelines\n• Strong technical background in software development\n• Experience with GitHub Actions\n• Understanding of deployment processes\n• Team leadership skills valuable for DevOps culture"
        },
        {
          jobTitle: "Frontend Developer",
          jobDescription: "Specializes in creating responsive and interactive user interfaces for web applications.",
          timeline: "3-6 months",
          salary: "$70k-$100k",
          difficulty: "Medium",
          roadmap: "• Master HTML, CSS, and JavaScript\n• Learn a modern frontend framework (React)\n• Study responsive design principles\n• Learn state management (Redux, Context API)\n• Practice UI/UX principles\n• Build portfolio projects\n• Learn testing frameworks (Jest, React Testing Library)\n• Study performance optimization techniques",
          whyGoodFit: "• Experience with React development\n• Worked on web applications\n• Collaborated with UX designers\n• Implemented responsive UI components\n• Can quickly adapt to new frontend technologies"
        },
        {
          jobTitle: "Backend Developer",
          jobDescription: "Focuses on server-side logic, databases, and application architecture.",
          timeline: "4-7 months",
          salary: "$75k-$110k",
          difficulty: "Medium",
          roadmap: "• Master a backend language (Node.js, Python, Java)\n• Learn database design and management\n• Study API development (REST, GraphQL)\n• Learn authentication and authorization\n• Practice server deployment and scaling\n• Study microservices architecture\n• Learn message queues and background processing\n• Build backend projects for your portfolio",
          whyGoodFit: "• Built RESTful APIs with Node.js\n• Experience with database optimization\n• Strong problem-solving skills\n• Experience with Express framework\n• Knowledge of multiple database systems"
        },
        {
          jobTitle: "Cloud Solutions Architect",
          jobDescription: "Designs and implements cloud infrastructure and migration strategies.",
          timeline: "8-12 months",
          salary: "$100k-$150k",
          difficulty: "High",
          roadmap: "• Learn cloud fundamentals (AWS, Azure, or GCP)\n• Study networking and security in cloud environments\n• Master infrastructure as code\n• Learn containerization and orchestration\n• Study serverless architecture\n• Get cloud certifications (AWS Solutions Architect, Azure Architect)\n• Practice designing scalable and resilient systems\n• Learn cost optimization strategies",
          whyGoodFit: "• Experience with cloud technologies\n• Understanding of scalable applications\n• Problem-solving and architectural thinking\n• Experience with Docker and deployment\n• Strong technical background in software development"
        },
        {
          jobTitle: "Technical Product Manager",
          jobDescription: "Bridges the gap between technical teams and business stakeholders to guide product development.",
          timeline: "5-9 months",
          salary: "$85k-$130k",
          difficulty: "Medium",
          roadmap: "• Learn product management fundamentals\n• Study agile methodologies\n• Develop user story and requirements writing skills\n• Learn product analytics and metrics\n• Practice stakeholder management\n• Study product roadmap development\n• Learn technical communication\n• Build experience with product management tools",
          whyGoodFit: "• Technical background combined with leadership experience\n• Led a team of developers\n• Experience with project timelines and deliverables\n• Understanding of development processes\n• Ability to communicate technical concepts"
        }
      ];
      
      return new Response(JSON.stringify(mockCareers), {
        status: 200,
        headers: {
          'Content-Type': 'application/json',
          'Cache-Control': 'no-store, max-age=0'
        }
      });
    }
    
  } catch (error) {
    console.error('Error in getCareers API:', error);
    return new Response(JSON.stringify({ error: 'Failed to generate career paths' }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }
}
