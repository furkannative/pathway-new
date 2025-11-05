import { normalizeText } from '@/lib/utils';
import { NextRequest } from 'next/server';
import OpenAI from 'openai';

interface PDFParseRequest {
  resumeUrl: string;
  resumeText?: string;
}

// Create OpenAI client with Together.ai API key
const together = new OpenAI({
  apiKey: '4ba082c2f07c49ea9b81466ff3c75318dc1a0201b2a134d0ecb8e7601896ab59',
  baseURL: 'https://api.together.xyz/v1',
});

export async function POST(request: NextRequest) {
  const requestData = (await request.json()) as PDFParseRequest;
  const { resumeUrl, resumeText } = requestData;

  try {
    console.log('Received PDF parse request for URL:', resumeUrl);
    
    // Use the provided resumeText if available, otherwise use mock data
    // In a production environment, you would use a PDF parsing library that works in serverless environments
    let textToAnalyze = '';
    
    if (resumeText && resumeText.trim().length > 0) {
      console.log('Using provided resume text');
      textToAnalyze = resumeText;
    } else {
      console.log('No resume text provided, using mock data');
      textToAnalyze = `
John Doe
Software Engineer
john.doe@example.com | (123) 456-7890 | linkedin.com/in/johndoe

SUMMARY
Experienced software engineer with 5+ years of experience in full-stack development, 
specializing in React, Node.js, and cloud technologies. Strong problem-solving skills 
and a passion for creating efficient, scalable applications.

EXPERIENCE
Senior Software Engineer | Tech Solutions Inc. | Jan 2020 - Present
- Developed and maintained multiple web applications using React and TypeScript
- Implemented CI/CD pipelines using GitHub Actions, reducing deployment time by 40%
- Led a team of 3 junior developers, providing mentorship and code reviews

Software Developer | Digital Innovations | Mar 2018 - Dec 2019
- Built RESTful APIs using Node.js and Express
- Collaborated with UX designers to implement responsive UI components
- Optimized database queries, improving application performance by 30%

EDUCATION
Bachelor of Science in Computer Science
University of Technology | Graduated: May 2018

SKILLS
Programming: JavaScript, TypeScript, Python, Java
Frontend: React, Redux, HTML5, CSS3, SASS
Backend: Node.js, Express, MongoDB, PostgreSQL
Tools: Git, Docker, AWS, Azure, Jira
`;
    }

    const normalizedText = normalizeText(textToAnalyze);
    
    console.log('Calling Together.ai API...');
    
    // Now let's send this to Together.ai to analyze
    try {
      const completion = await together.chat.completions.create({
        model: "mistralai/Mixtral-8x7B-Instruct-v0.1",
        messages: [
          {
            role: "system",
            content: "You are a helpful assistant that analyzes resumes and provides detailed insights about skills, experience, and career potential."
          },
          {
            role: "user",
            content: `Please analyze this resume and provide a detailed summary of the person's skills, experience, education, and career potential: ${normalizedText}`
          }
        ],
        temperature: 0.7,
        max_tokens: 1000
      });
      
      console.log("Together.ai API response received");
      
      // Extract the AI's analysis
      const analysis = completion.choices[0].message.content;
      
      // Combine the original resume text with the AI analysis
      const enhancedData = {
        resumeText: normalizedText,
        analysis: analysis || "No analysis provided"
      };
      
      return new Response(JSON.stringify(enhancedData), {
        status: 200,
        headers: {
          'Content-Type': 'application/json',
          'Cache-Control': 'no-store, max-age=0'
        }
      });
      
    } catch (apiError) {
      console.error('Error calling Together.ai API:', apiError);
      
      // If API fails, fall back to just the resume text with a message
      return new Response(JSON.stringify({ 
        resumeText: normalizedText, 
        analysis: "Failed to analyze resume due to API error. Please try again later."
      }), {
        status: 200,
        headers: {
          'Content-Type': 'application/json',
          'Cache-Control': 'no-store, max-age=0'
        }
      });
    }
    
  } catch (error) {
    console.error('Error processing PDF:', error);
    return new Response(JSON.stringify({ error: 'Failed to process PDF' }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-store, max-age=0'
      }
    });
  }
}
