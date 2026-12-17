
import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Float } from '@react-three/drei'
import { motion } from 'motion/react'

// 3D SPHERE
function Sphere() {
  const sphereRef = useRef()

  useFrame((state, delta) => {
    if (sphereRef.current) {
      sphereRef.current.rotation.y += delta * 0.2
      sphereRef.current.rotation.x =
        Math.sin(state.clock.elapsedTime * 0.3) * 0.15
    }
  })

  return (
    <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.8}>
      <mesh ref={sphereRef}>
        <icosahedronGeometry args={[1.65, 5]} />
        <meshStandardMaterial
          color="#8b5cf6"
          metalness={0.85}
          roughness={0.2}
        />
      </mesh>
    </Float>
  )
}

function HeroSphere() {
  return (
    <div className="sphere-container">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={1.2} />
        <directionalLight
          position={[3, 4, 5]}
          intensity={3}
          color="#ffffff"
        />
        <pointLight
          position={[-3, -2, 2]}
          intensity={5}
          color="#8b5cf6"
        />
        <pointLight
          position={[3, 2, -2]}
          intensity={3}
          color="#2563eb"
        />

        <Sphere />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          rotateSpeed={0.6}
        />
      </Canvas>
    </div>
  )
}

// PROJECTS
const projects = [
  {
    name: 'Masibambane College',
    category: 'School Management Platform',
    description:
      'A comprehensive school website and management platform featuring online admissions, administration, teacher portals and reporting.',
    tech: 'React · Node.js · MongoDB',
    link: 'https://masibambane-college.vercel.app/',
    number: '01',
  },
  {
    name: 'AURA Beauty Store',
    category: 'Full-Stack E-commerce',
    description:
      'A luxury hair and perfume online store with customer authentication, email verification, product management and order processing.',
    tech: 'React · Express · MongoDB',
    link: 'https://aura-mu-orpin.vercel.app/',
    number: '02',
  },
  {
    name: 'Vusumzi Picks',
    category: '3D Furniture E-commerce',
    description:
      'An interactive furniture shopping experience combining modern e-commerce design with immersive 3D product customisation.',
    tech: 'React · Three.js · Node.js',
    link: 'https://vusumzi-picks.vercel.app/',
    number: '03',
  },
  {
    name: 'Focus G',
    category: 'Clothing E-commerce',
    description:
      'A modern online clothing store designed to showcase fashion products and provide a convenient digital shopping experience.',
    tech: 'React · JavaScript · CSS',
    link: 'https://focus-g-gamma.vercel.app/',
    number: '04',
  },
  {
    name: 'TheeMaker Atelier',
    category: 'Luxury E-commerce',
    description:
      'A luxury online storefront concept focused on elegant product presentation and a refined shopping experience.',
    tech: 'React · JavaScript · CSS',
    link: 'https://theemakeratelierstore.vercel.app/',
    number: '05',
  },
  {
    name: 'Furniture Hub SA',
    category: 'Furniture E-commerce',
    description:
      'A digital furniture storefront designed to help customers explore furniture and shop online.',
    tech: 'React · Three.js',
    link: 'https://furniture-inky-two.vercel.app/',
    number: '06',
  },
  {
    name: 'K4Y1 Streetwear',
    category: 'Fashion E-commerce',
    description:
      'A streetwear clothing store with a modern fashion-focused online shopping interface.',
    tech: 'HTML · CSS · JavaScript',
    link: 'https://k4y1.vercel.app/',
    number: '07',
  },
  {
    name: 'Shiyakulenga Store',
    category: 'E-commerce',
    description:
      'An online retail storefront designed to present products and support a digital shopping experience.',
    tech: 'React · JavaScript · CSS',
    link: 'https://shiyakulengastore.vercel.app/',
    number: '08',
  },
  {
    name: 'EGOFIX Store',
    category: 'E-commerce',
    description:
      'An online store showcasing responsive product layouts and a customer-friendly shopping experience.',
    tech: 'HTML · CSS · JavaScript',
    link: 'https://vusumzimbekembe53-coder.github.io/EGOFIX-eco/',
    number: '09',
  },
  {
    name: 'Émeraude Perfume Store',
    category: 'Perfume E-commerce',
    description:
      'A perfume storefront focused on elegant branding and product presentation.',
    tech: 'HTML · CSS · JavaScript',
    link: 'https://vusumzimbekembe53-coder.github.io/Emaraude-Ecommerce-/',
    number: '10',
  },
]

// SKILLS
const skills = [
  'HTML5',
  'CSS3',
  'JavaScript',
  'React.js',
  'Tailwind CSS',
  'Node.js',
  'Express.js',
  'MongoDB',
  'REST APIs',
  'Three.js',
  'Blender',
  'Git & GitHub',
]

// NAVBAR
function Navbar() {
  return (
    <nav className="navbar">
      <a href="#home" className="logo">
        VUSI<span>.</span>DEV
      </a>

      <div className="nav-links">
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </div>

      <a href="#contact" className="nav-cta">
        Let's Talk <span aria-hidden="true">↗</span>
      </a>
    </nav>
  )
}

// HERO
function Hero() {
  return (
    <section className="hero section" id="home">
      <div className="hero-content">
        <motion.div
          className="availability"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="status-dot" />
          AVAILABLE FOR OPPORTUNITIES
        </motion.div>

        <motion.p
          className="hero-intro"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          HELLO, I'M VUSUMZI MBEKEMBE
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          I build digital
          <br />
          experiences that
          <br />
          <span>make an impact.</span>
        </motion.h1>

        <motion.p
          className="hero-description"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
        >
          Full-Stack Web Developer specialising in React, Node.js and
          interactive web experiences. I turn ideas into modern digital
          products for businesses.
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <a href="#projects" className="button-primary">
            Explore My Work <span aria-hidden="true">↗</span>
          </a>

          <a
  href="https://wa.me/27699303923"
  target="_blank"
  rel="noreferrer"
  className="button-secondary"
>
  Get In Touch
</a>
        </motion.div>

        <div className="hero-location">
          <span aria-hidden="true">⌖</span>
          Johannesburg, South Africa
        </div>
      </div>

      {/* 3D SPHERE */}
      <motion.div
        className="hero-visual"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="sphere-glow" />

        <HeroSphere />

        <div className="sphere-label">
          <span aria-hidden="true">✧</span>
          CREATIVITY MEETS TECHNOLOGY
        </div>
      </motion.div>

      <a href="#about" className="scroll-indicator">
        <span aria-hidden="true">↓</span> SCROLL TO EXPLORE
      </a>
    </section>
  )
}

// ABOUT
function About() {
  return (
    <section className="section about-section" id="about">
      <div className="section-heading">
        <span className="eyebrow">01 / ABOUT ME</span>
        <h2>
          Developer by passion.
          <br />
          <span>Problem solver by nature.</span>
        </h2>
      </div>

      <div className="about-content">
        <p>
          I'm Vusumzi, a self-taught Full-Stack Web Developer based in
          Johannesburg, South Africa. Since July 2024, I've been building
          responsive websites, e-commerce platforms and digital solutions
          that help businesses establish their online presence.
        </p>

        <p>
          My work combines frontend creativity with backend functionality.
          I enjoy solving problems, learning new technologies and creating
          experiences that are both visually engaging and practical.
        </p>

        <div className="about-facts">
          <div>
            <strong>2024</strong>
            <span>Development journey started</span>
          </div>

          <div>
            <strong>10+</strong>
            <span>Portfolio projects</span>
          </div>

          <div>
            <strong>Full-Stack</strong>
            <span>Development focus</span>
          </div>
        </div>
      </div>
    </section>
  )
}

// SKILLS
function Skills() {
  return (
    <section className="section skills-section" id="skills">
      <div className="section-heading">
        <span className="eyebrow">02 / MY TOOLKIT</span>
        <h2>
          Technologies I use to
          <br />
          <span>bring ideas to life.</span>
        </h2>
      </div>

      <div className="skills-grid">
        {skills.map((skill, index) => (
          <motion.div
            className="skill-card"
            key={skill}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.04 }}
          >
            <span className="skill-symbol" aria-hidden="true">
              &lt;/&gt;
            </span>
            <span>{skill}</span>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

// PROJECTS
function Projects() {
  return (
    <section className="section projects-section" id="projects">
      <div className="section-heading">
        <span className="eyebrow">03 / SELECTED WORK</span>
        <h2>
          Things I've
          <br />
          <span>built with purpose.</span>
        </h2>
        <p>
          A selection of websites and digital experiences I've designed
          and developed.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <motion.article
            className="project-card"
            key={project.number}
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{
              duration: 0.5,
              delay: (index % 2) * 0.1,
            }}
          >
            <div className="project-top">
              <span>{project.number} / PROJECT</span>
              <span className="project-symbol" aria-hidden="true">
                ◇
              </span>
            </div>

            <span className="project-category">
              {project.category}
            </span>

            <h3>{project.name}</h3>

            <p>{project.description}</p>

            <span className="project-tech">{project.tech}</span>

            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="project-link"
              aria-label={`Visit ${project.name}`}
            >
              View Live Project <span aria-hidden="true">↗</span>
            </a>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

// CONTACT
function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <span className="eyebrow">04 / LET'S CONNECT</span>

      <h2>
        Have an idea?
        <br />
        <span>Let's build something.</span>
      </h2>

      <p>
        Looking for a developer or want to bring your business online?
        I'd love to hear about your project.
      </p>

      <a
        href="mailto:vusumzimbekembe@gmail.com"
        className="button-primary contact-button"
      >
        Send Me An Email <span aria-hidden="true">↗</span>
      </a>

      <div className="social-links">
        <a
          href="https://github.com/vusumzimbekembe53-coder"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          title="GitHub"
        >
          GH
        </a>

        <a
          href="https://www.linkedin.com/in/vusumzi-mbekembe/"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
          title="LinkedIn"
        >
          in
        </a>

        <a
          href="mailto:vusumzimbekembe@gmail.com"
          aria-label="Email"
          title="Email"
        >
          @
        </a>
      </div>
    </section>
  )
}

// FOOTER
function Footer() {
  return (
    <footer className="footer">
      <a href="#home" className="logo">
        VUSI<span>.</span>DEV
      </a>

      <p>Designed & built by Vusumzi Mbekembe © 2026</p>

      <a href="#home">Back to top ↑</a>
    </footer>
  )
}

// MAIN APP
export default function App() {
  return (
    <div className="portfolio">
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}
