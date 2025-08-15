import { motion } from 'framer-motion'
import { GraduationCap, Award, Code, Globe, Users, Lightbulb } from 'lucide-react'

const timeline = [
  {
    year: '2021-2025',
    title: 'B.Tech in Information Technology',
    institution: 'Priyadarshini Bhagwati College of Engineering, Nagpur',
    description: 'Specialized in modern software development, cybersecurity, and emerging technologies',
    icon: GraduationCap,
    color: 'from-blue-500 to-cyan-500'
  },
  {
    year: '2023',
    title: 'Founded CodeElevate Academy',
    institution: 'CEO & Founder',
    description: 'Established a leading educational platform for coding and technology skills development',
    icon: Lightbulb,
    color: 'from-purple-500 to-pink-500'
  },
  {
    year: '2024',
    title: 'Co-Founded SuPrazo Technologies',
    institution: 'Co-Founder & CTO',
    description: 'Launched innovative technology solutions company focusing on digital transformation',
    icon: Code,
    color: 'from-orange-500 to-red-500'
  },
  {
    year: '2024-Present',
    title: 'Brand Ambassador & Campus Ambassador',
    institution: 'RTMNU University & Google',
    description: 'Representing prestigious institutions and driving tech initiatives across campuses',
    icon: Users,
    color: 'from-green-500 to-teal-500'
  }
]

const skills = [
  { name: 'FullStack Development', level: 95, color: 'bg-gradient-to-r from-red-500 to-orange-500' },
  { name: 'Machine Learning', level: 92, color: 'bg-gradient-to-r from-green-500 to-emerald-500' },
  { name: 'Artificial Intelligence', level: 88, color: 'bg-gradient-to-r from-blue-500 to-cyan-500' },
  { name: 'Cybersecurity', level: 90, color: 'bg-gradient-to-r from-purple-500 to-violet-500' },
  { name: 'Cloud Computing', level: 85, color: 'bg-gradient-to-r from-indigo-500 to-blue-500' },
  { name: 'Leadership', level: 98, color: 'bg-gradient-to-r from-yellow-500 to-orange-500' },
  { name: 'Public Speaking', level: 90, color: 'bg-gradient-to-r from-pink-500 to-rose-500' },
  { name: 'Project Management', level: 93, color: 'bg-gradient-to-r from-teal-500 to-cyan-500' }
]

const certifications = [
  { name: 'Google Cybersecurity', issuer: 'Google', icon: '🛡️' },
  { name: 'Microsoft Azure Fundamentals', issuer: 'Microsoft', icon: '☁️' },
  { name: 'Java Programming', issuer: 'Oracle', icon: '☕' },
  { name: 'React Development', issuer: 'Meta', icon: '⚛️' },
  { name: 'Cloud Architecture', issuer: 'AWS', icon: '🏗️' },
  { name: 'DevOps Fundamentals', issuer: 'Docker', icon: '🐳' },
  { name: 'System Designs Fundamentals', issuer: 'Microsoft', icon: '🛠️' },
  { name: 'Professional Carrier', issuer: 'TCS', icon: '💼' }
]

export function AboutSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  }

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6 } }
  }

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-background to-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={containerVariants}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
              About Me
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              A passionate technology leader, entrepreneur, and educator dedicated to driving innovation and 
              empowering the next generation of tech professionals through cutting-edge solutions and mentorship.
            </p>
          </motion.div>

          {/* Education & Career Timeline */}
          <motion.div variants={itemVariants} className="mb-20">
            <h3 className="text-3xl font-bold text-center mb-12">Journey & Milestones</h3>
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-primary to-purple-600 rounded-full"></div>
              
              {timeline.map((item, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className={`relative flex items-center ${index % 2 === 0 ? 'justify-start' : 'justify-end'} mb-16`}
                >
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8' : 'pl-8'}`}>
                    <motion.div
                      whileHover={{ scale: 1.05, rotateY: 5 }}
                      className={`bg-card p-6 rounded-lg shadow-lg border-l-4 border-gradient-to-b ${item.color}`}
                    >
                      <div className="flex items-center mb-3">
                        <div className={`p-2 rounded-full bg-gradient-to-r ${item.color} text-white mr-3`}>
                          <item.icon size={24} />
                        </div>
                        <span className="text-sm font-semibold text-primary">{item.year}</span>
                      </div>
                      <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                      <p className="text-sm text-muted-foreground mb-2">{item.institution}</p>
                      <p className="text-sm">{item.description}</p>
                    </motion.div>
                  </div>
                  
                  {/* Timeline Node */}
                  <motion.div
                    whileHover={{ scale: 1.2 }}
                    className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-white border-4 border-primary rounded-full z-10"
                  ></motion.div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Skills Section */}
          <motion.div variants={itemVariants} className="mb-20">
            <h3 className="text-3xl font-bold text-center mb-12">Skills & Expertise</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  variants={itemVariants}
                  whileHover={{ scale: 1.02 }}
                  className="bg-card p-4 rounded-lg shadow-md"
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold">{skill.name}</span>
                    <span className="text-sm text-muted-foreground">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
                    <motion.div
                      className={`h-full ${skill.color} rounded-full`}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, delay: index * 0.1 }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Certifications */}
          <motion.div variants={itemVariants}>
            <h3 className="text-3xl font-bold text-center mb-12">Certifications & Badges</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {certifications.map((cert, index) => (
                <motion.div
                  key={cert.name}
                  variants={itemVariants}
                  whileHover={{ 
                    scale: 1.1, 
                    rotateY: 10,
                    boxShadow: "0 10px 30px rgba(0,0,0,0.2)"
                  }}
                  className="bg-card p-4 rounded-lg shadow-md text-center border hover:border-primary/50 transition-colors"
                >
                  <div className="text-4xl mb-2">{cert.icon}</div>
                  <h4 className="font-semibold text-sm mb-1">{cert.name}</h4>
                  <p className="text-xs text-muted-foreground">{cert.issuer}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}