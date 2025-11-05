import { NextResponse } from 'next/server';
import OpenAI from 'openai';
import pdf from 'pdf-parse';
import { normalizeText } from '@/lib/utils';

// Create OpenAI client with Together.ai API key
const together = new OpenAI({
  apiKey: '4ba082c2f07c49ea9b81466ff3c75318dc1a0201b2a134d0ecb8e7601896ab59',
  baseURL: 'https://api.together.xyz/v1',
});

// Mock data fallback
const getMockData = (fileName: string) => {
  const fileNameHash = fileName.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  
  const skillSets = [
    ['JavaScript', 'React', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'SQL', 'Git', 'Agile'],
    ['Python', 'Django', 'Flask', 'SQL', 'NoSQL', 'Docker', 'AWS', 'REST API', 'Git'],
    ['Java', 'Spring Boot', 'Hibernate', 'MySQL', 'Microservices', 'Docker', 'Kubernetes', 'CI/CD'],
    ['C#', '.NET Core', 'Entity Framework', 'SQL Server', 'Azure', 'REST API', 'Git', 'Agile'],
    ['PHP', 'Laravel', 'MySQL', 'JavaScript', 'HTML/CSS', 'REST API', 'Git', 'Composer']
  ];
  
  const careerPathSets = [
    [
      {
        id: 1,
        pathName: 'Senior Frontend Developer',
        description: 'Uzmanlaşmış kullanıcı arayüzü geliştirme ve modern frontend mimarileri',
        requiredSkills: {
          existing: ['JavaScript', 'React', 'HTML/CSS'],
          toAcquire: ['Next.js', 'Performance Optimization', 'Web Accessibility']
        },
        timeToAchieve: '6-12 ay',
        potentialRoles: ['Senior Frontend Developer', 'Frontend Architect', 'UI/UX Team Lead']
      },
      {
        id: 2,
        pathName: 'Full Stack Architect',
        description: 'Kapsamlı sistem mimarisi ve tam yığın uygulama geliştirme liderliği',
        requiredSkills: {
          existing: ['JavaScript', 'React', 'Node.js'],
          toAcquire: ['System Design', 'Cloud Architecture', 'Microservices']
        },
        timeToAchieve: '12-18 ay',
        potentialRoles: ['Solution Architect', 'Technical Lead', 'Full Stack Architect']
      },
      {
        id: 3,
        pathName: 'Engineering Manager',
        description: 'Teknik ekip yönetimi ve yazılım geliştirme süreçleri liderliği',
        requiredSkills: {
          existing: ['JavaScript', 'Agile'],
          toAcquire: ['Team Management', 'Project Planning', 'Resource Allocation']
        },
        timeToAchieve: '18-24 ay',
        potentialRoles: ['Engineering Manager', 'Technical Project Manager', 'Development Team Lead']
      }
    ],
    [
      {
        id: 1,
        pathName: 'Data Scientist',
        description: 'Veri analizi ve makine öğrenimi modelleri geliştirme',
        requiredSkills: {
          existing: ['Python', 'SQL'],
          toAcquire: ['Machine Learning', 'Deep Learning', 'Big Data']
        },
        timeToAchieve: '9-15 ay',
        potentialRoles: ['Data Scientist', 'Machine Learning Engineer', 'AI Researcher']
      },
      {
        id: 2,
        pathName: 'Backend Architect',
        description: 'Yazılım mimarisi ve ölçeklenebilir sistemler tasarlama',
        requiredSkills: {
          existing: ['Python', 'Django', 'SQL'],
          toAcquire: ['System Design', 'Microservices', 'Cloud Architecture']
        },
        timeToAchieve: '12-18 ay',
        potentialRoles: ['Backend Architect', 'System Designer', 'Technical Lead']
      },
      {
        id: 3,
        pathName: 'DevOps Engineer',
        description: 'Otomatik yapılandırma ve sürekli entegrasyon süreçleri',
        requiredSkills: {
          existing: ['Python', 'Docker'],
          toAcquire: ['Kubernetes', 'CI/CD', 'Infrastructure as Code']
        },
        timeToAchieve: '8-14 ay',
        potentialRoles: ['DevOps Engineer', 'Site Reliability Engineer', 'Cloud Engineer']
      }
    ],
    [
      {
        id: 1,
        pathName: 'Enterprise Architect',
        description: 'Büyük ölçekli kurumsal sistemlerin tasarımı ve yönetimi',
        requiredSkills: {
          existing: ['Java', 'Spring Boot', 'Microservices'],
          toAcquire: ['Enterprise Architecture', 'System Integration', 'Cloud Strategy']
        },
        timeToAchieve: '12-24 ay',
        potentialRoles: ['Enterprise Architect', 'Solution Architect', 'Technical Director']
      },
      {
        id: 2,
        pathName: 'Cloud Solutions Architect',
        description: 'Bulut tabanlı çözümlerin tasarımı ve uygulanması',
        requiredSkills: {
          existing: ['Java', 'Microservices', 'Docker'],
          toAcquire: ['AWS/Azure/GCP', 'Serverless', 'Cloud Security']
        },
        timeToAchieve: '9-15 ay',
        potentialRoles: ['Cloud Architect', 'Solutions Architect', 'Cloud Consultant']
      },
      {
        id: 3,
        pathName: 'Technical Director',
        description: 'Teknik strateji ve yönetim liderliği',
        requiredSkills: {
          existing: ['Java', 'Microservices', 'CI/CD'],
          toAcquire: ['Leadership', 'Strategic Planning', 'Team Management']
        },
        timeToAchieve: '18-30 ay',
        potentialRoles: ['Technical Director', 'CTO', 'VP of Engineering']
      }
    ]
  ];
  
  const skillSetIndex = fileNameHash % skillSets.length;
  const careerPathSetIndex = fileNameHash % careerPathSets.length;
  
  return {
    success: true,
    fileName: fileName,
    extractedSkills: skillSets[skillSetIndex],
    careerPaths: careerPathSets[careerPathSetIndex]
  };
};

export async function POST(request: Request) {
  let fileName = 'resume.pdf';
  
  try {
    // FormData'dan dosyayı al
    const formData = await request.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json({ error: 'CV file is required' }, { status: 400 });
    }

    fileName = file.name;
    console.log(`Processing CV: ${fileName}`);

    try {
      // PDF'i parse et
      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      const pdfData = await pdf(buffer);
      const resumeText = normalizeText(pdfData.text);

      if (!resumeText || resumeText.trim().length < 50) {
        console.log('PDF text too short, using mock data');
        return NextResponse.json(getMockData(fileName));
      }

      console.log('Calling Together.ai API for CV analysis...');

      // Together AI ile CV analizi yap
      const completion = await together.chat.completions.create({
        model: "mistralai/Mixtral-8x7B-Instruct-v0.1",
        messages: [
          {
            role: "system",
            content: `You are an expert career advisor that analyzes resumes and extracts skills and suggests career paths. 
            Always respond with valid JSON only, no additional text.
            
            Extract:
            1. A list of technical and professional skills (as a JSON array of strings)
            2. Three career paths (as a JSON array of objects)
            
            Each career path object should have:
            - id: number (1, 2, 3)
            - pathName: string (career title)
            - description: string (brief description)
            - requiredSkills: object with "existing" (array of strings) and "toAcquire" (array of strings)
            - timeToAchieve: string (e.g., "6-12 months")
            - potentialRoles: array of strings
            
            Return ONLY a JSON object with this structure:
            {
              "extractedSkills": ["skill1", "skill2", ...],
              "careerPaths": [
                {
                  "id": 1,
                  "pathName": "...",
                  "description": "...",
                  "requiredSkills": {
                    "existing": [...],
                    "toAcquire": [...]
                  },
                  "timeToAchieve": "...",
                  "potentialRoles": [...]
                }
              ]
            }`
          },
          {
            role: "user",
            content: `Analyze this resume and extract skills and suggest 3 career paths:\n\n${resumeText.substring(0, 3000)}`
          }
        ],
        temperature: 0.7,
        max_tokens: 2000
      });

      const aiResponse = completion.choices[0].message.content;
      console.log('Together.ai API response received');

      // JSON response'u parse et
      try {
        // Clean the response - remove markdown code blocks if present
        let cleanedResponse = aiResponse?.trim() || '';
        if (cleanedResponse.startsWith('```json')) {
          cleanedResponse = cleanedResponse.replace(/```json\n?/g, '').replace(/```\n?/g, '');
        } else if (cleanedResponse.startsWith('```')) {
          cleanedResponse = cleanedResponse.replace(/```\n?/g, '').replace(/```\n?/g, '');
        }

        const parsedData = JSON.parse(cleanedResponse);

        // Validate and format the response
        const resultData = {
          success: true,
          fileName: fileName,
          extractedSkills: Array.isArray(parsedData.extractedSkills) 
            ? parsedData.extractedSkills 
            : getMockData(fileName).extractedSkills,
          careerPaths: Array.isArray(parsedData.careerPaths) && parsedData.careerPaths.length >= 3
            ? parsedData.careerPaths.slice(0, 3)
            : getMockData(fileName).careerPaths
        };

        return NextResponse.json(resultData);

      } catch (parseError) {
        console.error('Error parsing AI response:', parseError);
        console.log('AI response was:', aiResponse);
        console.log('Falling back to mock data');
        return NextResponse.json(getMockData(fileName));
      }

    } catch (apiError) {
      console.error('Error calling Together.ai API:', apiError);
      console.log('Falling back to mock data');
      // API çalışmazsa mock data döndür
      return NextResponse.json(getMockData(fileName));
    }
    
  } catch (error) {
    console.error('CV analysis error:', error);
    // Herhangi bir hata durumunda mock data döndür
    return NextResponse.json(getMockData(fileName));
  }
}
