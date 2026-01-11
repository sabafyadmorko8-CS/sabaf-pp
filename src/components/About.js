import React, { useState, useEffect, useRef } from 'react';

const About = () => {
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

  const stats = [
    { number: '40+', label: 'Projects Completed' },
    { number: '3+', label: 'Years Experience' },
    { number: '90%', label: 'Client Satisfaction' },
    { number: '24/7', label: 'Support Available' }
  ];

  return (
    <section id="about" ref={sectionRef} className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-5xl font-bold text-gray-800 mb-4 ${
            isVisible ? 'animate-slide-up' : 'opacity-0'
          }`}>
            About <span className="text-gradient">Me</span>
          </h2>
          <div className={`w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto ${
            isVisible ? 'animate-slide-up' : 'opacity-0'
          }`}></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className={`${isVisible ? 'animate-slide-up' : 'opacity-0'}`}>
            <h3 className="text-2xl font-bold text-gray-800 mb-6">
              Crafting Digital Experiences with Passion
            </h3>
            <p className="text-gray-600 mb-6 leading-relaxed">

              I am a full-stack developer with over three years of experience building modern, scalable web applications. 
              I specialize in HTML, CSS, JavaScript, React.js, Node.js, and PHP, 
              with a strong focus on clean architecture and user-friendly solutions.
            </p>
            <p className="text-gray-600 mb-6 leading-relaxed">
              My journey in web development started with a curiosity about how things work on the web. 
              Today, I focus on writing clean, efficient code and creating intuitive user experiences 
              that make a difference.
            </p>
            
            <div className="flex flex-wrap gap-4 mb-8">
              {['JavaScript', 'React', 'Node.js','PHP', 'Python', 'MongoDB', 'PostgreSQL'].map((tech, index) => (
                <span
                  key={tech}
                  className={`bg-blue-500 px-4 py-2 rounded-full text-gray-700 shadow-md hover-lift ${
                    isVisible ? 'animate-fade-in' : 'opacity-0'
                  }`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {tech}
                </span>
              ))}
            </div>

            <a
              href="/resume.pdf"
              className="inline-flex items-center bg-gradient-to-r from-red-600 to-purple-600 text-white px-6 py-3 rounded-full font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 hover-lift"
            >
              Download Resume
              <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </a>
          </div>

          <div className={`${isVisible ? 'animate-slide-up' : 'opacity-0'}`}>
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className={`bg-white p-6 rounded-xl shadow-lg text-center hover-lift ${
                    isVisible ? 'animate-fade-in' : 'opacity-0'
                  }`}
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <div className="text-3xl font-bold text-gradient mb-2">{stat.number}</div>
                  <div className="text-gray-600 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;