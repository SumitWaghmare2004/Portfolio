// import { motion } from 'framer-motion'
// import { ExternalLink, Github, Eye, Code, Zap, Users } from 'lucide-react'
// import { Button } from '../ui/button'

// const projects = [
//   {
//     title: 'CampusEye.ai',
//     description: 'Advanced AI-powered campus monitoring and analytics platform that revolutionizes campus security and management through intelligent surveillance and predictive insights.',
//     fullDescription: 'CampusEye.ai is a comprehensive artificial intelligence platform designed for modern campus management. It integrates computer vision, machine learning, and IoT sensors to provide real-time monitoring, security analytics, and predictive insights. The system helps institutions enhance safety, optimize resource utilization, and improve overall campus experience.',
//     technologies: ['AI/ML', 'Computer Vision', 'React', 'Node.js', 'MongoDB', 'TensorFlow'],
//     image: '/api/placeholder/600/400', // Replace with actual project image
//     liveUrl: 'https://campuseye.ai', // Replace with actual live URL
//     githubUrl: 'https://github.com/sumitwaghmare/campuseye', // Replace with actual GitHub URL
//     category: 'AI & Machine Learning',
//     status: 'Live',
//     features: ['Real-time monitoring', 'Predictive analytics', 'Smart alerts', 'Dashboard insights'],
//     impact: { users: '10K+', institutions: '50+', accuracy: '96%' }
//   },
//   {
//     title: 'IPapo Website',
//     description: 'Innovative intellectual property management platform that streamlines patent and trademark processes with automated workflows and intelligent document processing.',
//     fullDescription: 'IPapo is a next-generation intellectual property management system that simplifies complex patent and trademark processes. The platform leverages automation, AI-driven document analysis, and collaborative workflows to help inventors, businesses, and legal professionals manage their IP portfolio efficiently.',
//     technologies: ['React', 'Spring Boot', 'PostgreSQL', 'Docker', 'AWS', 'Elasticsearch'],
//     image: '/api/placeholder/600/400', // Replace with actual project image
//     liveUrl: 'https://ipapo.com', // Replace with actual live URL
//     githubUrl: 'https://github.com/sumitwaghmare/ipapo', // Replace with actual GitHub URL
//     category: 'Web Application',
//     status: 'In Development',
//     features: ['Document automation', 'Workflow management', 'Collaboration tools', 'Analytics dashboard'],
//     impact: { patents: '1K+', timesSaved: '70%', clients: '200+' }
//   },
//   {
//     title: 'CodeElevate Learning Platform',
//     description: 'Comprehensive coding education platform with interactive courses, real-time coding environments, and AI-powered personalized learning paths.',
//     fullDescription: 'CodeElevate Academy\'s flagship learning platform offers a complete coding education experience. Features include interactive coding environments, AI-powered personalized learning paths, real-time collaboration tools, and comprehensive progress tracking. The platform serves thousands of students worldwide.',
//     technologies: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'Docker', 'Kubernetes'],
//     image: '/api/placeholder/600/400', // Replace with actual project image
//     liveUrl: 'https://platform.codeelevate.com', // Replace with actual live URL
//     githubUrl: 'https://github.com/codeelevate/platform', // Replace with actual GitHub URL
//     category: 'EdTech Platform',
//     status: 'Live',
//     features: ['Interactive coding', 'AI tutoring', 'Progress tracking', 'Community features'],
//     impact: { students: '25K+', courses: '100+', completion: '85%' }
//   },
//   {
//     title: 'SuPrazo Tech Solutions',
//     description: 'Enterprise-grade digital transformation suite offering cloud migration, automation tools, and scalable infrastructure solutions for modern businesses.',
//     fullDescription: 'SuPrazo Technologies\' flagship product suite designed to accelerate digital transformation for enterprises. The platform includes cloud migration tools, process automation, infrastructure monitoring, and scalable deployment solutions. Built with modern DevOps practices and cloud-native architecture.',
//     technologies: ['Microservices', 'Kubernetes', 'AWS/Azure', 'Terraform', 'Grafana', 'Prometheus'],
//     image: '/api/placeholder/600/400', // Replace with actual project image
//     liveUrl: 'https://solutions.suprazo.com', // Replace with actual live URL
//     githubUrl: 'https://github.com/suprazo/solutions', // Replace with actual GitHub URL
//     category: 'Enterprise Solutions',
//     status: 'Live',
//     features: ['Cloud migration', 'Process automation', 'Infrastructure monitoring', 'Scalable deployment'],
//     impact: { enterprises: '100+', migration: '99.9%', costSaving: '40%' }
//   }
// ]

// export function ProjectsSection() {
//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: { staggerChildren: 0.2 }
//     }
//   }

//   const itemVariants = {
//     hidden: { y: 50, opacity: 0 },
//     visible: { y: 0, opacity: 1, transition: { duration: 0.6 } }
//   }

//   return (
//     <section id="projects" className="py-20 bg-gradient-to-br from-background to-muted/20">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <motion.div
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true, amount: 0.1 }}
//           variants={containerVariants}
//         >
//           {/* Section Header */}
//           <motion.div variants={itemVariants} className="text-center mb-16">
//             <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
//               Featured Projects
//             </h2>
//             <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
//               Innovative solutions and platforms that showcase technical expertise, 
//               entrepreneurial vision, and commitment to creating impactful technology.
//             </p>
//           </motion.div>

//           {/* Projects Grid */}
//           <div className="space-y-20">
//             {projects.map((project, index) => (
//               <motion.div
//                 key={project.title}
//                 variants={itemVariants}
//                 className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-8 lg:gap-12 items-center`}
//               >
//                 {/* Project Image */}
//                 <motion.div
//                   whileHover={{ scale: 1.05, rotateY: index % 2 === 0 ? 5 : -5 }}
//                   className="lg:w-1/2"
//                 >
//                   <div className="relative group overflow-hidden rounded-xl shadow-2xl">
//                     {/* Replace with actual project image */}
//                     <div className="aspect-video bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
//                       <div className="text-white text-center">
//                         <Code size={64} className="mx-auto mb-4" />
//                         <p className="text-lg font-semibold">{project.title}</p>
//                         <p className="text-sm opacity-80">Project Preview</p>
//                       </div>
//                     </div>
                    
//                     {/* Overlay */}
//                     <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
//                       <div className="p-6 text-white">
//                         <div className="flex gap-3">
//                           {project.liveUrl && (
//                             <Button 
//                               size="sm" 
//                               onClick={() => window.open(project.liveUrl, '_blank')}
//                               className="bg-white/20 hover:bg-white/30 text-white border-white/20"
//                             >
//                               <Eye className="w-4 h-4 mr-2" />
//                               Live Demo
//                             </Button>
//                           )}
//                           {project.githubUrl && (
//                             <Button 
//                               size="sm" 
//                               variant="outline"
//                               onClick={() => window.open(project.githubUrl, '_blank')}
//                               className="bg-white/20 hover:bg-white/30 text-white border-white/20"
//                             >
//                               <Github className="w-4 h-4 mr-2" />
//                               Code
//                             </Button>
//                           )}
//                         </div>
//                       </div>
//                     </div>

//                     {/* Status Badge */}
//                     <div className="absolute top-4 right-4">
//                       <span className={`px-3 py-1 rounded-full text-xs font-medium ${
//                         project.status === 'Live' 
//                           ? 'bg-green-500 text-white' 
//                           : 'bg-yellow-500 text-white'
//                       }`}>
//                         {project.status}
//                       </span>
//                     </div>
//                   </div>
//                 </motion.div>

//                 {/* Project Details */}
//                 <div className="lg:w-1/2">
//                   <motion.div
//                     initial={{ x: index % 2 === 0 ? 50 : -50, opacity: 0 }}
//                     whileInView={{ x: 0, opacity: 1 }}
//                     viewport={{ once: true }}
//                     transition={{ duration: 0.6, delay: 0.2 }}
//                   >
//                     {/* Category */}
//                     <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
//                       {project.category}
//                     </span>

//                     {/* Title */}
//                     <h3 className="text-3xl font-bold mb-4 group-hover:text-primary transition-colors">
//                       {project.title}
//                     </h3>

//                     {/* Description */}
//                     <p className="text-muted-foreground mb-6 leading-relaxed">
//                       {project.fullDescription}
//                     </p>

//                     {/* Key Features */}
//                     <div className="mb-6">
//                       <h4 className="font-semibold mb-3 flex items-center">
//                         <Zap className="w-4 h-4 mr-2 text-primary" />
//                         Key Features
//                       </h4>
//                       <div className="grid grid-cols-2 gap-2">
//                         {project.features.map((feature) => (
//                           <div key={feature} className="flex items-center text-sm">
//                             <div className="w-2 h-2 bg-primary rounded-full mr-2"></div>
//                             {feature}
//                           </div>
//                         ))}
//                       </div>
//                     </div>

//                     {/* Impact Stats */}
//                     <div className="mb-6">
//                       <h4 className="font-semibold mb-3 flex items-center">
//                         <Users className="w-4 h-4 mr-2 text-primary" />
//                         Impact & Metrics
//                       </h4>
//                       <div className="flex flex-wrap gap-4">
//                         {Object.entries(project.impact).map(([key, value]) => (
//                           <div key={key} className="bg-muted/50 px-3 py-1 rounded-lg">
//                             <div className="text-lg font-bold text-primary">{value}</div>
//                             <div className="text-xs text-muted-foreground capitalize">{key}</div>
//                           </div>
//                         ))}
//                       </div>
//                     </div>

//                     {/* Technologies */}
//                     <div className="mb-6">
//                       <h4 className="font-semibold mb-3">Technologies Used</h4>
//                       <div className="flex flex-wrap gap-2">
//                         {project.technologies.map((tech) => (
//                           <span
//                             key={tech}
//                             className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium"
//                           >
//                             {tech}
//                           </span>
//                         ))}
//                       </div>
//                     </div>

//                     {/* Action Buttons */}
//                     <div className="flex gap-4">
//                       {project.liveUrl && (
//                         <Button 
//                           onClick={() => window.open(project.liveUrl, '_blank')}
//                           className="bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90"
//                         >
//                           <ExternalLink className="w-4 h-4 mr-2" />
//                           View Live
//                         </Button>
//                       )}
//                       {project.githubUrl && (
//                         <Button 
//                           variant="outline"
//                           onClick={() => window.open(project.githubUrl, '_blank')}
//                         >
//                           <Github className="w-4 h-4 mr-2" />
//                           Source Code
//                         </Button>
//                       )}
//                     </div>
//                   </motion.div>
//                 </div>
//               </motion.div>
//             ))}
//           </div>

//           {/* Call to Action */}
//           <motion.div 
//             variants={itemVariants}
//             className="text-center mt-16 bg-primary/5 p-8 rounded-xl border border-primary/10"
//           >
//             <h3 className="text-2xl font-bold mb-4">Interested in Collaboration?</h3>
//             <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
//               These projects represent just a fraction of my work in technology innovation. 
//               I'm always open to discussing new opportunities, partnerships, and collaborative ventures.
//             </p>
//             <Button 
//               size="lg"
//               onClick={() => window.open('https://wa.me/919665658240', '_blank')}
//               className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700"
//             >
//               Let's Discuss Your Project
//             </Button>
//           </motion.div>
//         </motion.div>
//       </div>
//     </section>
//   )
// }