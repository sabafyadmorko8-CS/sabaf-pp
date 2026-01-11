import React, { useState, useEffect, useRef } from 'react';

const Skills = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const skillCategories = [
    {
      title: 'Frontend',
      icon: '🎨',
      skills: [
        { name: 'React.js', level: 70 },
        { name: 'JavaScript', level: 85 },
        { name: 'PHP', level: 90 },
        { name: 'HTML', level: 95 },
        { name: 'CSS', level: 95 },
        { name: 'Tailwind CSS', level: 70 },
        { name: 'Next.js', level: 75 }
      ]
    
    },
    {
      title: 'Backend',
      icon: '⚙️',
      skills: [
        { name: 'Node.js', level: 85 },
        { name: 'Python', level: 75 },
        { name: 'MongoDB', level: 80 },
        { name: 'REST APIs', level: 90 }
      ]
    },
    {
      title: 'Tools & Others',
      icon: '🛠️',
      skills: [
        { name: 'Git/GitHub', level: 90 },
        { name: 'vscode', level: 90 },
        { name: 'Notepad', level: 95 },
        { name: 'sublime', level: 80 },
        { name: 'Apache', level: 85 },
      ]
    }
  ];

  const SkillBar = ({ skill, index, categoryIndex }) => {
    const [width, setWidth] = useState(0);

    useEffect(() => {
      if (isVisible) {
        const timer = setTimeout(() => {
          setWidth(skill.level);
        }, (categoryIndex * 200) + (index * 100));
        return () => clearTimeout(timer);
      }
    }, [isVisible, skill.level, index, categoryIndex]);

    return (
      <div className="mb-4">
        <div className="flex justify-between mb-2">
          <span className="text-blue-700 font-medium">{skill.name}</span>
          <span className="text-green-500 text-sm">{skill.level}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-gradient-to-r from-green-600 to-blue-600 h-2 rounded-full transition-all duration-1000 ease-out"
            style={{ width: `${width}%` }}
          ></div>
        </div>
      </div>
    );
  };

  return (
    <section id="skills" ref={sectionRef} className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-5xl font-bold text-gray-800 mb-4 ${
            isVisible ? 'animate-slide-up' : 'opacity-0'
          }`}>
            My <span className="text-gradient">Skills</span>
          </h2>
          <div className={`w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-6 ${
            isVisible ? 'animate-slide-up' : 'opacity-0'
          }`}></div>
          <p className={`text-gray-600 max-w-2xl mx-auto ${
            isVisible ? 'animate-slide-up' : 'opacity-0'
          }`}>
            Here are the technologies and tools I work with to bring ideas to life
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={category.title}
              className={`bg-gray-50 p-8 rounded-xl shadow-lg hover-lift ${
                isVisible ? 'animate-slide-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${categoryIndex * 0.2}s` }}
            >
              <div className="text-center mb-6">
                <div className="text-4xl mb-3">{category.icon}</div>
                <h3 className="text-xl font-bold text-gray-800">{category.title}</h3>
              </div>
              
              <div>
                {category.skills.map((skill, index) => (
                  <SkillBar
                    key={skill.name}
                    skill={skill}
                    index={index}
                    categoryIndex={categoryIndex}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Skills Cloud */}
        <div className={`mt-16 text-center ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
          <h3 className="text-2xl font-bold text-gray-800 mb-8">Also Familiar With</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {['Redux', 'GraphQL', 'Socket.io', 'Stripe', 'Bootstrap', 'Framer Motion', 'Three.js'].map((tech, index) => (
              <span
                key={tech}
                className={`bg-gradient-to-r from-green-100 to-purple-100 text-blue-700 px-4 py-2 rounded-full hover:from-blue-200 hover:to-purple-200 transition-all duration-300 hover-lift ${
                  isVisible ? 'animate-fade-in' : 'opacity-0'
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;