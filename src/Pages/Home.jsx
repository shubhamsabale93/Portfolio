import React from "react";
import { useState } from "react";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { motion } from "framer-motion";
import ProPhoto from "../assets/s.png"
import Photo from "../assets/shubham.jpg"
import projectData from "../data/projects.json";
import Cert1 from "../assets/MERN.png";
import Cert2 from "../assets/Java.png"
import Cert3 from "../assets/Cyber.png"

// Default export a single React component (Home page)



 function Home() {

  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
  event.preventDefault();
  setResult("Sending...");

  const formData = new FormData(event.target);
  formData.append("access_key", import.meta.env.VITE_API_KEY);

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("✅ Message sent successfully!");
      event.target.reset();
    } else {
      setResult("❌ Failed to send message");
    }
  } catch (error) {
    console.error(error);
    setResult("❌ Network error");
  }
};

  return (
    <div className="min-h-screen bg-neutral-900 text-slate-100 antialiased">
      {/* NAVBAR */}
      <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-black/40">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-sky-600 flex items-center justify-center text-black font-bold">SS</div>
            <span className="font-semibold">Shubham Sabale</span>
          </div>

          <nav className="hidden md:flex gap-6 text-sm">
            <a href="#home" className="hover:text-cyan-300 transition">Home</a>
            <a href="#about" className="hover:text-cyan-300 transition">About</a>
            <a href="#projects" className="hover:text-cyan-300 transition">Projects</a>
            <a href="#contact" className="hover:text-cyan-300 transition">Contact</a>
            <a href="#certifications" className="hover:text-cyan-300 transition">Certificates</a>
          </nav>

          <div className="flex items-center gap-3">
            <a href="https://drive.google.com/file/d/1MA5EuXIiFhYQckV7zWSS3OsLKM2IpuZl/view?usp=drive_link" className="hidden md:inline-block px-4 py-2 rounded-md bg-cyan-400 text-black font-medium hover:opacity-90">Resume</a>
            <button className="md:hidden p-2 rounded-md bg-white/5">Menu</button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <main id="home" className="pt-24">
        <section className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <p className="text-cyan-300 font-medium">Hello, I build things for the web</p>
            <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight">I'm Shubham — a MERN-stack developer
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-sky-500"> focused on delightful UI</span>
            </h1>

            <p className="text-slate-300 max-w-xl">I build performant, accessible, and user-friendly web apps using React, Node.js and a touch of data-science for recommendation features. Currently working on a using MERN and real-world datasets.</p>

            <div className="flex items-center gap-4">
              <a href="#projects" className="inline-flex items-center gap-2 bg-cyan-400 text-black px-4 py-2 rounded-md font-semibold hover:opacity-95">Work <ArrowRight size={16} /></a>
              <a href="#contact" className="inline-flex items-center gap-2 border border-white/10 px-4 py-2 rounded-md hover:bg-white/5">Contact</a>
            </div>

            <div className="flex items-center gap-4 mt-4">
              <a aria-label="Github" href="https://github.com/shubhamsabale93" className="p-2 rounded-md bg-white/5 hover:bg-white/10"><Github size={18} /></a>
              <a aria-label="LinkedIn" href="https://www.linkedin.com/in/shubham-sabale-0b25b1268/" className="p-2 rounded-md bg-white/5 hover:bg-white/10"><Linkedin size={18} /></a>
              <a aria-label="Mail" href="mailto:shubhamsabale4733@gmail.com" className="p-2 rounded-md bg-white/5 hover:bg-white/10"><Mail size={18} /></a>
            </div>
          </motion.div>

         <motion.div
initial={{ opacity: 0, scale: 0.98 }}
animate={{ opacity: 1, scale: 1 }}
transition={{ duration: 0.6 }}
className="flex justify-center md:justify-end"
>
<div className="relative group w-80 h-80 sm:w-96 sm:h-96 rounded-full overflow-hidden shadow-2xl">
{/* Glow Background */}
<div className="absolute inset-0 bg-gradient-to-br from-cyan-500/30 via-blue-500/20 to-purple-500/30 blur-2xl group-hover:blur-3xl transition-all duration-700"></div>


{/* Ring Outline */}
<div className="absolute inset-0 rounded-full border-2 border-cyan-400/50 group-hover:border-cyan-300 transition-all duration-500"></div>


{/* Profile Image */}
<img src={ProPhoto} alt="profile" className="relative w-full h-full object-cover rounded-full group-hover:scale-105 transition-transform duration-700" />
</div>

</motion.div>

        </section>

        {/* ABOUT */}
        <section id="about" className="max-w-6xl mx-auto px-6 py-16">
          <h2 className="text-3xl font-bold mb-8">About Me</h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
            {/* LEFT — IMAGE + EXPERIENCE */}
            <div className="space-y-6">
              <div className="w-75 h-75 rounded-3xl overflow-hidden bg-white/10 flex items-center justify-center shadow-lg">
                <img
                  src={Photo}
                  alt="profile"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-5 rounded-xl bg-white/5 border border-white/10 space-y-2">
                <h3 className="text-xl font-semibold">Experience</h3>
                
                <p className="text-slate-300 text-sm">
                  <span className="font-semibold">MERN Stack Developer</span> Fresher-Looking a Softwere Development Role
                </p>
                <p className="text-slate-300 text-sm">
                  Worked on building scalable full‑stack applications, REST APIs,
                  and UI/UX focused frontend systems.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-white/5 border border-white/10 space-y-2">
                <h3 className="text-xl font-semibold">Collin IT Solution</h3>
                <p className="text-slate-300 text-sm">Java Web Developer Intern</p>
                <p className="text-slate-300 text-sm">Built dashboards, authentication system and integrated MongoDB pipelines.</p>
              </div>
            </div>

            {/* RIGHT — TEXT + TECH STACK */}
            <div className="lg:col-span-2 space-y-6">
              <p className="text-slate-300 text-lg leading-relaxed">
                I'm a Web Developer developer passionate about creating seamless, modern,
                and high‑performance web applications. My expertise revolves around the
                MERN stack along with Tailwind CSS, cloud deployment and building real‑world
                projects like recommendation systems.
              </p>

              <h3 className="text-xl font-semibold mt-6">Technologies I Use</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mt-3">
                {["Java","React", "Node.js", "MongoDB", "Express", "Tailwind CSS", "JavaScript", "Git", "Firebase", "JWT", "Redux", "Vite", "Rest APIs","SQL"].map((tech, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-center py-3 rounded-lg bg-white/5 border border-white/10 text-sm text-slate-200 hover:bg-white/10 transition"
                  >
                    {tech}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* EDUCATION */}
        <section id="education" className="max-w-6xl mx-auto px-6 py-12">
          <h2 className="text-2xl font-bold mb-6">Education</h2>
          <div className="space-y-4">
            <div className="p-5 rounded-xl bg-white/5 border border-white/10">
              <h3 className="text-lg font-semibold">Bachelor of Computer Engineering</h3>
              <p className="text-slate-300 text-sm">Savitribai Phule Pune University</p>
              <p className="text-slate-400 text-xs mt-1">2021 – 2025</p>
              <p className="text-slate-400 text-xs mt-1">CGPA-8.18</p>
            </div>
          </div>
        </section>

        

        {/* PROJECTS */}
       <section id="projects" className="max-w-6xl mx-auto px-6 py-12">
  <h2 className="text-2xl font-bold mb-6">Selected projects</h2>

  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
    {projectData.map((project, i) => (
      <article key={i} className="rounded-xl bg-white/4 p-4 hover:scale-[1.02] transition-shadow duration-200">
        
        <div className="h-36 rounded-md bg-white/6 flex items-center justify-center mb-3">
          <img src={project.image} alt="project" className="h-30" />
        </div>

        <h3 className="font-semibold">{project.title}</h3>

        <p className="text-sm text-slate-300 mt-2">
          {project.description}
        </p>

        <div className="mt-4 flex items-center gap-3">
          <a className="text-sm font-medium inline-flex items-center gap-2" href={project.link} target="_blank" rel="noreferrer">
            View <ArrowRight size={14} />
          </a>
        </div>

      </article>
    ))}
  </div>
</section>

{/* CERTIFICATIONS */}
<section id="certifications" className="max-w-6xl mx-auto px-6 py-12">
  <h2 className="text-3xl font-bold mb-8">Certifications</h2>

  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

    {/* CARD 1 */}
    <div className="group rounded-xl overflow-hidden bg-white/5 border border-white/10 hover:shadow-xl hover:shadow-cyan-500/10 transition-all duration-300">
      
      {/* IMAGE */}
      <div className="h-40 overflow-hidden">
        <img 
          src={Cert1} 
          alt="MERN Certificate"
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
        />
      </div>

      {/* CONTENT */}
      <div className="p-5 space-y-2">
        <h3 className="font-semibold text-lg">Full Stack MERN Development</h3>
        <p className="text-sm text-slate-300">Road to Code</p>
        <p className="text-xs text-slate-400">Issued: 2024</p>

        <a 
          href="https://drive.google.com/file/d/1L-OjUB_Zeqg_j-Kk28vWYdVOINOKnVmb/view?usp=drive_link" 
          target="_blank"
          className="inline-flex items-center gap-2 text-cyan-300 text-sm mt-2 hover:underline"
        >
          View Certificate
        </a>
      </div>
    </div>

    {/* CARD 2 */}
    <div className="group rounded-xl overflow-hidden bg-white/5 border border-white/10 hover:shadow-xl hover:shadow-cyan-500/10 transition-all duration-300">
      
      <div className="h-40 overflow-hidden">
        <img 
          src={Cert2}
          alt="Java Certificate"
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
        />
      </div>

      <div className="p-5 space-y-2">
        <h3 className="font-semibold text-lg">Java Programming</h3>
        <p className="text-sm text-slate-300">Oracle</p>
        <p className="text-xs text-slate-400">Issued: 2023</p>

        <a href="https://drive.google.com/file/d/1Q2bdBPFiosrzOsRw5xmpE_q6V0FMkV_M/view?usp=drive_link" className="text-cyan-300 text-sm hover:underline">
          View Certificate
        </a>
      </div>
    </div>

    {/* CARD 3 */}
    <div className="group rounded-xl overflow-hidden bg-white/5 border border-white/10 hover:shadow-xl hover:shadow-cyan-500/10 transition-all duration-300">
      
      <div className="h-40 overflow-hidden">
        <img 
          src={Cert3} 
          alt="DSA Certificate"
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
        />
      </div>

      <div className="p-5 space-y-2">
        <h3 className="font-semibold text-lg">Cyber Security</h3>
        <p className="text-sm text-slate-300">Saiyant University</p>
        <p className="text-xs text-slate-400">Issued: 2023</p>

        <a href="https://drive.google.com/file/d/1Cl6rodnUGzpe8c-hgDoI8ISkyazW80tg/view?usp=drive_link" className="text-cyan-300 text-sm hover:underline">
          View Certificate
        </a>
      </div>
    </div>

  </div>
</section>





        {/* CONTACT */}
        <section id="contact" className="max-w-6xl mx-auto px-6 py-12">
          <div className="rounded-xl bg-gradient-to-br from-white/4 to-white/3 p-6 md:p-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h2 className="text-2xl font-bold">Get in touch</h2>
                <p className="text-slate-300 mt-3">I'm open for new opportunities — feel free to send a message.</p>

                <div className="mt-6 flex items-center gap-3 text-sm text-slate-200">
                  <Github size={18} /> <span>github.com/Shubham Sabale</span>
                </div>
                <div className="mt-3 flex items-center gap-3 text-sm text-slate-200">
                  <Linkedin size={18} /> <span>linkedin.com/in/shubhamsabale</span>
                </div>
              </div>

              <form className="space-y-4" onSubmit={onSubmit}>
                <input className="w-full bg-transparent border border-white/10 rounded-md px-3 py-2" placeholder="Your name" type="text" name="name"/>
                <input className="w-full bg-transparent border border-white/10 rounded-md px-3 py-2" placeholder="Email"  type="email" name="email"/>
                <textarea className="w-full bg-transparent border border-white/10 rounded-md px-3 py-2 h-32" placeholder="Message" name="message" />
                <div className="flex justify-end">
                  <button type="submit" className="inline-flex items-center gap-2 bg-cyan-400 text-black px-4 py-2 rounded-md font-semibold">Send</button>
                </div>

                <p>{result}</p>
              </form>
            </div>
          </div>
        </section>

        <footer className="py-8 mt-12">
          <div className="max-w-6xl mx-auto px-6 text-center text-sm text-slate-400">© {new Date().getFullYear()} Shubham Sabale — Built with React + Tailwind</div>
        </footer>
      </main>
    </div>
  );
}
export default Home;