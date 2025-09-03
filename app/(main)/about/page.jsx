import { Mail, Github, Linkedin, Code, Server, Database, BrainCircuit } from 'lucide-react';
import React from 'react';

const AboutPage = () => {
  return (
    <div className="bg-gray-900 text-white min-h-screen p-4 sm:p-8 md:p-12">
      <div className="max-w-4xl mx-auto">
        <section className="text-center mb-16 animate-fade-in-down">
          <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-purple-400 to-indigo-500 bg-clip-text text-transparent mb-3">
            About Me
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
            I’m <span className="font-semibold text-white">Koushik Vishnuvajjula</span>, a dedicated and passionate developer specializing in Artificial Intelligence and Machine Learning. My journey in technology is driven by a fascination with building intelligent, scalable, and impactful digital solutions.
          </p>
        </section>

        <section className="mb-16 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <h2 className="text-3xl font-bold text-center mb-8 text-indigo-400">My Philosophy</h2>
          <div className="grid md:grid-cols-2 gap-8 text-lg">
            <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 hover:border-indigo-500 transition-all duration-300">
              <p className="text-gray-300 leading-relaxed">
                I believe in the power of **clean code** and **elegant design** to create seamless user experiences. For me, development is not just about writing lines of code; it's about solving real-world problems and crafting products that are both functional and intuitive.
              </p>
            </div>
            <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 hover:border-purple-500 transition-all duration-300">
              <p className="text-gray-300 leading-relaxed">
                My approach is rooted in a commitment to **continuous learning** and **adaptability**. I am always exploring modern frameworks and cutting-edge technologies like blockchain and deep learning, while staying grounded in timeless development principles that ensure robustness and scalability.
              </p>
            </div>
          </div>
        </section>

        <section className="animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          <h2 className="text-3xl font-bold text-center mb-8 text-purple-400">Technical Skills</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <SkillCard
              icon={<Code className="w-8 h-8 text-indigo-400" />}
              title="Frontend"
              skills={['React.js', 'Next.js', 'JavaScript', 'HTML5', 'CSS3']}
            />
            <SkillCard
              icon={<Server className="w-8 h-8 text-purple-400" />}
              title="Backend"
              skills={['Node.js', 'ExpressJS', 'Spring Boot', 'Java Servlets', 'JSP', 'Hibernate']}
            />
            <SkillCard
              icon={<Database className="w-8 h-8 text-indigo-400" />}
              title="Databases & Tools"
              skills={['MySQL', 'Git', 'GitHub', 'Docker', 'VS Code']}
            />
            <SkillCard
              icon={<BrainCircuit className="w-8 h-8 text-purple-400" />}
              title="Languages & Interests"
              skills={['Java', 'Python', 'AI/ML', 'Web Development']}
            />
          </div>
        </section>

         <section className="mt-16 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          <h2 className="text-3xl font-bold text-center mb-8 text-indigo-400">Certifications</h2>
            <div className="max-w-2xl mx-auto bg-gray-800 p-6 rounded-lg border border-gray-700">
                <ul className="space-y-3 text-gray-300">
                    <li className="flex items-center"><span className="text-indigo-400 mr-2">◆</span> NPTEL - Introduction to Artificial Intelligence</li>
                    <li className="flex items-center"><span className="text-indigo-400 mr-2">◆</span> NPTEL - Deep Learning</li>
                    <li className="flex items-center"><span className="text-indigo-400 mr-2">◆</span> Pregrad - Full Stack Web Development</li>
                </ul>
            </div>
        </section>
      </div>
    </div>
  );
};

const SkillCard = ({ icon, title, skills }) => (
  <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 hover:shadow-lg hover:shadow-purple-500/20 transition-shadow duration-300">
    <div className="flex items-center mb-4">
      {icon}
      <h3 className="text-2xl font-semibold ml-4">{title}</h3>
    </div>
    <ul className="space-y-2">
      {skills.map((skill) => (
        <li key={skill} className="text-gray-400 hover:text-white transition-colors duration-200">{skill}</li>
      ))}
    </ul>
  </div>
);

export default AboutPage;
