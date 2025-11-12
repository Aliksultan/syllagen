import { GoogleGenerativeAI } from '@google/generative-ai';

const apiKey = process.env.GEMINI_API_KEY || '';

const genAI = new GoogleGenerativeAI(apiKey);
const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-001' }); // More stable for complex prompts

export class GeminiService {
  /**
   * Generic content generation method
   */
  async generateContent(prompt: string) {
    try {
      const result = await model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (error) {
      console.error('Gemini API error:', error);
      throw error;
    }
  }

  /**
   * Generate course details from course name
   */
  async generateCourseDetails(courseName: string) {
    const prompt = `You are an educational AI assistant for Astana IT University in Kazakhstan.

Given the course name: "${courseName}"

Generate a JSON response with the following structure:
{
  "courseCode": "suggested course code (e.g., CS401)",
  "level": "undergraduate or graduate",
  "description": "comprehensive 3-4 sentence course description",
  "learningOutcomes": ["5 specific learning outcomes"],
  "prerequisites": ["suggested prerequisite courses"],
  "estimatedStudents": number between 60-130,
  "suggestedTopics": ["8-10 main topics to cover"],
  "recommendedWeeks": number between 12-15
}

Make it relevant to Kazakhstan IT industry and international standards. Be specific and professional.`;

    try {
      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      // Extract JSON from response
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      
      throw new Error('Failed to parse AI response');
    } catch (error) {
      console.error('Gemini API error:', error);
      throw error;
    }
  }

  /**
   * Generate syllabus from book information
   */
  async generateSyllabusFromBook(bookTitle: string, bookAuthor: string, config: any) {
    const prompt = `You are a senior academic curriculum designer at Astana IT University in Kazakhstan, specializing in computer science and software engineering education. You have 15+ years of experience designing courses that meet international accreditation standards (ABET, ACM/IEEE) while being relevant to Kazakhstan's rapidly growing IT industry.

Based on the textbook "${bookTitle}" by ${bookAuthor}, create a comprehensive, production-ready syllabus for a ${config.level || 'undergraduate'} level course.

**Context:**
- University: Astana IT University (Kazakhstan's leading technical university)
- Industry Focus: Kazakhstan IT sector (oil & gas tech, fintech, e-commerce, government digital transformation)
- Accreditation Standards: ${config.standard || 'ABET'}, ACM/IEEE Computer Science Curricula
- Student Profile: Kazakh students with varying English proficiency, diverse backgrounds

**Generate a detailed JSON syllabus with this exact structure:**

{
  "courseMetadata": {
    "courseCode": "appropriate code like CS401, SE302, etc.",
    "courseTitle": "professional, descriptive title",
    "creditHours": ${config.credits || 3},
    "lectureHours": "weekly lecture hours",
    "labHours": "weekly lab/practice hours",
    "totalContactHours": "calculated total",
    "level": "${config.level || 'undergraduate'}",
    "department": "Computer Science or Software Engineering",
    "semester": "Fall/Spring",
    "prerequisites": ["specific prerequisite courses"],
    "corequisites": ["courses that must be taken simultaneously"],
    "recommendedPrerequisites": ["helpful but not required courses"]
  },
  "courseDescription": {
    "briefDescription": "2-3 sentence overview for catalog",
    "detailedDescription": "comprehensive 4-5 paragraph description covering scope, relevance to industry, learning approach, and expected outcomes",
    "courseObjectives": ["3-4 high-level course objectives"],
    "relationshipToProgram": "how this course fits into the overall curriculum"
  },
  "learningOutcomes": {
    "cognitiveOutcomes": ["knowledge-based outcomes using Bloom's taxonomy"],
    "practicalOutcomes": ["hands-on skills and competencies"],
    "professionalOutcomes": ["industry-relevant soft skills"],
    "assessmentAlignment": "how outcomes map to assessment methods"
  },
  "courseContent": {
    "overview": "narrative overview of course content progression",
    "modules": [
      {
        "moduleNumber": 1,
        "title": "descriptive module title",
        "duration": "number of weeks",
        "topics": ["specific topics covered"],
        "learningActivities": ["lectures, labs, assignments"],
        "assessment": ["related assessments"],
        "textbookChapters": ["relevant chapters from the textbook"]
      }
    ],
    "weeklyBreakdown": [
      {
        "week": 1,
        "topics": ["detailed topics for this week"],
        "readings": ["textbook sections, articles"],
        "activities": ["specific activities, labs, assignments"],
        "deliverables": ["due dates, submissions"],
        "learningObjectives": ["what students should achieve"]
      }
    ]
  },
  "assessmentAndEvaluation": {
    "gradingDistribution": {
      "exams": "percentage (e.g., 40%)",
      "assignments": "percentage",
      "projects": "percentage",
      "participation": "percentage",
      "labs": "percentage"
    },
    "assessmentMethods": [
      {
        "type": "Midterm Exam",
        "description": "detailed description",
        "weight": "percentage",
        "criteria": ["evaluation criteria"],
        "alignment": "which learning outcomes it assesses"
      }
    ],
    "gradingScale": {
      "A": "90-100%",
      "B+": "85-89%",
      "B": "80-84%",
      "C+": "75-79%",
      "C": "70-74%",
      "D": "60-69%",
      "F": "below 60%"
    },
    "lateWorkPolicy": "detailed policy",
    "academicIntegrity": "plagiarism and cheating policies"
  },
  "learningResources": {
    "requiredTextbook": {
      "title": "${bookTitle}",
      "author": "${bookAuthor}",
      "relevance": "why this textbook was chosen",
      "usage": "how it will be used throughout the course"
    },
    "additionalResources": [
      {
        "type": "book/article/website",
        "title": "resource title",
        "purpose": "why it's included",
        "access": "how students access it"
      }
    ],
    "softwareTools": ["required software, IDEs, tools"],
    "onlinePlatforms": ["Moodle, GitHub, etc."],
    "laboratoryResources": ["specialized equipment or software needed"]
  },
  "coursePolicies": {
    "attendance": "attendance requirements and impact on grade",
    "communication": "office hours, email response times, preferred contact methods",
    "accommodations": "disability accommodations policy",
    "courseChanges": "policy for syllabus changes",
    "studentResponsibilities": ["key expectations"],
    "instructorResponsibilities": ["commitments to students"]
  },
  "professionalDevelopment": {
    "industryConnections": "relevant industry partnerships or guest speakers",
    "careerPreparation": "how course prepares students for careers",
    "certifications": "any industry certifications addressed",
    "professionalEthics": "ethical considerations in the field"
  },
  "implementationConsiderations": {
    "technologyRequirements": ["hardware, software prerequisites"],
    "classSize": "optimal and maximum class size",
    "teachingMethodology": "pedagogical approach",
    "assessmentTools": ["tools needed for evaluation"],
    "adaptationNotes": "how to adapt for different student levels"
  }
}

**Requirements:**
1. **Real-World Relevance**: Include Kazakhstan IT industry context (oil & gas tech, fintech, e-government)
2. **International Standards**: Align with ${config.standard || 'ABET'} criteria and ACM/IEEE recommendations
3. **Cultural Sensitivity**: Consider Kazakh students' learning styles and English proficiency
4. **Industry Integration**: Include practical applications, case studies, and industry projects
5. **Assessment Balance**: Mix of theoretical and practical assessments
6. **Technology Integration**: Include modern tools, platforms, and development environments
7. **Progressive Complexity**: Course content should build systematically from foundational to advanced
8. **Measurable Outcomes**: Learning outcomes should be specific and assessable
9. **Resource Accessibility**: Consider resource availability in Kazakhstan context
10. **Professional Preparation**: Prepare students for actual industry roles

Make this syllabus comprehensive, professional, and immediately usable by an instructor. Include realistic time allocations, practical assignments, and industry-relevant content.`;

    try {
      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      
      throw new Error('Failed to parse AI response');
    } catch (error) {
      console.error('Gemini API error:', error);
      throw error;
    }
  }

  /**
   * Analyze correlation between syllabus topics and book content
   */
  async analyzeCorrelation(syllabusTopics: string[], bookTitle: string, bookAuthor: string) {
    const prompt = `Analyze how well the book "${bookTitle}" by ${bookAuthor} covers these syllabus topics:

Topics:
${syllabusTopics.map((t, i) => `${i + 1}. ${t}`).join('\n')}

Return JSON:
{
  "coveragePercentage": number (0-100),
  "coveredTopics": ["list of topics this book covers well"],
  "uncoveredTopics": ["list of topics not covered"],
  "recommendations": "brief suggestion for improvement"
}`;

    try {
      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      
      throw new Error('Failed to parse AI response');
    } catch (error) {
      console.error('Gemini API error:', error);
      throw error;
    }
  }

  /**
   * Recommend books for uncovered topics
   */
  async recommendBooksForTopics(uncoveredTopics: string[]) {
    const prompt = `Recommend textbooks for these computer science topics:

${uncoveredTopics.map((t, i) => `${i + 1}. ${t}`).join('\n')}

Return JSON array of book recommendations:
[
  {
    "title": "book title",
    "author": "author name",
    "reason": "why this book is good for these topics",
    "topicsCovered": ["which topics it covers"]
  }
]

Limit to 3-5 most relevant books.`;

    try {
      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      const jsonMatch = text.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      
      throw new Error('Failed to parse AI response');
    } catch (error) {
      console.error('Gemini API error:', error);
      throw error;
    }
  }
}

export default new GeminiService();

