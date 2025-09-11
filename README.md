# IKappal East Africa Limited - PPE E-commerce Platform

A modern e-commerce platform for Personal Protective Equipment (PPE), laboratory, industrial, and safety supplies in East Africa.

## 🚀 Live Demo

- **Production**: [ikappal-ecommerce.pages.dev](https://ikappal-ecommerce.pages.dev)
- **GitHub**: [tkiptuyo/ikappal-ecommerce](https://github.com/tkiptuyo/ikappal-ecommerce)

## ✨ Features

- **Instant Loading**: Optimized performance with zero loading delays
- **12 PPE Product Categories**: Eye Protection, Hand Protection, Respiratory, etc.
- **Search & Filter**: Real-time product search and category filtering
- **WhatsApp Integration**: Direct ordering via WhatsApp
- **Admin Dashboard**: Excel upload for bulk product management
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Email Contact**: Professional contact form integration

## 🛠 Tech Stack

- **Frontend**: React 18, Redux, Tailwind CSS
- **Backend**: Node.js, Express (for development)
- **Deployment**: Cloudflare Pages
- **Data Management**: LocalStorage + Excel uploads
- **Styling**: Tailwind CSS with custom components

## 🏗 Cloudflare Pages Deployment

### Build Configuration
- **Build Command**: `cd frontend && npm install && npm run build`
- **Build Output Directory**: `frontend/build`
- **Node.js Version**: 18.x

### Environment Variables
No environment variables required for production deployment.

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm

### Local Development

1. **Clone the repository:**
```bash
git clone https://github.com/tkiptuyo/ikappal-ecommerce.git
cd ikappal-ecommerce
```

2. **Install dependencies:**
```bash
cd frontend && npm install
```

3. **Run the development server:**
```bash
npm start
```

4. **Access the application:**
- Frontend: http://localhost:3000
- Admin Dashboard: http://localhost:3000/admin

## 📊 Product Management

### Admin Features
- **Excel Upload**: Bulk upload products via Excel files
- **Product Statistics**: View total products and categories
- **Export Data**: Download current product catalog
- **Delete Products**: Remove individual products

### Sample Products
The platform includes 12 professional PPE products across categories:
- Eye Protection (Safety Goggles, Face Shields)
- Hand Protection (Nitrile Gloves, Cut Resistant Gloves)
- Respiratory Protection (N95 Masks)
- And more...

## 🔧 Performance Optimizations

- **Zero Async Operations**: Instant product loading
- **No Large File Downloads**: Eliminated 33KB JSON loading
- **LocalStorage Caching**: Fast data retrieval
- **Optimized Build**: Minimal bundle size

## 📱 Contact & Ordering

- **WhatsApp Ordering**: Direct product ordering with details
- **Email Contact**: Professional inquiries to ikappal@ikappal.com
- **Responsive Design**: Optimized for all devices

## 🚀 Deployment

The application automatically deploys to Cloudflare Pages on every push to the main branch.

### Manual Deployment
```bash
# Build for production
cd frontend && npm run build

# Deploy to Cloudflare Pages
# (Automatic via GitHub integration)
```

## 📄 License

MIT License - see LICENSE file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

**IKappal East Africa Limited** - Your trusted source for PPE and safety equipment in East Africa.
Build timestamp: Thu Sep 11 08:37:43 EAT 2025
