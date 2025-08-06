// Neural Network CompliChat JavaScript

// Neural Map Configuration for different sections
const neuralMapConfig = {
    'home': {
        nodes: [
            { id: 'service-pathways', label: 'Service Pathways', x: 50, y: 20, type: 'primary', connections: ['ai-agents', 'output-models'] },
            { id: 'ai-agents', label: 'AI Agents', x: 20, y: 50, type: 'secondary', connections: ['output-models', 'communication-node'] },
            { id: 'output-models', label: 'Output Models', x: 70, y: 50, type: 'secondary', connections: ['communication-node'] },
            { id: 'communication-node', label: 'Communication Node', x: 50, y: 80, type: 'tertiary', connections: [] },
            { id: 'sota', label: 'SOTA', x: 80, y: 30, type: 'secondary', connections: ['service-pathways'] }
        ],
        currentPath: ['communication-node', 'output-models', 'ai-agents', 'service-pathways'],
        pathLength: 4
    },
    'about': {
        nodes: [
            { id: 'innovation-layer', label: 'Innovation Layer', x: 50, y: 20, type: 'primary', connections: ['research-node', 'partnership-node'] },
            { id: 'research-node', label: 'Research Node', x: 0, y: 50, type: 'secondary', connections: ['partnership-node', 'global-impact'] },
            { id: 'partnership-node', label: 'Partnership Node', x: 70, y: 50, type: 'secondary', connections: ['global-impact'] },
            { id: 'global-impact', label: 'Global Impact', x: 50, y: 80, type: 'tertiary', connections: [] },
            { id: 'neural-core', label: 'Neural Core', x: 20, y: 30, type: 'secondary', connections: ['innovation-layer'] }
        ],
        currentPath: ['global-impact', 'partnership-node', 'innovation-layer'],
        pathLength: 3
    },
    'projects': {
        nodes: [
            { id: 'mentormate', label: 'Mentormate', x: 20, y: 20, type: 'primary', connections: ['engineering-ai', 'southern-africa'] },
            { id: 'minnai', label: 'MinnAI', x: 80, y: 20, type: 'primary', connections: ['compliance-ai', 'healthcare'] },
            { id: 'legal-arena', label: 'Legal Arena', x: 50, y: 50, type: 'secondary', connections: ['mentormate', 'minnai', 'knollyapp'] },
            { id: 'knollyapp', label: 'KnollyApp', x: 0, y: 80, type: 'tertiary', connections: ['legal-arena'] },
            { id: 'chat-platform', label: 'Chat Platform', x: 120, y: 80, type: 'tertiary', connections: ['legal-arena'] },
            { id: 'healthcare-hub', label: 'Healthcare Hub', x: 50, y: 80, type: 'tertiary', connections: ['legal-arena'] }
        ],
        currentPath: ['healthcare-hub', 'legal-arena', 'mentormate'],
        pathLength: 3
    },
    'services': {
        nodes: [
            { id: 'consulting', label: 'AI Consulting', x: 10, y: 30, type: 'primary', connections: ['development', 'research'] },
            { id: 'development', label: 'Custom Development', x: 80, y: 30, type: 'primary', connections: ['research', 'deployment'] },
           
           
            { id: 'neural-hub', label: 'Neural Hub', x: 20, y: 70, type: 'secondary', connections: ['consulting'] }
        ],
        currentPath: ['deployment', 'research', 'consulting'],
        pathLength: 3
    },
    'contact': {
        nodes: [
            { id: 'email-node', label: 'Email', x: 30, y: 30, type: 'primary', connections: ['phone-node', 'location-node'] },
            { id: 'phone-node', label: 'Phone', x: 70, y: 30, type: 'primary', connections: ['location-node', 'form-node'] },
            { id: 'location-node', label: 'Location', x: 70, y: 60, type: 'secondary', connections: ['form-node'] },
            { id: 'form-node', label: 'Contact Form', x: 50, y: 80, type: 'tertiary', connections: [] },
            { id: 'neural-network', label: 'Neural Network', x: 0, y: 60, type: 'secondary', connections: ['email-node'] }
        ],
        currentPath: ['form-node', 'location-node', 'email-node'],
        pathLength: 3
    }
};

// Project data
const projectsData = {
    'mentormate': {
        title: 'Mentormate Neural Platform',
        subtitle: 'AI-Powered Engineering Expertise for Southern Africa',
        video: 'static/5.mp4',
        description: 'Mentormate is a revolutionary AI platform specifically designed for engineering professionals in the built environment sector. Unlike generic AI tools, Mentormate leverages specialized, domain-specific neural avatars powered by carefully curated Southern African data to deliver accurate, localized, and actionable technical advice. The platform bridges the knowledge gap in emerging markets by providing instant access to expert-level engineering guidance tailored to local conditions, regulations, and best practices.',
        features: [
            'Domain-specific neural AI avatars for engineering disciplines',
            'Curated Southern African data and standards',
            'Real-time technical consultation and problem-solving',
            'Integration with building codes and regulations',
            'Multi-language regional support',
            'Team collaboration workspace',
            'Neural knowledge management for projects'
        ],
        techStack: [
            'Engineering Neural AI',
            'Domain Avatars',
            'Southern Africa',
            'Technical Guidance',
            'Built Environment'
        ]
    },
    'minnai': {
        title: 'MinnAI: Neural 245D Compliance',
        subtitle: 'AI-Driven Minnesota DHS Compliance Platform',
        video: 'static/2.mp4',
        description: "MinnAI is an AI-driven platform built to automate compliance for Minnesota's 245D regulations using advanced neural networks. Providers can securely upload documents for instant gap analysis, receive regulatory guidance, and get real-time alerts on rule updates—making 245D compliance easier, faster, and more reliable for healthcare agencies through deep learning technologies.",
        features: [
            'Neural 245D compliance gap analysis',
            'AI chatbot for DHS rule guidance',
            'Real-time regulation alerts',
            'Secure document upload & automated neural review',
            'Compliance audit preparation tools',
            'Legal expert validation & endorsement',
            'Neural risk assessment & mitigation'
        ],
        techStack: [
            'Neural Compliance',
            '245D Deep Learning',
            'Minnesota DHS',
            'Healthcare AI',
            'Document Neural Analysis',
            'AI Chatbot'
        ]
    },
    'legal-ai-arena': {
        title: 'Legal Neural AI Arena',
        subtitle: 'Competitive Platform for Legal AI Model Evaluation',
        video: 'static/4.mp4',
        description: 'Legal AI Arena is a pioneering platform where legal AI models compete on real legal tasks using advanced neural evaluation systems—including contract review, research, and compliance. With transparent ELO-based rankings and user voting, it enables legal professionals to track, compare, and advance the performance of cutting-edge legal AI technologies.',
        features: [
            'Real-time neural AI model competitions',
            'ELO-based transparent rankings',
            'Neural contract review and analysis',
            'Legal research and citation tests',
            'Community voting and peer evaluation',
            'Comprehensive legal evaluation benchmark',
            'Live neural performance analytics and comparisons'
        ],
        techStack: [
            'Legal Neural AI',
            'Model Evaluation',
            'ELO Rating',
            'Legal Research',
            'Contract Analysis',
            'Community Voting'
        ]
    },
    'knollyapp': {
        title: 'KnollyApp Neural Learning',
        subtitle: 'Interactive AI-Powered Learning Platform',
        video: 'static/3.mp4',
        description: 'KnollyApp is an interactive learning platform powered by advanced neural AI. It features dynamic topic selection, step-by-step explanations, automated feedback, personalized quizzes, and progress tracking—enabling engaging and tailored education experiences for all learners through neural network technologies.',
        features: [
            'Neural AI-powered topic and curriculum generation',
            'Stepwise interactive learning modules',
            'Automated neural feedback and assessment',
            'Dynamic quiz generation using deep learning',
            'Personalized neural learning paths',
            'Advanced progress dashboards',
            'Multi-modal content (text, video, interactive)'
        ],
        techStack: [
            'Neural EdTech',
            'Adaptive Learning',
            'Knowledge Networks',
            'Interactive Education',
            'Progress Tracking'
        ]
    },
    'chat-llm': {
        title: 'Neural Chat Platform',
        subtitle: 'Next-Generation Conversational AI Interface',
        video: 'static/1.mp4',
        description: 'Our Neural Chat Platform delivers cutting-edge AI-powered conversations using custom neural language models, including GPT-4 and Perplexity AI. It provides real-time, context-aware, and highly interactive chat experiences, optimized for scalable, multi-modal engagements with advanced neural processing.',
        features: [
            'Custom neural LLM integration and fine-tuning',
            'Seamless GPT-4 and Perplexity AI support',
            'Real-time conversation optimization',
            'Advanced neural context management & memory',
            'Multi-modal communication',
            'Scalable for high-volume usage',
            'Personalized neural experiences'
        ],
        techStack: [
            'Neural AI Chat',
            'Custom Neural LLM',
            'Conversational AI',
            'Real-Time Processing',
            'Enterprise Scale'
        ]
    },
    'healthcare-hub': {
        title: 'HealthCare Neural Hub',
        subtitle: 'Unified Healthcare Agency Management Platform',
        video: 'static/6.mp4',
        description: "HealthCare Hub is a unified management platform for healthcare agencies, streamlining client management, staff scheduling, billing, and analytics using neural network technologies. With a modern interface and live neural dashboards, it delivers operational efficiency and actionable insights to drive better patient care.",
        features: [
            'Neural-powered client relationship management (CRM)',
            'AI-driven staff scheduling and resource allocation',
            'Intelligent billing and payment processing',
            'Real-time neural analytics & dashboards',
            'Patient care tracking & documentation',
            'Neural compliance monitoring',
            'Mobile-responsive design'
        ],
        techStack: [
            'Neural HealthTech',
            'Predictive Analytics',
            'Smart Scheduling',
            'Healthcare CRM',
            'Neural Insights'
        ]
    }
};

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize neural background
    initNeuralBackground();
    
    // Initialize navigation
    initNavigation();
    
    // Initialize neural network visualization
    initNeuralNetworkMap();
    
    // Initialize dynamic neural map
    initDynamicNeuralMap();
    
    // Initialize scroll animations
    initScrollAnimations();
    
    // Initialize video interactions
    initVideoInteractions();
    
    // Initialize floating elements
    initFloatingElements();
    
    // Initialize neural knowledge layers
    initKnowledgeLayers();
    
    // Initialize contact form
    initContactForm();
});

// Dynamic Neural Map System
function initDynamicNeuralMap() {
    // Create neural map container if it doesn't exist
    let neuralMapContainer = document.querySelector('.dynamic-neural-map');
    if (!neuralMapContainer) {
        neuralMapContainer = document.createElement('div');
        neuralMapContainer.className = 'dynamic-neural-map';
        neuralMapContainer.innerHTML = `
            <div class="neural-map-title">Neural Map</div>
            <div class="neural-map-diagram">
                <svg class="neural-map-svg" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
                    <!-- Nodes and connections will be dynamically added here -->
                </svg>
            </div>
            <div class="neural-map-info">
                <div class="current-location">Current: home</div>
                <div class="path-info">
                    <span class="path-indicator"></span>
                    <span class="path-text">Path: 4 nodes</span>
                </div>
            </div>
        `;
        
        // Add to the page (you can position it where you want)
        document.body.appendChild(neuralMapContainer);
    }
    
    // Initialize with home section
    updateNeuralMap('home');
    
    // Listen for scroll to update map
    window.addEventListener('scroll', function() {
        updateNeuralMapOnScroll();
    });
}

function updateNeuralMapOnScroll() {
    const sections = document.querySelectorAll('section[id]');
    let currentSection = 'home';
    
    sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 100 && rect.bottom >= 100) {
            currentSection = section.getAttribute('id');
        }
    });
    
    updateNeuralMap(currentSection);
}

function updateNeuralMap(sectionId) {
    const config = neuralMapConfig[sectionId];
    if (!config) return;
    
    const neuralMapContainer = document.querySelector('.dynamic-neural-map');
    if (!neuralMapContainer) return;
    
    const svg = neuralMapContainer.querySelector('.neural-map-svg');
    const currentLocation = neuralMapContainer.querySelector('.current-location');
    const pathText = neuralMapContainer.querySelector('.path-text');
    const pathIndicator = neuralMapContainer.querySelector('.path-indicator');
    
    // Clear existing content
    svg.innerHTML = '';
    
    // Create nodes
    config.nodes.forEach(node => {
        const nodeElement = createNeuralNode(node, config.currentPath.includes(node.id));
        svg.appendChild(nodeElement);
    });
    
    // Create connections
    config.nodes.forEach(node => {
        node.connections.forEach(connectionId => {
            const targetNode = config.nodes.find(n => n.id === connectionId);
            if (targetNode) {
                const connection = createNeuralConnection(node, targetNode, config.currentPath);
                svg.appendChild(connection);
            }
        });
    });
    
    // Update info
    currentLocation.textContent = `Current: ${sectionId}`;
    pathText.textContent = `Path: ${config.pathLength} nodes`;
    
    // Update path indicator
    pathIndicator.className = 'path-indicator';
    if (config.pathLength > 0) {
        pathIndicator.classList.add('active');
    }
}

function createNeuralNode(node, isInPath) {
    const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    
    // Set node properties based on type
    let radius, fill, stroke, strokeWidth;
    switch (node.type) {
        case 'primary':
            radius = 4;
            fill = '#9333ea';
            stroke = '#3b82f6';
            strokeWidth = 2;
            break;
        case 'secondary':
            radius = 3;
            fill = '#60a5fa';
            stroke = '#9333ea';
            strokeWidth = 1.5;
            break;
        case 'tertiary':
            radius = 2.5;
            fill = '#10b981';
            stroke = '#60a5fa';
            strokeWidth = 1;
            break;
        default:
            radius = 3;
            fill = '#60a5fa';
            stroke = '#9333ea';
            strokeWidth = 1.5;
    }
    
    // Highlight if in current path
    if (isInPath) {
        fill = '#fbbf24';
        stroke = '#f59e0b';
        strokeWidth += 0.5;
    }
    
    circle.setAttribute('cx', node.x);
    circle.setAttribute('cy', node.y);
    circle.setAttribute('r', radius);
    circle.setAttribute('fill', fill);
    circle.setAttribute('stroke', stroke);
    circle.setAttribute('stroke-width', strokeWidth);
    circle.setAttribute('class', 'neural-map-node');
    
    // Add text label
    text.setAttribute('x', node.x);
    text.setAttribute('y', node.y + 8);
    text.setAttribute('text-anchor', 'middle');
    text.setAttribute('font-size', '2');
    text.setAttribute('fill', '#e0e6ed');
    text.setAttribute('class', 'neural-map-label');
    text.textContent = node.label;
    
    const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    group.appendChild(circle);
    group.appendChild(text);
    
    return group;
}

function createNeuralConnection(node1, node2, currentPath) {
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    
    line.setAttribute('x1', node1.x);
    line.setAttribute('y1', node1.y);
    line.setAttribute('x2', node2.x);
    line.setAttribute('y2', node2.y);
    
    // Check if this connection is part of the current path
    const isInPath = isConnectionInPath(node1.id, node2.id, currentPath);
    
    if (isInPath) {
        line.setAttribute('stroke', '#fbbf24');
        line.setAttribute('stroke-width', '0.5');
        line.setAttribute('stroke-dasharray', '1,1');
        line.setAttribute('class', 'neural-map-connection path-connection');
    } else {
        line.setAttribute('stroke', '#60a5fa');
        line.setAttribute('stroke-width', '0.3');
        line.setAttribute('class', 'neural-map-connection');
    }
    
    return line;
}

function isConnectionInPath(node1Id, node2Id, currentPath) {
    for (let i = 0; i < currentPath.length - 1; i++) {
        if ((currentPath[i] === node1Id && currentPath[i + 1] === node2Id) ||
            (currentPath[i] === node2Id && currentPath[i + 1] === node1Id)) {
            return true;
        }
    }
    return false;
}

// Neural Background System
function initNeuralBackground() {
    createFloatingParticles();
    createNeuralNodes();
    createNeuralConnections();
}

function createFloatingParticles() {
    const particlesContainer = document.querySelector('.floating-particles');
    
    // Create additional floating particles
    for (let i = 0; i < 10; i++) {
        const particle = document.createElement('div');
        particle.className = 'floating-glow';
        particle.style.left = Math.random() * 100 + 'vw';
        particle.style.animationDuration = (Math.random() * 5 + 8) + 's';
        particle.style.animationDelay = Math.random() * 2 + 's';
        
        // Randomize colors
        const colors = [
            'rgba(147, 51, 234, 0.8)',
            'rgba(59, 130, 246, 0.6)',
            'rgba(16, 185, 129, 0.7)',
            'rgba(168, 85, 247, 0.5)'
        ];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        particle.style.background = `radial-gradient(circle, ${randomColor}, transparent)`;
        
        document.body.appendChild(particle);
        
        // Remove after animation
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 10000);
    }
}

function createNeuralNodes() {
    const nodesContainer = document.querySelector('.neural-nodes');
    
    for (let i = 0; i < 15; i++) {
        const node = document.createElement('div');
        node.style.cssText = `
            position: absolute;
            width: 8px;
            height: 8px;
            background: linear-gradient(135deg, #9333ea, #3b82f6);
            border-radius: 50%;
            top: ${Math.random() * 100}%;
            left: ${Math.random() * 100}%;
            animation: neuralNodeFloat ${5 + Math.random() * 5}s ease-in-out infinite;
            animation-delay: ${Math.random() * 2}s;
            box-shadow: 0 0 15px rgba(147, 51, 234, 0.5);
        `;
        nodesContainer.appendChild(node);
    }
}

function createNeuralConnections() {
    // Create animated neural connection lines
    const connectionsContainer = document.querySelector('.neural-connections');
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.style.cssText = 'position: absolute; top: 0; left: 0; width: 100%; height: 100%; pointer-events: none;';
    
    // Create random connection lines
    for (let i = 0; i < 5; i++) {
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', Math.random() * 100 + '%');
        line.setAttribute('y1', Math.random() * 100 + '%');
        line.setAttribute('x2', Math.random() * 100 + '%');
        line.setAttribute('y2', Math.random() * 100 + '%');
        line.setAttribute('stroke', 'rgba(147, 51, 234, 0.2)');
        line.setAttribute('stroke-width', '1');
        line.style.animation = `neuralConnectionPulse ${3 + Math.random() * 2}s ease-in-out infinite`;
        line.style.animationDelay = Math.random() * 2 + 's';
        svg.appendChild(line);
    }
    
    connectionsContainer.appendChild(svg);
}

// Navigation System
function initNavigation() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');

    // Mobile menu toggle
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Update active nav link
        updateActiveNavLink();
    });

    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 70;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Update neural map immediately
                const sectionId = targetId.substring(1);
                updateNeuralMap(sectionId);
            }
        });
    });
}

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// Neural Network Map Visualization
function initNeuralNetworkMap() {
    const networkMap = document.querySelector('.neural-network-map');
    if (!networkMap) return;
    
    const nodes = networkMap.querySelectorAll('.neural-node');
    const svg = networkMap.querySelector('.connection-lines');
    
    // Create connections between layers
    createNetworkConnections(svg, nodes);
    
    // Add interactive node effects
    nodes.forEach((node, index) => {
        node.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.3)';
            this.style.boxShadow = '0 0 30px rgba(59, 130, 246, 0.8)';
            
            // Pulse connected lines
            animateConnectedLines(index);
        });
        
        node.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.boxShadow = '0 0 15px rgba(147, 51, 234, 0.5)';
        });
    });
}

function createNetworkConnections(svg, nodes) {
    const inputNodes = Array.from(nodes).filter(n => n.dataset.layer === 'input');
    const hiddenNodes = Array.from(nodes).filter(n => n.dataset.layer === 'hidden');
    const outputNodes = Array.from(nodes).filter(n => n.dataset.layer === 'output');
    
    // Connect input to first hidden layer
    inputNodes.forEach(inputNode => {
        hiddenNodes.slice(0, 6).forEach(hiddenNode => {
            createConnectionLine(svg, inputNode, hiddenNode);
        });
    });
    
    // Connect hidden layers
    hiddenNodes.slice(0, 6).forEach(hiddenNode1 => {
        hiddenNodes.slice(6).forEach(hiddenNode2 => {
            createConnectionLine(svg, hiddenNode1, hiddenNode2);
        });
    });
    
    // Connect hidden to output
    hiddenNodes.slice(6).forEach(hiddenNode => {
        outputNodes.forEach(outputNode => {
            createConnectionLine(svg, hiddenNode, outputNode);
        });
    });
}

function createConnectionLine(svg, node1, node2) {
    const rect1 = node1.getBoundingClientRect();
    const rect2 = node2.getBoundingClientRect();
    const svgRect = svg.getBoundingClientRect();
    
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', (rect1.left + rect1.width / 2 - svgRect.left) + 'px');
    line.setAttribute('y1', (rect1.top + rect1.height / 2 - svgRect.top) + 'px');
    line.setAttribute('x2', (rect2.left + rect2.width / 2 - svgRect.left) + 'px');
    line.setAttribute('y2', (rect2.top + rect2.height / 2 - svgRect.top) + 'px');
    line.setAttribute('stroke', 'rgba(96, 165, 250, 0.3)');
    line.setAttribute('stroke-width', '1');
    line.style.transition = 'all 0.3s ease';
    
    svg.appendChild(line);
}

function animateConnectedLines(nodeIndex) {
    const lines = document.querySelectorAll('.connection-lines line');
    lines.forEach((line, index) => {
        if (index % 3 === nodeIndex % 3) {
            line.setAttribute('stroke', 'rgba(147, 51, 234, 0.8)');
            line.setAttribute('stroke-width', '2');
            setTimeout(() => {
                line.setAttribute('stroke', 'rgba(96, 165, 250, 0.3)');
                line.setAttribute('stroke-width', '1');
            }, 1000);
        }
    });
}

// Neural Knowledge Layers
function initKnowledgeLayers() {
    const knowledgeNodes = document.querySelectorAll('.knowledge-node');
    
    knowledgeNodes.forEach((node, index) => {
        node.addEventListener('click', function() {
            // Remove active class from all nodes in the same layer
            const layer = this.closest('.knowledge-layer');
            const layerNodes = layer.querySelectorAll('.knowledge-node');
            layerNodes.forEach(n => n.classList.remove('active'));
            
            // Add active class to clicked node
            this.classList.add('active');
            
            // Animate the associated card
            const card = layer.querySelector('.neural-card-3d');
            card.style.transform = 'scale(1.02)';
            setTimeout(() => {
                card.style.transform = 'scale(1)';
            }, 200);
        });
    });
}

// Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.neural-card-3d, .neural-project-card, .neural-service-card, .neural-contact-card');
    animateElements.forEach(el => {
        observer.observe(el);
    });
}

// Video Interactions
function initVideoInteractions() {
    const projectCards = document.querySelectorAll('.neural-project-card');
    let currentPopupVideo = null;
    
    // Create popup overlay
    const popupOverlay = document.createElement('div');
    popupOverlay.className = 'video-popup-overlay';
    popupOverlay.innerHTML = `
        <div class="video-popup-container">
            <div class="video-popup-screen">
                <video class="video-popup-video" muted loop></video>
            </div>
            <button class="video-popup-close">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    document.body.appendChild(popupOverlay);
    
    const popupVideo = popupOverlay.querySelector('.video-popup-video');
    const closeButton = popupOverlay.querySelector('.video-popup-close');
    
    // Close popup function
    function closeVideoPopup() {
        popupOverlay.style.display = 'none';
        if (currentPopupVideo) {
            currentPopupVideo.pause();
            currentPopupVideo.currentTime = 0;
        }
        currentPopupVideo = null;
    }
    
    // Event listeners for popup
    closeButton.addEventListener('click', closeVideoPopup);
    popupOverlay.addEventListener('click', function(e) {
        if (e.target === popupOverlay) {
            closeVideoPopup();
        }
    });
    
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && popupOverlay.style.display === 'flex') {
            closeVideoPopup();
        }
    });
    
    // Project card video interactions
    projectCards.forEach(card => {
        const video = card.querySelector('.project-demo-video');
        let hoverTimeout;
        
        if (video) {
            video.playbackRate = 6.0;
            
            card.addEventListener('mouseenter', function() {
                video.currentTime = 0;
                video.play().catch(e => console.log('Video autoplay blocked:', e));
                
                hoverTimeout = setTimeout(() => {
                    const videoSrc = video.querySelector('source').src;
                    popupVideo.innerHTML = `<source src="${videoSrc}" type="video/mp4">`;
                    popupVideo.load();
                    popupVideo.playbackRate = 6.0;
                    
                    popupOverlay.style.display = 'flex';
                    currentPopupVideo = popupVideo;
                    
                    setTimeout(() => {
                        popupVideo.currentTime = 0;
                        popupVideo.play().catch(e => console.log('Popup video autoplay blocked:', e));
                    }, 100);
                }, 4000);
            });
            
            card.addEventListener('mouseleave', function() {
                if (hoverTimeout) {
                    clearTimeout(hoverTimeout);
                }
                video.pause();
                video.currentTime = 0;
            });
            
            video.load();
        }
    });
    
    popupOverlay.addEventListener('mouseleave', function() {
        closeVideoPopup();
    });
}

// Floating Elements
function initFloatingElements() {
    // Create floating glow particles periodically
    setInterval(createFloatingGlow, 2000);
    
    // Initial burst of particles
    for (let i = 0; i < 5; i++) {
        setTimeout(createFloatingGlow, i * 400);
    }
    
    // Animate floating cards
    const floatingCards = document.querySelectorAll('.floating-card.neural-card');
    floatingCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 2}s`;
    });
}

function createFloatingGlow() {
    const glow = document.createElement('div');
    glow.className = 'floating-glow';
    glow.style.left = Math.random() * 100 + 'vw';
    glow.style.animationDuration = (Math.random() * 5 + 8) + 's';
    glow.style.animationDelay = Math.random() * 2 + 's';
    
    const colors = [
        'rgba(147, 51, 234, 0.8)',
        'rgba(59, 130, 246, 0.6)',
        'rgba(16, 185, 129, 0.7)',
        'rgba(168, 85, 247, 0.5)'
    ];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    glow.style.background = `radial-gradient(circle, ${randomColor}, transparent)`;
    
    document.body.appendChild(glow);
    
    setTimeout(() => {
        if (glow.parentNode) {
            glow.parentNode.removeChild(glow);
        }
    }, 10000);
}

// Project Details Modal
function openProjectDetails(projectId) {
    const project = projectsData[projectId];
    if (!project) return;

    // Update modal content
    document.getElementById('projectTitle').textContent = project.title;
    document.getElementById('projectSubtitle').textContent = project.subtitle;
    document.getElementById('projectDescription').textContent = project.description;
    
    // Update video source
    const video = document.getElementById('projectVideo');
    video.src = project.video;
    
    // Update features list
    const featuresList = document.getElementById('projectFeatures');
    featuresList.innerHTML = '';
    project.features.forEach(feature => {
        const li = document.createElement('li');
        li.innerHTML = `<i class="fas fa-check-circle"></i> ${feature}`;
        featuresList.appendChild(li);
    });
    
    // Update tech stack
    const techStackContainer = document.getElementById('projectTechStack');
    techStackContainer.innerHTML = '';
    project.techStack.forEach(tech => {
        const span = document.createElement('span');
        span.className = 'tech-tag';
        span.textContent = tech;
        techStackContainer.appendChild(span);
    });
    
    // Show modal
    document.getElementById('projectDetailsOverlay').style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeProjectDetails() {
    document.getElementById('projectDetailsOverlay').style.display = 'none';
    document.body.style.overflow = 'auto';
    
    // Pause video
    const video = document.getElementById('projectVideo');
    video.pause();
}

// Contact Form
function initContactForm() {
    const contactForm = document.querySelector('.neural-contact-form');
    if (contactForm) {
        // Form is handled by Formspree, no additional JS needed
        // Just add visual feedback
        const submitBtn = contactForm.querySelector('.neural-submit-btn');
        contactForm.addEventListener('submit', function() {
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Transmitting...';
            submitBtn.disabled = true;
        });
    }
}

// Enhanced scroll-based animations
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const particles = document.querySelector('.neural-background');
    if (particles) {
        particles.style.transform = `translateY(${scrolled * 0.1}px)`;
    }
});

// Service card enhanced interactions
document.addEventListener('DOMContentLoaded', function() {
    const serviceCards = document.querySelectorAll('.neural-service-card');
    serviceCards.forEach((card, index) => {
        card.addEventListener('mouseenter', function() {
            const glow = document.createElement('div');
            glow.style.cssText = `
                position: absolute;
                top: -5px;
                left: -5px;
                right: -5px;
                bottom: -5px;
                background: linear-gradient(45deg, rgba(147, 51, 234, 0.3), rgba(59, 130, 246, 0.3));
                border-radius: 20px;
                opacity: 0;
                animation: glowPulse 0.6s ease-out;
                pointer-events: none;
                z-index: -1;
            `;
            this.appendChild(glow);
            
            setTimeout(() => {
                if (glow.parentNode) {
                    glow.parentNode.removeChild(glow);
                }
            }, 600);
        });
    });
});

// Add custom CSS animations for enhanced effects
const style = document.createElement('style');
style.textContent = `
    @keyframes neuralNodeFloat {
        0%, 100% {
            transform: translateY(0) translateX(0);
        }
        33% {
            transform: translateY(-10px) translateX(5px);
        }
        66% {
            transform: translateY(5px) translateX(-5px);
        }
    }
    
    @keyframes neuralConnectionPulse {
        0%, 100% {
            opacity: 0.2;
            stroke-width: 1;
        }
        50% {
            opacity: 0.8;
            stroke-width: 2;
        }
    }
    
    @keyframes glowPulse {
        0% {
            opacity: 0;
            transform: scale(0.8);
        }
        50% {
            opacity: 1;
            transform: scale(1.02);
        }
        100% {
            opacity: 0;
            transform: scale(1.1);
        }
    }
`;
document.head.appendChild(style);

// Initialize everything when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeNeuralSite);
} else {
    initializeNeuralSite();
}

function initializeNeuralSite() {
    console.log('CompliChat Neural Network Site Initialized');
    
    // Additional initialization if needed
    setTimeout(() => {
        // Start continuous particle generation
        createFloatingParticles();
    }, 1000);
}