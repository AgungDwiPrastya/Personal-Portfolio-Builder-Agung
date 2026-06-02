import { motion } from "framer-motion";
import { Github, Linkedin, Mail, MessageCircle, ExternalLink, Code2, Paintbrush, Briefcase, Award, Palette, Layers, Terminal } from "lucide-react";
import profilePhoto from "@assets/Porto_1780373833330.jpg";
import { Button } from "@/components/ui/button";

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: "easeOut" } 
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Certifications", href: "#certifications" },
  { name: "Contact", href: "#contact" },
];

export default function Home() {
  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary/30">
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#home" onClick={(e) => scrollTo(e, "#home")} className="font-bold text-xl tracking-tight text-primary" data-testid="nav-logo">
            ADP<span className="text-foreground">.</span>
          </a>
          <ul className="hidden md:flex gap-8 text-sm font-medium">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a 
                  href={link.href} 
                  onClick={(e) => scrollTo(e, link.href)}
                  className="text-muted-foreground hover:text-primary transition-colors duration-300"
                  data-testid={`nav-link-${link.name.toLowerCase()}`}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 pt-24 pb-20 space-y-32">
        
        {/* Hero Section */}
        <section id="home" className="min-h-[85vh] flex flex-col-reverse md:flex-row items-center justify-center gap-12 pt-10">
          <motion.div 
            className="flex-1 space-y-6"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.div variants={fadeIn}>
              <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary text-sm font-semibold tracking-wider mb-4 border border-primary/20">
                WEB DEVELOPER & GRAPHIC DESIGNER
              </span>
              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1] mb-6" data-testid="hero-title">
                Agung Dwi <br/><span className="text-primary">Prastyo.</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed" data-testid="hero-subtitle">
                Informatics Engineering graduate with a strong foundation in technology, design, and problem-solving.
              </p>
            </motion.div>
            
            <motion.div variants={fadeIn} className="flex flex-wrap gap-4 pt-4">
              <Button size="lg" asChild className="rounded-full shadow-lg shadow-primary/20 font-semibold" data-testid="btn-view-experience">
                <a href="#experience" onClick={(e) => scrollTo(e, "#experience")}>
                  View Experience
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild className="rounded-full hover:bg-primary/5 font-semibold" data-testid="btn-contact-me">
                <a href="#contact" onClick={(e) => scrollTo(e, "#contact")}>
                  Contact Me
                </a>
              </Button>
            </motion.div>
          </motion.div>
          
          <motion.div 
            className="flex-1 flex justify-center md:justify-end"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="relative w-72 h-72 md:w-96 md:h-96" data-testid="hero-image-container">
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl animate-pulse"></div>
              <div className="absolute inset-2 border-2 border-primary/30 rounded-full"></div>
              <div className="absolute inset-6 border border-primary/20 rounded-full rotate-45"></div>
              <div className="relative z-10 w-full h-full rounded-full overflow-hidden border-4 border-background shadow-2xl shadow-primary/10">
                <img 
                  src={profilePhoto} 
                  alt="Agung Dwi Prastyo" 
                  className="w-full h-full object-cover object-center"
                  data-testid="img-profile"
                />
              </div>
            </div>
          </motion.div>
        </section>

        {/* About Section */}
        <motion.section 
          id="about" 
          className="scroll-mt-24"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeIn}
        >
          <div className="grid md:grid-cols-[1fr_2fr] gap-12 items-start bg-card/40 border border-border/50 rounded-3xl p-8 md:p-12">
            <div>
              <h2 className="text-3xl font-bold tracking-tight" data-testid="about-title">About Me</h2>
              <div className="w-12 h-1 bg-primary mt-4 rounded-full"></div>
            </div>
            <div className="prose prose-invert max-w-none text-muted-foreground text-lg leading-relaxed space-y-6" data-testid="about-text">
              <p>
                My professional journey began in the garment industry, where precision, layout structure, and attention to detail became my foundation. Later, I pursued Informatics Engineering to explore how technology and creativity can work together to create meaningful digital solutions.
              </p>
              <p>
                Today, I combine analytical thinking and creative problem-solving to deliver functional and visually engaging results. Whether it's crafting an intuitive user interface or structuring complex layouts, my goal is always to build digital experiences that feel precise, composed, and purposeful.
              </p>
            </div>
          </div>
        </motion.section>

        {/* Skills Section */}
        <motion.section 
          id="skills" 
          className="scroll-mt-24 space-y-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeIn} className="text-center">
            <h2 className="text-3xl font-bold tracking-tight inline-block relative" data-testid="skills-title">
              Skills & Expertise
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-12 h-1 bg-primary rounded-full"></div>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Development */}
            <motion.div variants={fadeIn} className="bg-card border border-border p-8 rounded-2xl hover:border-primary/50 transition-colors duration-300 group" data-testid="skills-card-dev">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform duration-300">
                <Code2 className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-4">Development</h3>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-primary/60"></div>HTML & CSS</li>
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-primary/60"></div>JavaScript</li>
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-primary/60"></div>Python (PCAP Certified)</li>
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-primary/60"></div>Cisco Networking</li>
              </ul>
            </motion.div>

            {/* Creative Design */}
            <motion.div variants={fadeIn} className="bg-card border border-border p-8 rounded-2xl hover:border-primary/50 transition-colors duration-300 group" data-testid="skills-card-design">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform duration-300">
                <Palette className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-4">Creative Design</h3>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-primary/60"></div>CorelDRAW</li>
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-primary/60"></div>Layout Design</li>
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-primary/60"></div>Color Consulting</li>
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-primary/60"></div>Canva</li>
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-primary/60"></div>Photoshop (Basic)</li>
              </ul>
            </motion.div>

            {/* Soft Skills */}
            <motion.div variants={fadeIn} className="bg-card border border-border p-8 rounded-2xl hover:border-primary/50 transition-colors duration-300 group" data-testid="skills-card-soft">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform duration-300">
                <Briefcase className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-4">Soft Skills</h3>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-primary/60"></div>Analytical Thinking</li>
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-primary/60"></div>Problem Solving</li>
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-primary/60"></div>Time Management</li>
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-primary/60"></div>Team Collaboration</li>
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-primary/60"></div>Communication</li>
              </ul>
            </motion.div>
          </div>
        </motion.section>

        {/* Experience Section */}
        <motion.section 
          id="experience" 
          className="scroll-mt-24 space-y-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeIn}>
            <h2 className="text-3xl font-bold tracking-tight inline-block relative" data-testid="experience-title">
              Professional Experience
              <div className="absolute -bottom-3 left-0 w-12 h-1 bg-primary rounded-full"></div>
            </h2>
          </motion.div>

          <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
            
            {/* Nipsea Paint */}
            <motion.div variants={fadeIn} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active" data-testid="experience-item-nipsea">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-background bg-primary text-background shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                <Paintbrush className="w-4 h-4" />
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl bg-card border border-border group-hover:border-primary/30 transition-colors">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2">
                  <h3 className="font-bold text-xl text-foreground">PT Nipsea Paint</h3>
                  <span className="text-sm font-medium text-primary bg-primary/10 px-3 py-1 rounded-full w-fit mt-2 sm:mt-0">2021 – Present</span>
                </div>
                <ul className="mt-4 space-y-2 text-muted-foreground text-sm">
                  <li className="flex gap-2"><span className="text-primary font-bold">→</span> Started as a machine intern</li>
                  <li className="flex gap-2"><span className="text-primary font-bold">→</span> Developed into a color consultant</li>
                  <li className="flex gap-2"><span className="text-primary font-bold">→</span> Helped customers choose suitable color solutions</li>
                </ul>
              </div>
            </motion.div>

            {/* Regarsport */}
            <motion.div variants={fadeIn} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group" data-testid="experience-item-regarsport">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-background bg-secondary text-primary shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                <Layers className="w-4 h-4" />
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl bg-card border border-border group-hover:border-primary/30 transition-colors">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2">
                  <h3 className="font-bold text-xl text-foreground">PT Regarsport</h3>
                  <span className="text-sm font-medium text-muted-foreground bg-secondary px-3 py-1 rounded-full w-fit mt-2 sm:mt-0">2020 – 2022</span>
                </div>
                <ul className="mt-4 space-y-2 text-muted-foreground text-sm">
                  <li className="flex gap-2"><span className="text-primary font-bold">→</span> Worked on production pattern layouts</li>
                  <li className="flex gap-2"><span className="text-primary font-bold">→</span> Maintained design accuracy and consistency</li>
                  <li className="flex gap-2"><span className="text-primary font-bold">→</span> Supported garment production workflows</li>
                </ul>
              </div>
            </motion.div>

          </div>
        </motion.section>

        {/* Certifications Section */}
        <motion.section 
          id="certifications" 
          className="scroll-mt-24 space-y-10"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeIn} className="text-center">
            <h2 className="text-3xl font-bold tracking-tight inline-block relative" data-testid="certifications-title">
              Certifications
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-12 h-1 bg-primary rounded-full"></div>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-4">
            <motion.div variants={fadeIn} className="flex items-center gap-4 p-5 rounded-2xl bg-card border border-border hover:bg-secondary/50 transition-colors" data-testid="cert-bnsp">
              <div className="bg-primary/10 p-3 rounded-xl text-primary">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-lg">BNSP Program Analyst</h3>
            </motion.div>
            
            <motion.div variants={fadeIn} className="flex items-center gap-4 p-5 rounded-2xl bg-card border border-border hover:bg-secondary/50 transition-colors" data-testid="cert-cisco">
              <div className="bg-primary/10 p-3 rounded-xl text-primary">
                <Terminal className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-lg">Cisco Network Security</h3>
            </motion.div>

            <motion.div variants={fadeIn} className="flex items-center gap-4 p-5 rounded-2xl bg-card border border-border hover:bg-secondary/50 transition-colors" data-testid="cert-python">
              <div className="bg-primary/10 p-3 rounded-xl text-primary">
                <Code2 className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-lg">Python Institute PCAP</h3>
            </motion.div>
          </div>
        </motion.section>

        {/* Contact Section */}
        <motion.section 
          id="contact" 
          className="scroll-mt-24"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeIn}
        >
          <div className="bg-gradient-to-br from-card to-background border border-border/50 rounded-3xl p-10 md:p-16 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
            
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4" data-testid="contact-title">Let's Work Together</h2>
            <p className="text-muted-foreground text-lg mb-10 max-w-2xl mx-auto">
              Whether you have a project in mind, need layout precision, or just want to connect, feel free to reach out.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <Button asChild size="lg" className="rounded-full gap-2 px-6" data-testid="contact-whatsapp">
                <a href="https://wa.link/urtz3v" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp
                </a>
              </Button>
              <Button asChild size="lg" variant="secondary" className="rounded-full gap-2 px-6 hover:bg-secondary/80" data-testid="contact-email">
                <a href="mailto:Agungdwiprastya877@gmail.com">
                  <Mail className="w-5 h-5" />
                  Email Me
                </a>
              </Button>
            </div>

            <div className="mt-12 flex items-center justify-center gap-6">
              <a href="https://www.linkedin.com/in/agung-dwi-prastya-427478270" target="_blank" rel="noopener noreferrer" className="p-3 bg-secondary rounded-full text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors" data-testid="social-linkedin">
                <Linkedin className="w-5 h-5" />
                <span className="sr-only">LinkedIn</span>
              </a>
              <a href="https://github.com/AgungDwiPrastya" target="_blank" rel="noopener noreferrer" className="p-3 bg-secondary rounded-full text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors" data-testid="social-github">
                <Github className="w-5 h-5" />
                <span className="sr-only">GitHub</span>
              </a>
            </div>
          </div>
        </motion.section>

      </main>

      {/* Footer */}
      <footer className="border-t border-border/40 py-8 text-center text-muted-foreground text-sm">
        <p>© {new Date().getFullYear()} Agung Dwi Prastyo. All rights reserved.</p>
      </footer>
    </div>
  );
}
