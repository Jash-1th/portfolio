import { ArrowUpRight } from "lucide-react";
import { AnimatedBorderButton } from "../components/AnimatedBorderButton";

const achievements = [
  {
    title: "Top 5% NPTEL Elite - Cloud Computing",
    description:
      "Achieved a consolidated score of 85% to earn an Elite certification from IIT Kharagpur, ranking in the top 5% of 30,000+ participants nationwide. [cite: 34, 35]",
    image: "/achievements/nptel.png", // Update with your certificate image
    tags: ["Cloud Computing", "IIT Kharagpur", "Top 5%"],
    link: "https://drive.google.com/file/d/1OB55FQ8xtCo_RGHxN_0w9JlSjv_ege7h/view?usp=sharing", // Add link to your certificate
  },
  {
    title: "365-Day LeetCode Streak",
    description:
      "Maintained a continuous one-year streak on LeetCode, solving complex Data Structures and Algorithms problems in Java to strengthen analytical skills. ",
    image: "/achievements/leetcode.png", // Update with a screenshot of your streak
    tags: ["Data Structures", "Algorithms", "Java", "Consistency"],
    link: "https://leetcode.com/u/jaswanthmamilla/", // Add link to your LeetCode profile
  },
  {
    title: "Runner-Up: GDG Innohacks 2K24",
    description:
      "Secured 2nd place among 50+ teams by rapidly designing and developing a responsive UI for a job portal within a 24-hour agile hackathon environment. [cite: 39, 41, 42]",
    image: "/achievements/hackathon.png", // Update with your hackathon photo or certificate
    tags: ["Hackathon", "Frontend Design", "UI/UX", "Agile"],
    link: "https://drive.google.com/file/d/1Jr1-UZkMzDg7hlhNltKCL1R9Y9ZGWMvp/view", // Add link to your certificate or project demo
  },
];

export const Achievements = () => {
  return (
    <section id="achievements" className="py-32 relative overflow-hidden">
      {/* Bg glows */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mx-auto max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            Milestones
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Achievements that
            <span className="font-serif italic font-normal text-white">
              {" "}
              set me apart.
            </span>
          </h2>
          <p className="text-muted-foreground animate-fade-in animation-delay-200">
            A showcase of my competitive programming consistency, academic excellence, and hackathon successes.
          </p>
        </div>

        {/* Achievements Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {achievements.map((achievement, idx) => (
            <div
              key={idx}
              className="group glass rounded-2xl overflow-hidden animate-fade-in"
              style={{ animationDelay: `${(idx + 1) * 100}ms` }}
            >
              {/* Image */}
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={achievement.image}
                  alt={achievement.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0 
                bg-gradient-to-t from-card via-card/50
                 to-transparent opacity-60"
                />
                {/* Overlay Links - Only Normal Link, No Github */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a
                    href={achievement.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4 flex flex-col h-full">
                <div className="flex items-start justify-between">
                  <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                    {achievement.title}
                  </h3>
                  <a href={achievement.link} target="_blank" rel="noopener noreferrer">
                    <ArrowUpRight
                      className="w-5 h-5 
                    text-muted-foreground group-hover:text-primary
                     group-hover:translate-x-1 
                     group-hover:-translate-y-1 transition-all"
                    />
                  </a>
                </div>
                <p className="text-muted-foreground text-sm flex-grow">
                  {achievement.description}
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {achievement.tags.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className="px-4 py-1.5 rounded-full bg-surface text-xs font-medium border border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        {/* <div className="text-center mt-12 animate-fade-in animation-delay-500">
          <AnimatedBorderButton>
            View My Resume
            <ArrowUpRight className="w-5 h-5" />
          </AnimatedBorderButton>
        </div> */}
      </div>
    </section>
  );
};