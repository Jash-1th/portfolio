import { Code2, Gamepad2, BrainCircuit, Rocket } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Full-Stack Development",
    description:
      "Building robust MERN applications with scalable backends and highly interactive React frontends.",
  },
  {
    icon: Gamepad2,
    title: "Game Development",
    description:
      "Creating engaging 2D mechanics and physics-based gameplay using TypeScript and Cocos Creator.",
  },
  {
    icon: BrainCircuit,
    title: "Problem Solving",
    description: "Maintaining a rigorous daily DSA practice to ensure I write highly optimized, efficient algorithms.",
  },
  {
    icon: Rocket,
    title: "Modern Tooling",
    description:
      "Leveraging modern AI coding assistants like Windsurf and Cursor to accelerate development and debugging.",
  },
];

export const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
                About Me
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
              Bridging logic and creativity,
              <span className="font-serif italic font-normal text-white">
                {" "}
                one component at a time.
              </span>
            </h2>

            <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
              <p>
                I'm a Computer Science graduate from SVCE, Tirupati, with a passion for crafting digital products that solve real problems. My journey started with a deep dive into data structures and algorithms—which evolved into a 365+ day coding streak—and expanded into a love for full-stack architecture.
              </p>
              <p>
                I specialize in the MERN stack and 2D game development. Through my professional internships at  Happy Adda Studios and SmartBridge,  I have built everything from complex food delivery platforms with secure JWT authentication to interactive, physics-based gaming experiences. 
              </p>
              <p>
                Whether I am configuring a MongoDB database, aligning UI components, or writing custom collision listeners in Cocos Creator, my focus is always on writing clean, scalable, and maintainable code.
              </p>
            </div>

            <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
              <p className="text-lg font-medium italic text-foreground">
                "My mission is to write optimized code that bridges the gap between complex backend logic and seamless user experiences — whether that is in a web application or a 2D game environment."
              </p>
            </div>
          </div>

          {/* Right Column - Highlights */}
          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="glass p-6 rounded-2xl animate-fade-in"
                style={{ animationDelay: `${(idx + 1) * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20 transition-colors">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-foreground">{item.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};