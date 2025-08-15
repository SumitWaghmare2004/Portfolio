import { motion } from 'framer-motion'
import { Users, Mic, Calendar, Award, Building, Globe, Heart, Lightbulb} from 'lucide-react'

const leadershipRoles = [
  {
    title: 'CEO & Founder',
    organization: 'CodeElevate Academy',
    period: '2023 - Present',
    description: 'Leading a premier coding education platform serving 25,000+ students globally. Established comprehensive curriculum, built world-class instructor team, and created innovative learning methodologies.',
    achievements: ['25K+ students trained', '100+ courses launched', '95% completion rate', '50+ corporate partnerships'],
    icon: Building,
    color: 'from-blue-500 to-cyan-500'
  },
  {
    title: 'Co-Founder & CTO',
    organization: 'SuPrazo Technologies',
    period: '2024 - Present',
    description: 'Co-leading innovative technology solutions company focused on digital transformation. Architecting scalable solutions for enterprise clients and driving technical excellence.',
    achievements: ['100+ enterprise clients', '₹10Cr+ revenue generated', '99.9% uptime achieved', '40% cost savings for clients'],
    icon: Globe,
    color: 'from-purple-500 to-pink-500'
  },
  {
    title: 'Brand Ambassador',
    organization: 'RTMNU University',
    period: '2024 - Present',
    description: 'Representing the university in tech initiatives, student mentorship programs, and industry collaborations. Bridging academia and industry for better student outcomes.',
    achievements: ['500+ students mentored', '20+ industry partnerships', '15+ campus events organized', '90% placement success'],
    icon: Award,
    color: 'from-green-500 to-teal-500'
  },
  {
    title: 'Campus Ambassador',
    organization: 'Google',
    period: '2024 - Present',
    description: 'Promoting Google technologies and initiatives across university campuses. Conducting workshops, hackathons, and technical sessions for students and faculty.',
    achievements: ['50+ workshops conducted', '2000+ developers reached', '10+ hackathons organized', '30+ speakers coordinated'],
    icon: Lightbulb ,
    color: 'from-orange-500 to-red-500'
  } , 
    {
    title: 'SPC Member',
    organization: 'LTJSS - Placement Cell',
    period: '2023 - Present',
    description: 'Promoting Google technologies and initiatives across university campuses. Conducting workshops, hackathons, and technical sessions for students and faculty.',
    achievements: ['50+ Workshops , Seminars conducted', '2000+ students interaction', '10+ Placement Drives', '30+ Events coordinated'],
    icon: Mic,
    color: 'from-orange-500 to-red-500'
  }
]

const speakingEngagements = [
  {
    event: 'Google I/O Extended Nagpur',
    topic: 'Future of AI in Education',
    audience: '500+ developers',
    year: '2024'
  },
  {
    event: 'Microsoft Tech Summit',
    topic: 'Cloud-Native Application Development',
    audience: '800+ professionals',
    year: '2024'
  },
  {
    event: 'TechFest IIT Bombay',
    topic: 'Entrepreneurship in Tech',
    audience: '1200+ students',
    year: '2024'
  },
  {
    event: 'DevCon India',
    topic: 'Scaling Startup Technologies',
    audience: '600+ entrepreneurs',
    year: '2024'
  }
]

const volunteering = [
  {
    organization: 'NGO 2 Connect',
    role: 'Technical Mentor',
    impact: 'Teaching coding to underprivileged children',
    duration: '2 years',
    icon: Heart
  },
  {
    organization: 'Women in Tech Initiative',
    role: 'Advisor & Mentor',
    impact: 'Supporting women entrepreneurs in technology',
    duration: '1.5 years',
    icon: Users
  },
  {
    organization: 'Open Source Community',
    role: 'Core Contributor',
    impact: 'Contributing to major open-source projects',
    duration: '3 years',
    icon: Globe
  }
]

export function LeadershipSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  }

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6 } }
  }

  return (
    <section id="leadership" className="py-20 bg-gradient-to-br from-muted/20 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={containerVariants}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent leading-tight md:leading-[1.3]">
              Leadership & Speaking
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Driving innovation, inspiring communities, and leading transformative initiatives 
              across technology, education, and entrepreneurship sectors.
            </p>
          </motion.div>

          {/* Leadership Roles */}
          <motion.div variants={itemVariants} className="mb-20">
            <h3 className="text-3xl font-bold text-center mb-12 flex items-center justify-center">
              <Users className="w-8 h-8 mr-3 text-primary" />
              Leadership Roles
            </h3>
            
            <div className="grid lg:grid-cols-2 gap-8">
              {leadershipRoles.map((role, index) => (
                <motion.div
                  key={role.title}
                  variants={itemVariants}
                  whileHover={{ 
                    scale: 1.02, 
                    rotateY: 3,
                    boxShadow: "0 20px 40px rgba(0,0,0,0.1)"
                  }}
                  className="bg-card p-6 rounded-xl shadow-lg border hover:border-primary/50 transition-colors"
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-3 rounded-lg bg-gradient-to-r ${role.color} text-white`}>
                      <role.icon size={24} />
                    </div>
                    <span className="text-sm text-muted-foreground font-medium">
                      {role.period}
                    </span>
                  </div>

                  {/* Content */}
                  <h4 className="text-xl font-bold mb-2">{role.title}</h4>
                  <p className="text-primary font-semibold mb-3">{role.organization}</p>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                    {role.description}
                  </p>

                  {/* Achievements */}
                  <div>
                    <h5 className="font-semibold mb-2 text-sm">Key Achievements:</h5>
                    <div className="grid grid-cols-2 gap-2">
                      {role.achievements.map((achievement) => (
                        <div key={achievement} className="flex items-start text-xs">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2 mt-1.5 flex-shrink-0"></div>
                          <span>{achievement}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Speaking Engagements */}
          <motion.div variants={itemVariants} className="mb-20">
            <h3 className="text-3xl font-bold text-center mb-12 flex items-center justify-center">
              <Mic className="w-8 h-8 mr-3 text-primary" />
              Speaking Engagements
            </h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              {speakingEngagements.map((engagement, index) => (
                <motion.div
                  key={engagement.event}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="bg-card p-6 rounded-lg shadow-md border hover:border-primary/50 transition-colors"
                >
                  <div className="flex items-center justify-between mb-3">
                    <Calendar className="w-5 h-5 text-primary" />
                    <span className="text-sm font-semibold text-primary">{engagement.year}</span>
                  </div>
                  <h4 className="text-lg font-bold mb-2">{engagement.event}</h4>
                  <p className="text-muted-foreground font-medium mb-2">{engagement.topic}</p>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Users className="w-4 h-4 mr-1" />
                    {engagement.audience}
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div 
              variants={itemVariants}
              className="text-center mt-8 bg-primary/5 p-6 rounded-lg border border-primary/10"
            >
              <p className="text-muted-foreground">
                <strong>Total Impact :</strong> Reached 5000+ professionals, developers, and students 
                through speaking engagements across India's top technology conferences and events.
              </p>
            </motion.div>
          </motion.div>

          {/* Volunteering & Community Impact */}
          <motion.div variants={itemVariants}>
            <h3 className="text-3xl font-bold text-center mb-12 flex items-center justify-center">
              <Heart className="w-8 h-8 mr-3 text-red-500" />
              Community Impact & Volunteering
            </h3>
            
            <div className="grid md:grid-cols-3 gap-6">
              {volunteering.map((activity, index) => (
                <motion.div
                  key={activity.organization}
                  variants={itemVariants}
                  whileHover={{ 
                    scale: 1.05, 
                    rotateY: 5,
                    boxShadow: "0 15px 30px rgba(0,0,0,0.1)"
                  }}
                  className="bg-card p-6 rounded-xl shadow-lg border text-center"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-4">
                    <activity.icon className="w-8 h-8 text-red-500" />
                  </div>
                  <h4 className="text-lg font-bold mb-2">{activity.organization}</h4>
                  <p className="text-primary font-semibold mb-2">{activity.role}</p>
                  <p className="text-muted-foreground text-sm mb-3">{activity.impact}</p>
                  <span className="inline-block px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-medium">
                    {activity.duration}
                  </span>
                </motion.div>
              ))}
            </div>

            <motion.div 
              variants={itemVariants}
              className="text-center mt-12 bg-gradient-to-r from-red-50 to-pink-50 dark:from-red-950/20 dark:to-pink-950/20 p-8 rounded-xl border border-red-200 dark:border-red-800"
            >
              <h4 className="text-xl font-bold mb-4 text-red-800 dark:text-red-200">
                Community Impact Philosophy
              </h4>
              <p className="text-red-700 dark:text-red-300 max-w-3xl mx-auto">
                "True leadership extends beyond personal success to lifting others up. Through mentorship, 
                education, and community service, we create ripple effects that transform entire ecosystems. 
                Every line of code taught, every barrier broken, and every dream enabled contributes to a 
                more inclusive and innovative future for all."
              </p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}