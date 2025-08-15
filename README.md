# Sumit Krishna Waghmare - Professional Portfolio Website

A world-class, production-ready portfolio website showcasing the achievements, projects, and leadership of **Sumit Krishna Waghmare** - CEO & Founder of CodeElevate Academy, Co-Founder of SuPrazo Technologies, Brand Ambassador of RTMNU University, and Campus Ambassador of Google.

## 🚀 Features

### Frontend
- **Modern React 18** with TypeScript for type safety
- **Advanced Framer Motion** animations with 3D effects and particle systems
- **Tailwind CSS** with custom design system and dark/light mode
- **Responsive design** optimized for mobile, tablet, and desktop
- **SweetAlert2** integration for beautiful popup messages
- **Smooth scrolling** and parallax effects throughout
- **Interactive components** with hover states and micro-interactions

### Backend
- **Spring Boot 3.2** RESTful API
- **PostgreSQL** database for message storage
- **WhatsApp integration** for direct communication
- **Form validation** and error handling
- **Health check endpoints** for monitoring
- **Docker ready** with multi-stage builds

### Design Features
- **Premium color palette** with gradients and professional styling
- **HD video background** support (placeholder included)
- **Animated profile image** with certification badges
- **Interactive timeline** for career journey
- **Skill bars with animations** and progress indicators
- **Achievement cards** with hover effects
- **Project showcase** with live previews
- **Contact form** with WhatsApp redirect

## 🏗️ Architecture

```
portfolio-website/
├── src/                          # React frontend source
│   ├── components/               # Reusable UI components
│   │   ├── ui/                  # shadcn/ui components
│   │   └── sections/            # Page sections
│   ├── hooks/                   # Custom React hooks
│   └── lib/                     # Utility functions
├── backend/                     # Spring Boot backend
│   └── src/main/java/           # Java source code
├── docker-compose.yml           # Multi-container setup
├── Dockerfile.frontend          # Frontend container
├── Dockerfile.backend           # Backend container
└── nginx.conf                   # Web server configuration
```

## 🛠️ Technology Stack

### Frontend
- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **shadcn/ui** component library
- **SweetAlert2** for notifications
- **Lucide React** for icons

### Backend
- **Java 17** with Spring Boot 3.2
- **Spring Data JPA** for database operations
- **PostgreSQL** for data persistence
- **Maven** for dependency management
- **Docker** for containerization

### Infrastructure
- **Nginx** for reverse proxy and static file serving
- **Docker Compose** for multi-container orchestration
- **PostgreSQL** database with connection pooling
- **Redis** for caching (optional)

## 🚀 Quick Start

### Prerequisites
- **Node.js** 18+ and npm
- **Java** 17+
- **Docker** and Docker Compose
- **PostgreSQL** (if running locally)

### Development Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/sumitwaghmare/portfolio-website.git
   cd portfolio-website
   ```

2. **Frontend Setup**
   ```bash
   npm install
   npm run dev
   ```
   Frontend will be available at `http://localhost:5173`

3. **Backend Setup**
   ```bash
   cd backend
   mvn spring-boot:run
   ```
   Backend API will be available at `http://localhost:8080`

### Docker Deployment

1. **Build and run all services**
   ```bash
   docker-compose up -d
   ```

2. **Access the application**
   - **Frontend**: http://localhost
   - **Backend API**: http://localhost:8080
   - **Database**: localhost:5432

3. **View logs**
   ```bash
   docker-compose logs -f
   ```

4. **Stop services**
   ```bash
   docker-compose down
   ```

## 📱 Responsive Design

The website is fully responsive with optimized layouts for:

- **Mobile** (< 768px): Single column, touch-optimized navigation
- **Tablet** (768px - 1024px): Adapted layouts with proper spacing
- **Desktop** (> 1024px): Full multi-column layouts with advanced animations

## 🎨 Customization Guide

### Replace Profile Image
1. Add your profile image to `public/images/profile.jpg`
2. Update the image reference in `HeroSection.tsx`:
   ```jsx
   // Replace the placeholder div with:
   <img src="/images/profile.jpg" alt="Profile" className="w-full h-full rounded-full object-cover" />
   ```

### Replace HD Video Background
1. Add your video file to `public/videos/background.mp4`
2. Update `HeroSection.tsx`:
   ```jsx
   // Replace the background div with:
   <video autoPlay muted loop className="w-full h-full object-cover">
     <source src="/videos/background.mp4" type="video/mp4" />
   </video>
   ```

### Update Contact Information
1. Edit contact details in `ContactSection.tsx`
2. Update WhatsApp number in `backend/src/main/resources/application.yml`
3. Update social media links in `Footer.tsx`

### Customize Colors and Branding
1. Edit color variables in `src/index.css`
2. Update gradients and brand colors throughout components
3. Replace logo references with your actual logos

## 🔧 API Documentation

### Contact Form Endpoint
```
POST /api/contact/submit
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Partnership Inquiry",
  "message": "I would like to discuss collaboration opportunities."
}
```

**Response:**
```json
{
  "success": true,
  "message": "Message processed successfully!",
  "whatsappUrl": "https://wa.me/919665658240?text=..."
}
```

### Health Check
```
GET /api/contact/health
```

## 📊 Performance Optimizations

- **Lazy loading** for images and components
- **Code splitting** for optimal bundle sizes
- **Gzip compression** on all static assets
- **CDN-ready** static asset configuration
- **Database indexing** for fast queries
- **Connection pooling** for database efficiency

## 🔒 Security Features

- **Input validation** on all form fields
- **SQL injection prevention** with prepared statements
- **XSS protection** headers
- **CORS** configuration for secure API access
- **Rate limiting** ready configuration
- **HTTPS** ready with SSL certificate support

## 🚀 Production Deployment

### Environment Variables
Create `.env.production` file:
```env
# Database
DATABASE_URL=jdbc:postgresql://your-db-host:5432/portfolio_db
DATABASE_USERNAME=your-username
DATABASE_PASSWORD=your-secure-password

# WhatsApp
WHATSAPP_PHONE_NUMBER=your-whatsapp-number

# Spring Profile
SPRING_PROFILES_ACTIVE=production
```

### SSL Certificate Setup
1. Obtain SSL certificates from Let's Encrypt or your provider
2. Update `nginx.conf` with SSL configuration
3. Update Docker Compose to mount certificate files

### Database Backup
```bash
# Create backup
docker-compose exec postgres pg_dump -U postgres portfolio_db > backup.sql

# Restore backup
docker-compose exec -i postgres psql -U postgres portfolio_db < backup.sql
```

## 📈 Analytics Integration

Ready for integration with:
- **Google Analytics 4**
- **Google Tag Manager**
- **Facebook Pixel**
- **LinkedIn Insight Tag**

Add tracking codes to `index.html` head section.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📞 Support & Contact

**Sumit Krishna Waghmare**
- 📧 Email: sumit@codeelevate.com
- 📱 WhatsApp: +91 96656 58240
- 💼 LinkedIn: [linkedin.com/in/sumitwaghmare](https://linkedin.com/in/sumitwaghmare)
- 🐙 GitHub: [github.com/sumitwaghmare](https://github.com/sumitwaghmare)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **React Community** for the amazing ecosystem
- **Spring Boot** for the robust backend framework
- **Tailwind CSS** for the utility-first CSS framework
- **Framer Motion** for beautiful animations
- **shadcn/ui** for the excellent component library

---

**Built with ❤️ by Sumit Krishna Waghmare**

*This portfolio represents a commitment to excellence in technology, leadership, and innovation. Every component has been crafted to showcase professional expertise while maintaining the highest standards of code quality and user experience.*