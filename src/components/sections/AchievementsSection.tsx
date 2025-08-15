import { motion } from 'framer-motion'
import { Trophy, Medal, Star, Target, Award, Crown, Zap, Globe, User } from 'lucide-react'

const achievements = [
  {
    title: '1st Rank – Microsoft Hackathon 2025',
    description: 'Led winning team in Microsoft\'s premier hackathon competition with innovative AI solution',
    icon: Trophy,
    category: 'Competition',
    color: 'from-yellow-500 to-orange-500',
    stats: { participants : 'Across India'}
  },
    {
    title: 'Internship Opportunity in Japan',
    description: 'Selected for prestigious international Internship Opportunity in Japan',
    icon: Globe,
    category: 'International',
    color: 'from-cyan-500 to-blue-500',
    stats: { duartion: '6 Months+', location: 'Japan' }
  },
  {
    title: 'Job Opportunity – Amsterdam',
    description: 'Selected for prestigious international Job Opportunity in Netherlands',
    icon: Globe,
    category: 'International',
    color: 'from-blue-500 to-purple-500',
    stats: { duration: '6 months', location: 'Netherlands' }
  },
  {
    title: 'Highest Scorer – IIT Kharagpur Optima',
    description: 'Achieved highest score in competitive programming challenge at IIT Kharagpur',
    icon: Star,
    category: 'Academic',
    color: 'from-green-500 to-teal-500',
    stats: { participants: '2000+', score: '99%' }
  },
  {
    title: '1st Rank – Think Tank Challenge 2025',
    description: 'Winner of innovative thinking and problem-solving competition',
    icon: Zap,
    category: 'Innovation',
    color: 'from-purple-500 to-pink-500',
    stats: {category: 'Innovation' }
  },
  {
    title: '1st Rank – Mathematics',
    description: 'Secured top position in advanced mathematics competition',
    icon: Target,
    category: 'Academic',
    color: 'from-red-500 to-orange-500',
    stats: { level: 'National', rank: '1st' }
  },
  {
    title: 'World Record Holder',
    description: 'Achieved world record in technology innovation and implementation',
    icon: Crown,
    category: 'World Record',
    color: 'from-indigo-500 to-blue-500',
    stats: { category: 'Tech Innovation', year: '2024' }
  },
  {
    title: 'Google Cybersecurity Certified',
    description: 'Completed advanced cybersecurity certification from Google',
    icon: Award,
    category: 'Certification',
    color: 'from-cyan-500 to-blue-500',
    stats: { issuer: 'Google', validity: 'Lifetime' }
  },
  {
    title: 'Microsoft Azure Fundamentals',
    description: 'Certified in Microsoft Azure cloud computing fundamentals',
    icon: Medal,
    category: 'Certification',
    color: 'from-teal-500 to-green-500',
    stats: { issuer: 'Microsoft', validity: 'Lifetime' }
  }
]

const stats = [
  { number: '40+', label: 'Technical Certifications', icon: Award },
  { number: '5x', label: 'Major Competition Wins', icon: Trophy },
  { number: '1', label: 'World Record', icon: Crown },
  { number: '2', label: 'Companies Founded', icon: Star },
  { number: '3x', label: 'International Communities Leader', icon: User }
]

export function AchievementsSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  }

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6 } }
  }

  const cardHoverVariants = {
    hover: {
      scale: 1.05,
      rotateY: 5,
      boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
      transition: { duration: 0.3 }
    }
  }

  return (
    <section id="achievements" className="py-20 bg-gradient-to-br from-muted/20 to-background">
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
              Achievements & Certifications
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              A collection of notable accomplishments, competition wins, and professional certifications 
              that showcase expertise and dedication to excellence in technology and leadership.
            </p>
          </motion.div>

          {/* Stats Overview */}
          <motion.div variants={itemVariants} className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                variants={itemVariants}
                whileHover={{ scale: 1.1, rotate: 2 }}
                className="text-center bg-card p-6 rounded-lg shadow-lg border"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-full mb-4">
                  <stat.icon className="w-6 h-6 text-primary" />
                </div>
                <motion.h3 
                  className="text-3xl font-bold text-primary mb-2"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, type: "spring", stiffness: 100 }}
                >
                  {stat.number}
                </motion.h3>
                <p className="text-sm text-muted-foreground font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Achievements Grid */}
          <motion.div 
            variants={itemVariants}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.title}
                variants={itemVariants}
                whileHover="hover"
                className="group"
              >
                <motion.div
                  variants={cardHoverVariants}
                  className="bg-card p-6 rounded-xl shadow-lg border hover:border-primary/50 transition-colors h-full"
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-3 rounded-lg bg-gradient-to-r ${achievement.color} text-white`}>
                      <achievement.icon size={24} />
                    </div>
                    <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full font-medium">
                      {achievement.category}
                    </span>
                  </div>

                  {/* Content */}
                  <h3 className="text-lg font-bold mb-3 group-hover:text-primary transition-colors">
                    {achievement.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                    {achievement.description}
                  </p>

                  {/* Stats */}
                  <div className="flex flex-wrap gap-2">
                    {Object.entries(achievement.stats).map(([key, value]) => (
                      <div key={key} className="bg-muted/50 px-2 py-1 rounded text-xs">
                        <span className="text-muted-foreground capitalize">{key}:</span>
                        <span className="ml-1 font-medium">{value}</span>
                      </div>
                    ))}
                  </div>

                  {/* Animated Badge */}
                  <motion.div
                    className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity"
                    initial={{ rotate: -90, scale: 0 }}
                    whileInView={{ rotate: 0, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${achievement.color}`}></div>
                  </motion.div>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>

          {/* Additional Certifications Note */}
          <motion.div 
            variants={itemVariants}
            className="text-center mt-16 bg-primary/5 p-8 rounded-xl border border-primary/10"
          >
            <h3 className="text-xl font-bold mb-3">40+ Technical Certifications</h3>
            <p className="text-muted-foreground">
              In addition to the major achievements listed above, I hold over 40 technical certifications 
              spanning various domains including cloud computing, cybersecurity, software development, 
              project management, and emerging technologies. Each certification represents a commitment 
              to continuous learning and staying at the forefront of technological advancement.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}