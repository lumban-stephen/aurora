import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import BackButton from '@/components/BackButton';

const Resume = () => {
  return (
    <div className="min-h-screen bg-background">
      <BackButton />
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold">Resume</h1>
          <Button asChild>
            <a href="/resume.pdf" download="Stephen_Lumban_Resume.pdf">
              <Download className="mr-2 h-4 w-4" />
              Download PDF
            </a>
          </Button>
        </div>

        <div className="prose prose-lg dark:prose-invert max-w-none">
          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-2">Stephen Nikkole P Lumban</h2>
            <p className="text-muted-foreground">
              Yati Lilo-an, Cebu | 0999-709-4143 |{" "}
              <a href="https://linkedin.com/in/yourprofile" target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>{" "}
              | lumbanstephen@gmail.com
            </p>
          </div>

          <section className="mb-8">
            <h3 className="text-2xl font-bold mb-4 border-b-2 pb-2">Education</h3>
            
            <div className="mb-4">
              <div className="flex justify-between items-start mb-1">
                <h4 className="font-semibold">University of Cebu - Lapu-lapu and Mandaue</h4>
                <span className="text-muted-foreground">Looc, Mandaue City</span>
              </div>
              <div className="flex justify-between items-start">
                <p className="italic">Bachelor of Science in Computer Science</p>
                <span className="text-muted-foreground">2022 - 2025</span>
              </div>
            </div>

            <div className="mb-4">
              <div className="flex justify-between items-start mb-1">
                <h4 className="font-semibold">University of San Carlos - Talamban</h4>
                <span className="text-muted-foreground">Talamban, Cebu City</span>
              </div>
              <div className="flex justify-between items-start">
                <p className="italic">Completed coursework in Computer Science</p>
                <span className="text-muted-foreground">2019 - 2022</span>
              </div>
            </div>

            <div className="mb-4">
              <div className="flex justify-between items-start mb-1">
                <h4 className="font-semibold">University of Cebu - Lapu-lapu and Mandaue</h4>
                <span className="text-muted-foreground">Looc, Mandaue City</span>
              </div>
              <div className="flex justify-between items-start">
                <p className="italic">TechVoc ICT - Computer Programming</p>
                <span className="text-muted-foreground">2017 - 2019</span>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h3 className="text-2xl font-bold mb-4 border-b-2 pb-2">Experience</h3>
            
            <div className="mb-6">
              <div className="flex justify-between items-start mb-1">
                <h4 className="font-semibold text-xl">NTV360</h4>
                <span className="text-muted-foreground">Cebu City</span>
              </div>
              <div className="flex justify-between items-start mb-2">
                <p className="font-medium">R&D Engineer</p>
                <span className="text-muted-foreground">April 2025 - Present</span>
              </div>
              <ul className="list-disc pl-6 space-y-1">
                <li>Conducted research and prototyping for new AI-driven solutions, integrating APIs, automation tools, and cloud technologies.</li>
                <li>Developed and validated proof-of-concept systems to evaluate emerging technologies for production readiness.</li>
                <li>Collaborated across teams to translate experimental findings into scalable, real-world applications.</li>
              </ul>
            </div>

            <div className="mb-6">
              <div className="flex justify-between items-start mb-1">
                <h4 className="font-semibold text-xl">NTV360</h4>
                <span className="text-muted-foreground">Cebu City</span>
              </div>
              <div className="flex justify-between items-start mb-2">
                <p className="font-medium">QA Engineer</p>
                <span className="text-muted-foreground">January 2025 - March 2025</span>
              </div>
              <ul className="list-disc pl-6 space-y-1">
                <li>Designed and executed automated and manual test cases to ensure software quality and stability across web and backend systems.</li>
                <li>Collaborated with developers and product teams to identify, document, and resolve defects efficiently.</li>
                <li>Implemented testing workflows and tools that improved release reliability and reduced regression issues.</li>
              </ul>
            </div>
          </section>

          <section className="mb-8">
            <h3 className="text-2xl font-bold mb-4 border-b-2 pb-2">Skills and Interests</h3>
            
            <div className="mb-4">
              <h4 className="font-semibold text-lg mb-2">Technical Development</h4>
              <p>FastAPI, Python, JavaScript, Node.js, ReactJS, n8n workflow automation</p>
            </div>

            <div className="mb-4">
              <h4 className="font-semibold text-lg mb-2">Quality Assurance & Testing</h4>
              <p>Manual and automated testing, regression and functional testing, test case design and execution using Selenium, Playwright, and Jira Xray</p>
            </div>

            <div className="mb-4">
              <h4 className="font-semibold text-lg mb-2">Research & Development</h4>
              <p>AI workflow design and API experimentation (Gemini, Firecrawl, OpenAI, etc.); prototype development for AI-assisted RAG (Retrieval Augmented Generation) and agentic systems</p>
            </div>

            <div className="mb-4">
              <h4 className="font-semibold text-lg mb-2">Soft Skills</h4>
              <p>Team-oriented, adaptable, and naturally curious; continuously learning and exploring new technologies</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Resume;
