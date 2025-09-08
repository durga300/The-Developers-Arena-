import React, { useEffect, useRef, useState } from 'react';

interface Skill {
  name: string;
  level: number;
  category: string;
}

const Skills: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [animateProgress, setAnimateProgress] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          setTimeout(() => setAnimateProgress(true), 500);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const skills: Skill[] = [
    { name: "JavaScript", level: 90, category: "Frontend" },
    { name: "React", level: 85, category: "Frontend" },
    { name: "TypeScript", level: 80, category: "Frontend" },
    { name: "HTML/CSS", level: 95, category: "Frontend" },
    { name: "Node.js", level: 85, category: "Backend" },
    { name: "Python", level: 75, category: "Backend" },
    { name: "MongoDB", level: 80, category: "Database" },
    { name: "Git", level: 90, category: "Tools" },
    { name: "Docker", level: 70, category: "Tools" },
  ];

  const categories = Array.from(new Set(skills.map(skill => skill.category)));

  return (
    <section id="skills" ref={sectionRef} className="py-20 bg-black/20 backdrop-blur-sm relative">
      {/* Floating skill icons */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 right-10 text-blue-400 opacity-20 animate-spin" style={{ animationDuration: '20s' }}>
          <div className="w-8 h-8 border-2 border-current rounded"></div>
        </div>
        <div className="absolute bottom-10 left-10 text-purple-400 opacity-20 animate-spin" style={{ animationDuration: '15s', animationDirection: 'reverse' }}>
          <div className="w-6 h-6 border-2 border-current rounded-full"></div>
        </div>
      </div>
      <div className="container mx-auto px-6">
        <div className={`transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <h2 className="text-4xl font-bold text-center mb-4 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Technical Skills
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-500 mx-auto mb-4 rounded-full"></div>
          <p className="text-gray-300 text-center max-w-2xl mx-auto mb-16 text-lg">
            Technologies and tools I've mastered during my internship and personal projects.
          </p>

          <div className="max-w-4xl mx-auto">
            {categories.map((category, categoryIndex) => (
              <div
                key={category}
                className={`mb-12 transition-all duration-1000 ${
                  isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
                }`}
                style={{ transitionDelay: `${categoryIndex * 200}ms` }}
              >
                <h3 className="text-2xl font-semibold text-blue-400 mb-6">{category}</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  {skills
                    .filter(skill => skill.category === category)
                    .map((skill, skillIndex) => (
                      <div key={skill.name} className="bg-gray-900/50 p-6 rounded-xl backdrop-blur-sm border border-gray-700/50">
                        <div className="flex justify-between items-center mb-3">
                          <span className="text-white font-medium">{skill.name}</span>
                          <span className="text-blue-400 font-semibold">{skill.level}%</span>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-1500 ease-out"
                            style={{
                              width: animateProgress ? `${skill.level}%` : '0%',
                              transitionDelay: `${(categoryIndex * 200) + (skillIndex * 100)}ms`
                            }}
                          ></div>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            ))}
          </div>

          {/* Additional Skills Cloud */}
          <div className="mt-16 text-center">
            <h3 className="text-2xl font-semibold text-white mb-8">Other Technologies</h3>
            <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
              {[
                "Next.js", "Express", "REST APIs", 
                "Jest", "Webpack", "Tailwind CSS", "Figma"
              ].map((tech, index) => (
                <span
                  key={tech}
                  className={`px-4 py-2 bg-gray-900/50 text-gray-300 rounded-full text-sm font-medium border border-gray-700/50 hover:border-blue-500/50 hover:text-blue-400 transition-all duration-300 ${
                    isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
                  }`}
                  style={{ transitionDelay: `${index * 50}ms` }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;