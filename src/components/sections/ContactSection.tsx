import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Send, MessageCircle, Linkedin, Github, ExternalLink } from 'lucide-react'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Textarea } from '../ui/textarea'
import Swal from 'sweetalert2'

const contactInfo = [
  {
    icon: Phone,
    label: 'Phone',
    value: '+91 96656 58240',
    action: () => window.open('tel:+919665658240')
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'sumitwaghmare645@gmail.com',
    action: () => window.open('mailto:sumitwaghmare645@gmail.com')
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Nagpur, Maharashtra, India',
    action: () => window.open('https://maps.google.com/?q=Nagpur,Maharashtra,India')
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: 'Quick Message',
    action: () => window.open('https://wa.me/919665658240')
  }
]

const socialLinks = [
  {
    name: 'LinkedIn',
    icon: Linkedin,
    url: 'https://www.linkedin.com/in/sumit-waghmare-49b3b2326',
    color: 'bg-blue-600 hover:bg-blue-700'
  },
  {
    name: 'GitHub',
    icon: Github,
    url: 'https://github.com/sumitwaghmare',
    color: 'bg-gray-800 hover:bg-gray-900'
  },
  {
    name: 'CodeElevate',
    icon: ExternalLink,
    url: 'https://codeelevateacademy.tech',
    color: 'bg-purple-600 hover:bg-purple-700'
  },
  {
    name: 'SuPrazo',
    icon: ExternalLink,
    url: 'https://suprazotech.in',
    color: 'bg-indigo-600 hover:bg-indigo-700'
  }
]

interface FormData {
  name: string
  email: string
  subject: string
  message: string
}

export function ContactSection() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validation
    if (!formData.name || !formData.email || !formData.message) {
      Swal.fire({
        icon: 'error',
        title: 'Missing Information',
        text: 'Please fill in all required fields.',
        confirmButtonColor: '#3b82f6'
      })
      return
    }

    setIsSubmitting(true)

    try {
      // Show success message
      await Swal.fire({
        icon: 'success',
        title: 'Message Sent!',
        text: 'Thank you for your message. I\'ll redirect you to WhatsApp to continue our conversation.',
        confirmButtonText: 'Continue to WhatsApp',
        confirmButtonColor: '#22c55e'
      })

      // Create WhatsApp message
      const whatsappMessage = `Hello Sumit! 

*Contact Form Submission*
Name: ${formData.name}
Email: ${formData.email}
Subject: ${formData.subject || 'General Inquiry'}

Message:
${formData.message}

Looking forward to hearing from you!`

      const encodedMessage = encodeURIComponent(whatsappMessage)
      window.open(`https://wa.me/919665658240?text=${encodedMessage}`, '_blank')

      // Reset form
      setFormData({ name: '', email: '', subject: '', message: '' })
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'There was an error sending your message. Please try again.',
        confirmButtonColor: '#ef4444'
      })
    } finally {
      setIsSubmitting(false)
    }
  }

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

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-background to-muted/20">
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
              Let's Connect
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Ready to discuss your next project, explore collaboration opportunities, or just want to say hello? 
              I'd love to hear from you and explore how we can work together.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <motion.div variants={itemVariants}>
              <div className="space-y-8">
                <div>
                  <h3 className="text-2xl font-bold mb-6">Get in Touch</h3>
                  <p className="text-muted-foreground mb-8">
                    Whether you're looking to build something amazing, need technical consulting, 
                    or want to discuss partnership opportunities, I'm always excited to connect 
                    with fellow innovators and entrepreneurs.
                  </p>
                </div>

                {/* Contact Methods */}
                <div className="grid grid-cols-2 gap-4">
                  {contactInfo.map((info, index) => (
                    <motion.button
                      key={info.label}
                      variants={itemVariants}
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={info.action}
                      className="bg-card p-4 rounded-lg shadow-md border hover:border-primary/50 transition-colors text-left"
                    >
                      <div className="flex items-center mb-2">
                        <info.icon className="w-5 h-5 text-primary mr-2" />
                        <span className="font-semibold">{info.label}</span>
                      </div>
                      <p className="text-sm text-muted-foreground">{info.value}</p>
                    </motion.button>
                  ))}
                </div>

                {/* Social Links */}
                <div>
                  <h4 className="font-semibold mb-4">Follow & Connect</h4>
                  <div className="flex gap-4">
                    {socialLinks.map((social) => (
                      <motion.button
                        key={social.name}
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => window.open(social.url, '_blank')}
                        className={`p-3 rounded-full text-white transition-colors ${social.color}`}
                        title={social.name}
                      >
                        <social.icon size={20} />
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Quick WhatsApp */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-green-50 dark:bg-green-950/20 p-6 rounded-lg border border-green-200 dark:border-green-800"
                >
                  <h4 className="font-semibold text-green-800 dark:text-green-200 mb-2 flex items-center">
                    <MessageCircle className="w-5 h-5 mr-2" />
                    Prefer Quick Chat?
                  </h4>
                  <p className="text-green-700 dark:text-green-300 text-sm mb-4">
                    For faster communication, feel free to message me directly on WhatsApp. 
                    I typically respond within a few hours during business hours.
                  </p>
                  <Button 
                    onClick={() => window.open('https://wa.me/919665658240', '_blank')}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Message on WhatsApp
                  </Button>
                </motion.div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div variants={itemVariants}>
              <div className="bg-card p-8 rounded-xl shadow-lg border">
                <h3 className="text-2xl font-bold mb-6">Send a Message</h3>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium mb-2">
                        Name *
                      </label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Your full name"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium mb-2">
                        Email *
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="your.email@example.com"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium mb-2">
                      Subject
                    </label>
                    <Input
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder="What would you like to discuss?"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-2">
                      Message *
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Tell me about your project, idea, or how I can help..."
                      rows={6}
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          className="w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"
                        />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        Send Message
                      </>
                    )}
                  </Button>

                  <p className="text-xs text-muted-foreground text-center">
                    By sending this message, you agree to continue the conversation via WhatsApp 
                    for faster and more direct communication.
                  </p>
                </form>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}