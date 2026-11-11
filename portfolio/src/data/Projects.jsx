export const projects = [
  {
    id: 'gas-station-finder',
    title: 'Gas Station Finder',
    description: 'Mobile application that helps users locate nearby gas stations and check real-time fuel availability.',
    longDescription: 'A React Native mobile application integrated with Firebase for real-time data synchronization. Users can search for nearby stations, filter by fuel type, and view current prices and availability. Built with offline-first architecture using AsyncStorage for caching.',
    technologies: ['React Native', 'Firebase', 'Node.js', 'AsyncStorage', 'Google Maps API'],
    github: 'https://github.com/MakAlemNega',
    demo: null,
    featured: true,
    year: 2025,
  },
  {
    id: 'parking-occupancy-detection',
    title: 'Parking Occupancy Detection',
    description: 'Computer vision system for monitoring parking space availability in real time using OpenCV.',
    longDescription: 'Python-based computer vision project that processes video feeds to detect parking space occupancy. Uses background subtraction and contour detection with OpenCV. Achieves 94% accuracy in controlled environments. Designed for integration with smart city infrastructure.',
    technologies: ['Python', 'OpenCV', 'NumPy', 'Computer Vision', 'Image Processing'],
    github: 'https://github.com/MakAlemNega/Parking-Spot-Identifier',
    demo: null,
    featured: true,
    year: 2025,
  },
  {
    id: 'vowslink',
    title: 'VowsLink — Digital Wedding Invitation Platform',
    description: 'Web application for creating and managing digital wedding invitations with RSVP tracking.',
    longDescription: 'Full-stack MERN application for digital wedding invitations. Features customizable templates, guest list management, RSVP tracking with email notifications, and analytics dashboard. Built with React, Node.js, Express, and MongoDB. Includes PDF generation for printable versions.',
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Mongoose', 'Nodemailer', 'PDFKit'],
    github: 'https://github.com/MakAlemNega/vowslink',
    demo: null,
    featured: true,
    year: 2024,
  },
];

export function getProjectById(id) {
  return projects.find(p => p.id === id);
}

export function getFeaturedProjects() {
  return projects.filter(p => p.featured);
}