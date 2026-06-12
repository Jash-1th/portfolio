import { GraduationCap, Building2, BookOpen } from "lucide-react";

const educationData = [
  {
    degree: "B.Tech in Computer Science and Engineering",
    institution: "Sri Venkateswara College of Engineering, Tirupati, Andrapradesh, India",
    year: "2022 — 2026",
    score: "CGPA: 9.3",
    
  },
  {
    degree: "Intermediate (Class XII)",
    institution: "Sri Vasavi Junior College, Dharmavaram, Andrapradesh, India",
    year: "2020 — 2022",
    score: "Percentage: 97.2%",
    
  },
  {
    degree: "Secondary School (Class X)",
    institution: "Sri Ushodaya EM High School, Dharmavaram, Andrapradesh, India",
    year: "Graduated: 2020",
    score: "Percentage: 98.0%",
    
  },
];

export const Education = () => {
  return (
    <section id="education" className="py-32 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2" />
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mx-auto max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            Academic Background
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Foundation of my
            <span className="font-serif italic font-normal text-white">
              {" "}
              technical journey.
            </span>
          </h2>
          <p className="text-muted-foreground animate-fade-in animation-delay-200">
            A track record of strong academic performance and a deep commitment to computer science fundamentals.
          </p>
        </div>

        {/* Education Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {educationData.map((edu, idx) => (
            <div
              key={idx}
              className="group glass p-8 rounded-2xl border border-primary/20 hover:border-primary/50 transition-all duration-500 hover:-translate-y-2 animate-fade-in relative overflow-hidden"
              style={{ animationDelay: `${(idx + 1) * 150}ms` }}
            >
              {/* Subtle hover gradient inside the card */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
               
                {/* Content */}
                <div className="space-y-3">
                  <span className="text-sm font-semibold text-primary tracking-wide">
                    {edu.year}
                  </span>
                  <h3 className="text-xl font-bold text-foreground leading-tight">
                    {edu.degree}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {edu.institution}
                  </p>
                </div>
                
                {/* Score Badge */}
                <div className="mt-8 pt-6 border-t border-border/50">
                  <div className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-surface text-sm font-medium border border-border/50 text-foreground group-hover:border-primary/50 transition-colors">
                    {edu.score}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};