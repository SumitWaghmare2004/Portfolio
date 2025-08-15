import { motion } from 'framer-motion'
import { Heart, Code, Coffee, Linkedin, Github, Mail, Phone, ExternalLink } from 'lucide-react'

const quickLinks = [
  { name: 'About', href: '#about' },
  { name: 'Achievements', href: '#achievements' },
  { name: 'Projects', href: '#projects' },
  { name: 'Leadership', href: '#leadership' },
  { name: 'Contact', href: '#contact' }
]

const companies = [
  { name: 'CodeElevate Academy', url: 'https://codeelevateacademy.tech' },
  { name: 'SuPrazo Technologies', url: 'https://suprazotech.in' }
]

const socialLinks = [
  { icon: Linkedin, url: 'https://www.linkedin.com/in/sumit-waghmare-49b3b2326', color: 'hover:text-blue-400' },
  { icon: Github, url: 'https://github.com/sumitwaghmare', color: 'hover:text-gray-400' },
  { icon: Mail, url: 'mailto:sumitwaghmare645@gmail.com', color: 'hover:text-green-400' },
  { icon: Phone, url: 'tel:+919665658240', color: 'hover:text-yellow-400' }
]

export function Footer() {
  const currentYear = new Date().getFullYear()

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="bg-muted/50 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="md:col-span-2">
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-2xl font-bold bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent mb-4"
            >
              Sumit Krishna Waghmare
            </motion.h3>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-muted-foreground mb-4 max-w-md"
            >
              Technology leader, entrepreneur, and educator passionate about innovation, 
              building impactful solutions, and empowering the next generation of tech professionals.
            </motion.p>
            
            {/* Companies */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="space-y-2 mb-6"
            >
              {companies.map((company) => (
                <div key={company.name}>
                  <button
                    onClick={() => window.open(company.url, '_blank')}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center"
                  >
                    <ExternalLink className="w-3 h-3 mr-2" />
                    {company.name}
                  </button>
                </div>
              ))}
            </motion.div>

            {/* Social Links */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="flex space-x-4"
            >
              {socialLinks.map((social, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => window.open(social.url, '_blank')}
                  className={`text-muted-foreground transition-colors ${social.color}`}
                >
                  <social.icon size={20} />
                </motion.button>
              ))}
            </motion.div>
          </div>

          {/* Quick Links */}
          <div>
            <motion.h4 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-semibold mb-4"
            >
              Quick Links
            </motion.h4>
            <motion.ul 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="space-y-2"
            >
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </motion.ul>
          </div>

          {/* Contact Info */}
          <div>
            <motion.h4 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-semibold mb-4"
            >
              Contact Info
            </motion.h4>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="space-y-2 text-sm text-muted-foreground"
            >
              <p>Nagpur, Maharashtra, India</p>
              <button 
                onClick={() => window.open('tel:+919665658240')}
                className="hover:text-primary transition-colors block"
              >
                +91 96656 58240
              </button>
              <button 
                onClick={() => window.open('mailto:sumitwaghmare645@gmail.com')}
                className="hover:text-primary transition-colors block"
              >
                sumitwaghmare645@gmail.com
              </button>
              <button 
                onClick={() => window.open('https://wa.me/919665658240')}
                className="hover:text-green-500 transition-colors block"
              >
                WhatsApp Available
              </button>
            </motion.div>
          </div>
        </div>

        {/* Bottom Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="border-t border-border pt-8 mt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="text-sm text-muted-foreground">
              © {currentYear} Sumit Krishna Waghmare. All rights reserved.
            </div>

            {/* Made with Love */}
            <motion.div 
              className="flex items-center text-sm text-muted-foreground"
              whileHover={{ scale: 1.05 }}
            >
              <span>Made by Sumit Waghmare</span>
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="mx-1"
              >
                <Heart className="w-4 h-4 text-red-500" fill="currentColor" />
              </motion.span>
              <Code className="w-4 h-4 mx-1" />
              <span>and</span>
              <Coffee className="w-4 h-4 ml-1" />
            </motion.div>

            {/* Resume Download */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.open('/resume.pdf', '_blank')}
              className="text-sm text-primary hover:text-primary/80 transition-colors font-medium"
            >
              Download Resume
            </motion.button>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}