import studymateHero from '../assets/images/studymate-hero.jpg'
import studymateDetail from '../assets/images/studymate-detail.jpg'
import text2imgHero from '../assets/images/text2img-hero.jpg'
import text2imgDetail from '../assets/images/text2img-detail.jpg'
import healthcareHero from '../assets/images/healthcare-hero.jpg'
import healthcareDetail from '../assets/images/healthcare-detail.jpg'
import studentHero from '../assets/images/student-hero.jpg'
import lowlightHero from '../assets/images/lowlight-hero.jpg'
import lowlightDetail from '../assets/images/lowlight-detail.jpg'
import studentDashboardShot from '../assets/screenshots/student-dashboard.png'
import studentDetailShot from '../assets/screenshots/student-detail-view.png'
import studentAddShot from '../assets/screenshots/student-add.png'
import t2iSample1 from '../assets/screenshots/t2i-sample-1.png'
import t2iSample2 from '../assets/screenshots/t2i-sample-2.png'

export const projects = [
  {
    id: 'studymate-ai',
    index: '01',
    title: 'StudyMate AI',
    repoName: 'StudyMate_AI',
    subtitle: 'AI-powered study assistant using RAG, FAISS, Groq, React, and FastAPI to answer questions from college notes and PDFs.',
    category: 'AI & Full-Stack App',
    year: '2026',
    primaryLanguage: 'JavaScript / Python',
    shortDescription:
      'An AI-powered study assistant built to answer questions directly from uploaded college notes and PDFs using retrieval-augmented generation.',
    overview:
      'AI-powered study assistant using RAG, FAISS, Groq, React, and FastAPI to answer questions from college notes and PDFs.',
    structure:
      'Split into a Python Backend directory (with authentication and uploaded PDF documents) and a React + Vite frontend under studymate-ai/ containing dedicated pages for Home, Documents, Login, and Register.',
    implementation:
      'The frontend uses React 19, React Router, Tailwind CSS, react-markdown with remark-gfm, and Lucide icons across modular components including ChatWindow, ChatInput, ChatMessage, FileUpload, DocumentList, and SourceCard.',
    highlights: [
      'RAG-based question answering from college notes and PDFs',
      'Document upload and management pages paired with a chat interface',
      'SourceCard and markdown message rendering (react-markdown + remark-gfm)',
      'Backend auth module alongside React Login and Register pages',
    ],
    technologies: ['React', 'Vite', 'Tailwind CSS', 'React Router', 'Python', 'FastAPI', 'RAG', 'FAISS', 'Groq'],
    heroImage: studymateHero,
    detailImage: studymateDetail,
    detailCaption: 'Abstract visual representing layered notes, retrieval, and structured answers.',
    links: {
      github: 'https://github.com/PavanPatil2273/StudyMate_AI',
    },
  },
  {
    id: 'text-to-image-generator',
    index: '02',
    title: 'Text-to-Image Generator',
    repoName: 'Text-to-Image-Generator',
    subtitle: 'AI-powered web app that converts text prompts into images using the ClipDrop API.',
    category: 'MERN & AI Web App',
    year: '2026',
    primaryLanguage: 'JavaScript',
    shortDescription:
      'Converts text prompts into images with the ClipDrop API, complete with authentication, a credit-based usage system, and saved history in MongoDB.',
    overview:
      'Full-stack AI web application that sends user text prompts from a React + Tailwind interface through a Node.js/Express backend to the ClipDrop API and stores generation history in MongoDB.',
    structure:
      'Organized into a React/Vite client (Text-to-image/) and an Express server (server/) with MongoDB/Mongoose models, authentication routes, and API integration.',
    implementation:
      'Frontend uses React, Tailwind CSS, React Router, Axios, and Motion. Backend uses Express 5, Mongoose, bcrypt/bcryptjs, JWT, CORS, and dotenv, with image history persisted for viewing, reusing prompts, and deletion.',
    highlights: [
      'Generate images from text prompts via ClipDrop API integration',
      'User authentication with JWT and bcrypt password hashing',
      'Credit-based generation flow and saved MongoDB history',
      'History view supporting prompt reuse and item deletion',
    ],
    technologies: ['React', 'Tailwind CSS', 'Vite', 'Motion', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'ClipDrop API'],
    heroImage: text2imgHero,
    detailImage: text2imgDetail,
    detailCaption: 'Editorial study representing prompt-to-image generation and contact-sheet history.',
    extraImages: [
      { src: t2iSample1, caption: 'Actual repo asset — sample_img_1.png' },
      { src: t2iSample2, caption: 'Actual repo asset — sample_img_2.png' },
    ],
    links: {
      github: 'https://github.com/PavanPatil2273/Text-to-Image-Generator',
    },
  },
  {
    id: 'healthcare-system',
    index: '03',
    title: 'Healthcare System',
    repoName: 'Healthcare_system',
    subtitle: 'Patient booking system connecting patients with doctors to automate appointment scheduling.',
    category: 'Full-Stack MERN App',
    year: '2026',
    primaryLanguage: 'JavaScript',
    shortDescription:
      'A patient-doctor appointment booking system built with React, Node.js, Express, and MongoDB to streamline scheduling workflows.',
    overview:
      'Specialized patient booking system designed to connect patients with doctors and automate appointment scheduling using React, Node.js, and MongoDB.',
    structure:
      'Separated into the Health_care React + Vite frontend and the healthcare-backend Express + Mongoose API server.',
    implementation:
      'Frontend built with React 19, Tailwind CSS v4, Framer Motion, React Router, Lucide icons, and React Toastify. Backend runs on Express, Mongoose, CORS, dotenv, cookie-parser, Morgan, and EJS.',
    highlights: [
      'Connects patients and doctors for appointment scheduling',
      'Separate React frontend and Express/MongoDB backend architecture',
      'Client-side routing and toast notifications for booking states',
      'Styled with Tailwind CSS and animated with Framer Motion',
    ],
    technologies: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'React Router', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose'],
    heroImage: healthcareHero,
    detailImage: healthcareDetail,
    detailCaption: 'Calm architectural study reflecting clarity and trust in patient scheduling.',
    links: {
      github: 'https://github.com/PavanPatil2273/Healthcare_system',
    },
  },
  {
    id: 'student-record-manager',
    index: '04',
    title: 'Student Record Manager',
    repoName: 'StudentRecordManager',
    subtitle: 'Django-based CRUD system for managing and searching student records through a responsive dashboard.',
    category: 'Python & Django App',
    year: '2026',
    primaryLanguage: 'Python',
    shortDescription:
      'Built with Python, Django, Bootstrap 5, HTML, CSS, and SQLite for adding, viewing, editing, deleting, and searching student records.',
    overview:
      'Lightweight, responsive full-stack Student Record Manager built with Django and SQLite, featuring manual HTML form handling, server-side validation, database constraints, and CSRF protection.',
    structure:
      'Follows standard Django project layout with config/, students/, templates/, static/, manage.py, and requirements.txt (Django 6.1.3).',
    implementation:
      'Implements CRUD workflows and multi-field search without relying on Django Admin, Django Forms, or ModelForms—using explicit HTML inputs, server-side validation, and clean profile-card detail views.',
    highlights: [
      'Dashboard displaying total students, matching results, and newest-first ordering',
      'Multi-field search across Full Name, Roll Number, Course, and Email',
      'Manual HTML forms with CSRF token protection and server-side validation',
      'Dedicated student add, detail profile, edit, and delete workflows',
    ],
    technologies: ['Python', 'Django', 'SQLite', 'HTML5', 'CSS3', 'Bootstrap 5', 'JavaScript'],
    isActualScreenshot: true,
    heroImage: studentHero,
    detailImage: studentDashboardShot,
    detailCaption: 'Actual screenshot from StudentRecordManager/screenshots/01-dashboard-desktop.png.',
    extraImages: [
      { src: studentDetailShot, caption: 'Actual screenshot — Student Detail Profile (05-student-detail-desktop.png)' },
      { src: studentAddShot, caption: 'Actual screenshot — Add Student Form (04-add-student-desktop.png)' },
    ],
    links: {
      github: 'https://github.com/PavanPatil2273/StudentRecordManager',
    },
  },
  {
    id: 'low-light-object-detection',
    index: '05',
    title: 'Low-Light Object Detection',
    repoName: 'Low-light-object-detection',
    subtitle: 'Object detection in low-light conditions using YOLOv5 and image enhancement techniques.',
    category: 'Computer Vision & Python',
    year: '2026',
    primaryLanguage: 'Python',
    shortDescription:
      'A Python computer vision project pairing image enhancement and preprocessing scripts with YOLOv5 to detect objects under low-light conditions.',
    overview:
      'Focuses on improving object detection performance in dark environments by combining custom enhancement and preprocessing pipelines with YOLOv5 and PyTorch.',
    structure:
      'Includes app.py and main.py entry points, requirements.txt, a models/ directory for YOLOv5 definitions, and modular src/ scripts for enhance.py, preprocess.py, train.py, and detect.py.',
    implementation:
      'Built on PyTorch, torchvision, OpenCV, NumPy, Matplotlib, Pandas, and Streamlit as declared in the repository requirements file.',
    highlights: [
      'Dedicated low-light image enhancement script (src/enhance.py)',
      'Modular preprocessing, training, and detection scripts under src/',
      'YOLOv5 model integration with PyTorch and OpenCV',
      'Streamlit app entry point (app.py) for running detection',
    ],
    technologies: ['Python', 'PyTorch', 'YOLOv5', 'OpenCV', 'NumPy', 'Pandas', 'Matplotlib', 'Streamlit'],
    heroImage: lowlightHero,
    detailImage: lowlightDetail,
    detailCaption: 'Chiaroscuro study illustrating structure and visibility emerging from low light.',
    links: {
      github: 'https://github.com/PavanPatil2273/Low-light-object-detection',
    },
  },
]
