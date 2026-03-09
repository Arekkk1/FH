export interface ModelInfo {
    name: string;
    badge: string;
    icon: string;
}

export interface TipVariation {
    prompt: string;
    title: string;
    info: string;
    energy: string;
    energyPoints: number[];
    bgColor: string;
    textColor: string;
    headerCol: string;
    videoSrc?: string;
    imageSrc?: string;
    codeSnippet?: string;
    mediaType: 'video' | 'image' | 'code';
}

export interface BenefitInfo {
    title: string;
    desc: string;
}

export interface ExploreModel {
    name: string;
    category: 'image' | 'video' | 'text' | 'audio';
    provider: 'Google' | 'OpenAI' | 'Anthropic' | 'Bytedance' | 'xAI';
}

export interface ModelSpec {
    releaseDate: string;
    provider: string;
    type: string;
    status: 'Active' | 'Preview' | 'Deprecated';
    speed: number; // 1-5 (lightning bolts)
    contextWindow?: string;
    featureTiles: { title: string; desc: string }[]; // 2 tiles for Section 5
}

export interface AIConfig {
    id: string;
    title: string;
    metaDescription: string;
    description: string; // Long description for Section 5 (~40 words)
    logo: { src: string; alt: string };
    hero: {
        title: string;
        subtitle: string;
        footerLines: string[];
    };
    bubble: {
        logoSrc: string;
        title: string;
        desc: string;
    };
    models: ModelInfo[];
    tips: TipVariation[];
    benefits: BenefitInfo[];
    spec: ModelSpec;
    explore: ExploreModel[];
}

export const PAGES_DATA: Record<string, AIConfig> = {
    'gpt-image-1.5': {
        id: 'gpt-image-1.5',
        title: 'GPT-Image 1.5 - Next-Gen Visual Editing',
        metaDescription: 'GPT-Image 1.5 combines generative power with pixel-perfect control for professional designers.',
        description: 'GPT-Image 1.5 is OpenAI\'s specialized model for professional visual workflows. Unlike standard generators, it offers layer-aware editing, native vector support, and consistent style transfer across entire brand identities. It understands the nuances of professional design terminology, allowing creators to manipulate lighting, composition, and typography with surgical precision using simple natural language.',
        logo: { src: '/openai.svg', alt: 'OpenAI Logo' },
        hero: {
            title: 'GPT-Image 1.5 \n\nDesign Reinvented',
            subtitle: 'Professional Pixel Control & Layer-Aware Editing',
            footerLines: [
                'Native support for professional design file formats.',
                'Surgical precision in lighting and texture manipulation.'
            ]
        },
        bubble: {
            logoSrc: '/openai.svg',
            title: 'Visual Logic',
            desc: 'GPT-Image 1.5 doesn\'t just create images; it understands the structure of design, from layers to vectors, giving you studio-level control.'
        },
        models: [
            { name: 'GPT-Image 1.5', badge: 'Design', icon: '/openai.svg' },
            { name: 'DALL-E 4', badge: 'Creative', icon: '/openai.svg' },
            { name: 'GPT-5.4', badge: 'Brain', icon: '/openai.svg' }
        ],
        tips: [
            {
                prompt: "Change the lighting in this product shot to a sunset vibe, keep the bottle reflections physically accurate, and add a minimalist logo to the label.",
                title: "Surgical Editing",
                info: "GPT-Image 1.5 performs complex image manipulations while maintaining perfect physical and structural consistency.",
                energy: "Professional",
                energyPoints: [40, 50, 60, 70, 80, 90, 80, 70, 60, 50],
                bgColor: "#fcfcfc",
                textColor: "#000",
                headerCol: "rgba(0,0,0,0.05)",
                mediaType: 'image',
                imageSrc: "/typescript.svg"
            },
            {
                prompt: "Convert this hand-drawn sketch into a clean, scalable SVG logo with precise geometric curves and brand-specific hex colors.",
                title: "Vector Mastery",
                info: "Seamlessly bridge the gap between raster and vector. GPT-Image 1.5 understands SVG syntax and geometric precision.",
                energy: "Vector Pro",
                energyPoints: [20, 30, 40, 50, 60, 70, 80, 90, 100, 90],
                bgColor: "#fff",
                textColor: "#000",
                headerCol: "rgba(0,0,0,0.02)",
                imageSrc: "/vite.svg",
                mediaType: 'image'
            },
            {
                prompt: "Apply a consistent 'cyber-noir' brand style to these 50 product photos, maintaining uniform contrast and color grading across all.",
                title: "Bulk Style Transfer",
                info: "Achieve perfect brand consistency. GPT-Image 1.5 can apply complex style rules to large batches of images with high fidelity.",
                energy: "Branding",
                energyPoints: [60, 65, 70, 75, 80, 85, 90, 85, 80, 75],
                bgColor: "#0a0a0a",
                textColor: "#fff",
                headerCol: "rgba(255,255,255,0.1)",
                videoSrc: "/cyberpunk-car.mp4",
                mediaType: 'video'
            },
            {
                prompt: "Code an automated design agent that uses GPT-Image 1.5 to generate localized marketing banners for 10 different regions.",
                title: "Design Automation",
                info: "Integrate GPT-Image 1.5 into your dev pipeline to automate repetitive design tasks via a powerful multimodal API.",
                energy: "Automation",
                energyPoints: [90, 95, 100, 98, 95, 92, 95, 98, 100, 95],
                bgColor: "#000",
                textColor: "#fff",
                headerCol: "rgba(255,255,255,0.1)",
                codeSnippet: "const Designer = new Agent();\nDesigner.localizeBanner({\n  model: 'gpt-image-1.5',\n  locales: ['JP', 'US', 'FR']\n});",
                mediaType: 'code'
            }
        ],
        benefits: [
            { title: 'Layer-Aware', desc: 'Edits specific parts of an image without affecting the rest of the composition.' },
            { title: 'Vector Native', desc: 'Generates and manipulates scalable vector graphics for professional branding.' },
            { title: 'Style Transfer', desc: 'Applies consistent brand styles across hundreds of images in seconds.' },
            { title: 'Lighting Master', desc: 'Physically accurate manipulation of shadows, highlights, and reflections.' },
            { title: 'Design Fluent', desc: 'Understands industry terms like "kerning", "rule of thirds", and "subsurface scattering".' }
        ],
        spec: {
            releaseDate: 'February 2026',
            provider: 'OpenAI',
            type: 'Visual Editing / Generative',
            status: 'Active',
            speed: 5,
            featureTiles: [
                { title: 'Studio Ready', desc: 'Built to integrate into professional creative software suites.' },
                { title: 'Precision First', desc: 'Every pixel is under your command with natural language.' }
            ]
        },
        explore: [
            { name: 'GPT-Image 1.5', category: 'image', provider: 'OpenAI' },
            { name: 'DALL-E 4', category: 'image', provider: 'OpenAI' },
            { name: 'Gemini 3.1 Pro', category: 'text', provider: 'Google' },
            { name: 'GPT-5.4', category: 'text', provider: 'OpenAI' },
            { name: 'Claude 4 Opus', category: 'text', provider: 'Anthropic' },
            { name: 'Sora 2 Pro', category: 'video', provider: 'OpenAI' }
        ]
    },
    'google-models-ai': {
        id: 'google-models-ai',
        title: 'Google AI Models - The Frontier of Intelligence',
        metaDescription: 'Explore the next generation of AI models from Google DeepMind, including Gemini, Nano Banana, and Veo.',
        description: 'Google\'s frontier models represent the pinnacle of agentic intelligence, seamlessly combining reasoning, creativity, and speed. From the massive 2M token context of Gemini 3.1 Pro to the rapid-fire responses of Flash, these models are designed to handle multi-step workflows, complex software engineering, and cinematic visual synthesis with unprecedented photorealism and safety.',
        logo: { src: '/gemini.svg', alt: 'Gemini Logo' },
        hero: {
            title: 'The Era of \n\Agentic Intelligence',
            subtitle: 'Redefining reasoning, creativity, and speed',
            footerLines: [
                'Powered by the latest Gemini 3.1 architecture.',
                'State-of-the-art multimodal understanding.'
            ]
        },
        bubble: {
            logoSrc: '/gemini.svg',
            title: 'Google DeepMind',
            desc: 'We are reaching a new frontier where AI models don\'t just predict text, but reason through complex problems and execute multi-step agentic workflows.'
        },
        models: [
            { name: 'Gemini 3.1 Pro', badge: 'Intelligence', icon: '/gemini.svg' },
            { name: 'Gemini 3 Flash', badge: 'Fast', icon: '/gemini.svg' },
            { name: 'Nano Banana 2', badge: 'Creative', icon: '/gemini.svg' },
            { name: 'Veo 3.1', badge: 'Video', icon: '/gemini.svg' }
        ],
        tips: [
            {
                prompt: "Show me a full Landing Page structure for a sustainable energy company.",
                title: "Complete LP Generation",
                info: "Gemini 3.1 can generate fully structured HTML/CSS components. See how it handles complex layout logic and professional copy in one go.",
                energy: "Complex",
                energyPoints: [10, 80, 20, 90, 30, 85, 40, 95, 20, 90],
                bgColor: "#f0f4f8",
                textColor: "#0a0101",
                headerCol: "rgba(0,0,0,0.05)",
                mediaType: 'code'
            }
        ],
        benefits: [
            { title: 'Global Scaling', desc: 'Models optimized for everything from mobile devices to massive data centers.' },
            { title: 'Unified Multimodality', desc: 'Understanding text, vision, and audio as a single native language.' },
            { title: 'Safety Built-in', desc: 'Pioneering techniques like SynthID and Constitutional AI for responsible deployment.' },
            { title: 'Developer Ecosystem', desc: 'Deeply integrated with Vertex AI, Firebase, and Android for seamless workflows.' },
            { title: 'Frontier Research', desc: 'Driven by Google DeepMind\'s breakthrough discoveries in reasoning and planning.' }
        ],
        spec: {
            releaseDate: 'Various (2025-2026)',
            provider: 'Google DeepMind',
            type: 'Multimodal / Agentic',
            status: 'Active',
            speed: 5,
            featureTiles: [
                { title: 'Agentic Core', desc: 'Capable of executing multi-step workflows with precision.' },
                { title: 'Unified Graph', desc: 'Cross-model synergy between Gemini, Veo, and Imagen.' }
            ]
        },
        explore: [
            { name: 'Gemini 3.1 Pro', category: 'text', provider: 'Google' },
            { name: 'GPT-5.4', category: 'text', provider: 'OpenAI' },
            { name: 'Claude 4 Opus', category: 'text', provider: 'Anthropic' },
            { name: 'Grok 3', category: 'text', provider: 'xAI' },
            { name: 'Sora 2 Pro', category: 'video', provider: 'OpenAI' },
            { name: 'Veo 3.1', category: 'video', provider: 'Google' }
        ]
    },
    'gpt-5-4': {
        id: 'gpt-5-4',
        title: 'GPT-5.4 - The Apex of Agentic Reasoning',
        metaDescription: 'Experience GPT-5.4, OpenAI\'s most advanced model featuring native computer use and 2M context window.',
        description: 'GPT-5.4 represents the pinnacle of OpenAI\'s mission to build safe and beneficial AGI. With native "Computer Use" capabilities, it can navigate interfaces, execute complex software workflows, and solve PhD-level reasoning tasks. Its 2M token context window allows for unprecedented project-wide analysis, making it the ultimate partner for deep research, autonomous coding, and global-scale strategic planning.',
        logo: { src: '/openai.svg', alt: 'OpenAI Logo' },
        hero: {
            title: 'GPT-5.4 \n\Beyond Intelligence',
            subtitle: 'Native Computer Use & Human-Level Reasoning',
            footerLines: [
                'State-of-the-art 2 million token context window.',
                'Integrated Chain-of-Thought for verifiable logic.'
            ]
        },
        bubble: {
            logoSrc: '/openai.svg',
            title: 'OpenAI Frontier',
            desc: 'GPT-5.4 is not just a chatbot; it\'s an agent that can see, hear, and act across any digital interface with precision.'
        },
        models: [
            { name: 'GPT-5.4', badge: 'Flagship', icon: '/openai.svg' },
            { name: 'GPT-5.3 Thinking', badge: 'Reasoning', icon: '/openai.svg' },
            { name: 'GPT-5.3 Instant', badge: 'Fast', icon: '/openai.svg' },
            { name: 'Sora 2 Pro', badge: 'Video', icon: '/openai.svg' }
        ],
        tips: [
            {
                prompt: "Navigate to my AWS console, find the inactive S3 buckets, and generate a cost-optimization report.",
                title: "Autonomous Action",
                info: "GPT-5.4 utilizes native Computer Use to interact with software exactly like a human would, performing multi-step tasks autonomously.",
                energy: "Agentic",
                energyPoints: [80, 85, 90, 95, 100, 95, 90, 85, 80, 75],
                bgColor: "#f7f7f8",
                textColor: "#000",
                headerCol: "rgba(0,0,0,0.05)",
                mediaType: 'code',
                codeSnippet: "await Agent.execute({\n  task: 'aws-cleanup',\n  auth: 'stored-credentials',\n  strategy: 'cost-optimization'\n});"
            },
            {
                prompt: "Research the the impact of decentralized finance on emerging markets, provide citations for all claims.",
                title: "Deep Reasoning",
                info: "With integrated Chain-of-Thought, GPT-5.4 reasons through complex economic theories, providing verifiable logic and precise citations.",
                energy: "High IQ",
                energyPoints: [20, 30, 25, 35, 30, 40, 35, 45, 40, 50],
                bgColor: "#fff",
                textColor: "#000",
                headerCol: "rgba(0,0,0,0.02)",
                videoSrc: "/serene.mp4",
                mediaType: 'video'
            },
            {
                prompt: "Translate this entire 500-page legal document while maintaining perfect formatting and legal terminology.",
                title: "Massive Context",
                info: "The 2M token context window allows GPT-5.4 to handle massive documents or entire codebases in a single pass without losing coherence.",
                energy: "Context King",
                energyPoints: [50, 60, 55, 65, 60, 70, 65, 75, 70, 80],
                bgColor: "#f0f0f0",
                textColor: "#000",
                headerCol: "rgba(0,0,0,0.05)",
                videoSrc: "/see-old-sailor.mp4",
                mediaType: 'video'
            },
            {
                prompt: "Create a 3D visualization of a neural network using Three.js and real-time data streaming logic.",
                title: "Vibe Coding Apex",
                info: "GPT-5.4 represents the ultimate leap in vibe coding, generating production-ready code for complex interactive systems in seconds.",
                energy: "Dev Power",
                energyPoints: [90, 95, 100, 98, 95, 92, 95, 98, 100, 95],
                bgColor: "#000",
                textColor: "#fff",
                headerCol: "rgba(255,255,255,0.1)",
                codeSnippet: "const NN = new Visualizer({\n  architecture: 'GPT-5',\n  realtime: true\n});\nNN.render('#canvas');",
                mediaType: 'code'
            }
        ],
        benefits: [
            { title: 'Computer Use', desc: 'Directly controls computer interfaces to perform tasks across any application.' },
            { title: '2M Context', desc: 'Processes and remembers up to 2 million tokens of information in a single session.' },
            { title: 'Chain-of-Thought', desc: 'Visible reasoning steps ensure higher accuracy and easier debugging of complex logic.' },
            { title: 'Zero Hallucination', desc: 'Advanced internal verification loops virtually eliminate factual errors.' },
            { title: 'Multimodal Native', desc: 'Built from the ground up to understand text, vision, audio, and wideo simultaneously.' }
        ],
        spec: {
            releaseDate: 'March 2026',
            provider: 'OpenAI',
            type: 'Agentic / Multimodal',
            status: 'Active',
            speed: 5,
            contextWindow: '2M Tokens',
            featureTiles: [
                { title: 'AGI Ready', desc: 'Our closest step yet to artificial general intelligence.' },
                { title: 'Global Scale', desc: 'Deployed across the world\'s most secure enterprise clouds.' }
            ]
        },
        explore: [
            { name: 'GPT-5.4', category: 'text', provider: 'OpenAI' },
            { name: 'Sora 2 Pro', category: 'video', provider: 'OpenAI' },
            { name: 'DALL-E 4', category: 'image', provider: 'OpenAI' },
            { name: 'Gemini 3.1 Pro', category: 'text', provider: 'Google' },
            { name: 'Claude 4 Opus', category: 'text', provider: 'Anthropic' }
        ]
    },
    'sora-2-pro': {
        id: 'sora-2-pro',
        title: 'Sora 2 Pro - Cinematic World Synthesis',
        metaDescription: 'Sora 2 Pro redefines AI video with 4K resolution, native audio sync, and consistent physics simulation.',
        description: 'Sora 2 Pro is the definitive tool for the next generation of filmmakers. It synthesizes photorealistic 4K video clips up to 60 seconds with perfect character consistency and native, synchronized audio. From realistic fluid dynamics to complex human emotions, Sora 2 Pro understands the physics of our world, allowing creators to bridge the gap between imagination and professional cinematography.',
        logo: { src: '/openai.svg', alt: 'OpenAI Logo' },
        hero: {
            title: 'Sora 2 Pro \n\nWorld Synthesis',
            subtitle: 'Professional 4K Video with Native Audio',
            footerLines: [
                'Cinema-grade 4K rendering at 60fps.',
                'Native synchronized dialogue and ambient SFX.'
            ]
        },
        bubble: {
            logoSrc: '/openai.svg',
            title: 'Visual Logic',
            desc: 'Sora 2 doesn\'t just predict pixels; it simulates world physics, lighting, and sound in a unified cinematic stream.'
        },
        models: [
            { name: 'Sora 2 Pro', badge: '4K Cinema', icon: '/openai.svg' },
            { name: 'Sora 2 Turbo', badge: 'Fast', icon: '/openai.svg' },
            { name: 'DALL-E 4', badge: 'Visuals', icon: '/openai.svg' }
        ],
        tips: [
            {
                prompt: "A macro shot of a cybernetic eye reflecting a neon city. The pupil dilates as a flying car passes by. Synchronized low-hum engine sound.",
                title: "AV Coherence",
                info: "Sora 2 Pro generates video and audio simultaneously, ensuring that every sound is perfectly timed with visual events.",
                energy: "Cinematic",
                energyPoints: [20, 40, 60, 80, 100, 80, 60, 40, 20, 10],
                bgColor: "#0a0a0a",
                textColor: "#fff",
                headerCol: "rgba(255,255,255,0.1)",
                videoSrc: "/cyberpunk-car.mp4",
                mediaType: 'video'
            },
            {
                prompt: "A first-person view of a fast drone flight through a dense jungle canopy, avoiding branches with realistic physics.",
                title: "Physics Mastery",
                info: "Experience unrivaled physical accuracy. Sora 2 Pro understands fluid dynamics, collision detection, and realistic lighting in real-time.",
                energy: "Dynamic",
                energyPoints: [80, 85, 90, 95, 98, 95, 90, 85, 80, 75],
                bgColor: "#051a05",
                textColor: "#fff",
                headerCol: "rgba(0,255,0,0.05)",
                videoSrc: "/serene.mp4",
                mediaType: 'video'
            },
            {
                prompt: "A 1920s jazz club scene. The camera pans from the pianist to a singer. Authentic grain, smoke interaction with light, and synced audio.",
                title: "Style Consistency",
                info: "Maintain artistic style and character identity across long, complex narrative sequences with native audio sync.",
                energy: "Narrative",
                energyPoints: [40, 50, 45, 55, 50, 60, 55, 65, 60, 70],
                bgColor: "#1a0f05",
                textColor: "#fff",
                headerCol: "rgba(255,150,0,0.05)",
                videoSrc: "/see-old-sailor.mp4",
                mediaType: 'video'
            },
            {
                prompt: "Code a custom video rendering pipeline that utilizes Sora 2 Pro's internal world model for real-time physics simulation.",
                title: "World Model API",
                info: "Developers can tap into Sora's physics engine via API to build interactive worlds and simulators.",
                energy: "Engine Power",
                energyPoints: [90, 95, 100, 98, 95, 92, 95, 98, 100, 95],
                bgColor: "#000",
                textColor: "#fff",
                headerCol: "rgba(255,255,255,0.1)",
                codeSnippet: "const Sora = new WorldModel({\n  physics: 'enabled',\n  audio: 'spatial-stereo'\n});\nSora.render('jungle-run');",
                mediaType: 'code'
            }
        ],
        benefits: [
            { title: '4K Resolution', desc: 'Studio-quality 4K output with professional color grading and high bitrates.' },
            { title: 'Audio Sync', desc: 'Native generation of dialogue, sound effects, and ambient noise perfectly synced to video.' },
            { title: 'Physics Expert', desc: 'Realistic simulation of gravity, collisions, fluid dynamics, and light interactions.' },
            { title: 'Identity Lock', desc: 'Keeps characters and environments 100% consistent across multiple shots.' },
            { title: 'Direct Editing', desc: 'Use text prompts to edit specific parts of the video while keeping the rest intact.' }
        ],
        spec: {
            releaseDate: 'September 2025',
            provider: 'OpenAI',
            type: 'Video / World Model',
            status: 'Active',
            speed: 4,
            featureTiles: [
                { title: 'Physics Engine', desc: 'Simulates the real world with unprecedented physical accuracy.' },
                { title: 'Sound Design', desc: 'Integrated audio synthesis for a complete cinematic experience.' }
            ]
        },
        explore: [
            { name: 'Sora 2 Pro', category: 'video', provider: 'OpenAI' },
            { name: 'Veo 3.1', category: 'video', provider: 'Google' },
            { name: 'GPT-5.4', category: 'text', provider: 'OpenAI' },
            { name: 'DALL-E 4', category: 'image', provider: 'OpenAI' }
        ]
    },
    'dall-e-4': {
        id: 'dall-e-4',
        title: 'DALL-E 4 - Hyper-Realistic Vision',
        metaDescription: 'DALL-E 4 pushes the boundaries of image generation with 8K textures and perfect spatial reasoning.',
        description: 'DALL-E 4 is the most advanced visual creativity engine ever built. Integrating GPT-5 reasoning, it understands complex spatial relationships, intricate lighting, and professional-grade typography. Whether creating hyper-realistic 8K photography or conceptual architectural designs, DALL-E 4 provides artists with unparalleled control over every pixel, texture, and reflection.',
        logo: { src: '/openai.svg', alt: 'OpenAI Logo' },
        hero: {
            title: 'DALL-E 4 \n\nVisual Perfection',
            subtitle: '8K Textures & Perfect Spatial Reasoning',
            footerLines: [
                'Powered by GPT-5 reasoning for complex prompt adherence.',
                'Native support for professional design workflows.'
            ]
        },
        bubble: {
            logoSrc: '/openai.svg',
            title: 'Creative Core',
            desc: 'DALL-E 4 understands the "why" behind your prompt, translating abstract concepts into breathtaking visual reality.'
        },
        models: [
            { name: 'DALL-E 4', badge: 'High-Res', icon: '/openai.svg' },
            { name: 'Sora 2 Pro', badge: 'Video', icon: '/openai.svg' },
            { name: 'GPT-5.4', badge: 'Brain', icon: '/openai.svg' }
        ],
        tips: [
            {
                prompt: "A blueprint of a solar-powered floating city in 2100. Accurate technical labels, cross-section views, and hyper-realistic materials.",
                title: "Technical Precision",
                info: "DALL-E 4 excels at technical diagrams and architectural visualizations with perfect text rendering.",
                energy: "Creative",
                energyPoints: [30, 50, 70, 90, 80, 60, 40, 60, 80, 100],
                bgColor: "#f0f0f0",
                textColor: "#000",
                headerCol: "rgba(0,0,0,0.05)",
                mediaType: 'image',
                imageSrc: "/typescript.svg"
            },
            {
                prompt: "A hyper-realistic 8K photograph of a transparent glass sculpture of a phoenix rising from ash. Intricate refractive light and caustic patterns.",
                title: "Optical Realism",
                info: "DALL-E 4 masters complex light interactions, including subsurface scattering, caustics, and realistic transparency.",
                energy: "Photo",
                energyPoints: [50, 60, 70, 80, 90, 100, 90, 80, 70, 60],
                bgColor: "#fff",
                textColor: "#000",
                headerCol: "rgba(0,0,0,0.02)",
                imageSrc: "/gemini.svg",
                mediaType: 'image'
            },
            {
                prompt: "An oil painting in the style of 18th-century masters, showing a futuristic laboratory with advanced holographic displays.",
                title: "Artistic Fusion",
                info: "Seamlessly combine classical artistic styles with futuristic concepts while maintaining perfect brushstroke consistency.",
                energy: "Artistic",
                energyPoints: [40, 45, 50, 55, 60, 65, 70, 75, 80, 85],
                bgColor: "#1a1a1a",
                textColor: "#fff",
                headerCol: "rgba(255,255,255,0.05)",
                imageSrc: "/google-logo.svg",
                mediaType: 'image'
            },
            {
                prompt: "Code a generative art gallery using DALL-E 4's latent space to create infinite variations of a single prompt.",
                title: "Generative Logic",
                info: "Developers can utilize DALL-E 4's deep latent space via API to create dynamic, evolving visual experiences.",
                energy: "Gen Art",
                energyPoints: [80, 85, 90, 95, 100, 95, 90, 85, 80, 75],
                bgColor: "#000",
                textColor: "#fff",
                headerCol: "rgba(255,255,255,0.1)",
                codeSnippet: "const DALL_E = new CreativeAPI();\nDALL_E.generateVariations({\n  seed: 'phoenix-01',\n  interpolation: 'smooth'\n});",
                mediaType: 'code'
            }
        ],
        benefits: [
            { title: '8K Quality', desc: 'Unmatched texture detail and resolution for professional printing and digital art.' },
            { title: 'Spatial Expert', desc: 'Perfect understanding of perspective, occlusion, and 3D relationships.' },
            { title: 'Typography King', desc: 'Render complex text, logos, and UI elements with professional-grade precision.' },
            { title: 'Material Logic', desc: 'Realistic simulation of subsurface scattering, reflections, and weathered textures.' },
            { title: 'GPT-5 Logic', desc: 'Leverages the full reasoning power of GPT-5 for complex instruction following.' }
        ],
        spec: {
            releaseDate: 'January 2026',
            provider: 'OpenAI',
            type: 'Image Generation',
            status: 'Active',
            speed: 5,
            featureTiles: [
                { title: 'Visual Artist', desc: 'Masters every style from 18th-century oil to 2026 photorealism.' },
                { title: 'Logic Driven', desc: 'Images that make sense, with zero spatial distortions.' }
            ]
        },
        explore: [
            { name: 'DALL-E 4', category: 'image', provider: 'OpenAI' },
            { name: 'Nano Banana 2', category: 'image', provider: 'Google' },
            { name: 'Sora 2 Pro', category: 'video', provider: 'OpenAI' },
            { name: 'GPT-5.4', category: 'text', provider: 'OpenAI' }
        ]
    },
    'gpt-image-1.5': {
        id: 'gpt-image-1.5',
        title: 'GPT-Image 1.5 - Next-Gen Visual Editing',
        metaDescription: 'GPT-Image 1.5 combines generative power with pixel-perfect control for professional designers.',
        description: 'GPT-Image 1.5 is OpenAI\'s specialized model for professional visual workflows. Unlike standard generators, it offers layer-aware editing, native vector support, and consistent style transfer across entire brand identities. It understands the nuances of professional design terminology, allowing creators to manipulate lighting, composition, and typography with surgical precision using simple natural language.',
        logo: { src: '/openai.svg', alt: 'OpenAI Logo' },
        hero: {
            title: 'GPT-Image 1.5 \n\nDesign Reinvented',
            subtitle: 'Professional Pixel Control & Layer-Aware Editing',
            footerLines: [
                'Native support for professional design file formats.',
                'Surgical precision in lighting and texture manipulation.'
            ]
        },
        bubble: {
            logoSrc: '/openai.svg',
            title: 'Visual Logic',
            desc: 'GPT-Image 1.5 doesn\'t just create images; it understands the structure of design, from layers to vectors, giving you studio-level control.'
        },
        models: [
            { name: 'GPT-Image 1.5', badge: 'Design', icon: '/openai.svg' },
            { name: 'DALL-E 4', badge: 'Creative', icon: '/openai.svg' },
            { name: 'GPT-5.4', badge: 'Brain', icon: '/openai.svg' }
        ],
        tips: [
            {
                prompt: "Change the lighting in this product shot to a sunset vibe, keep the bottle reflections physically accurate, and add a minimalist logo to the label.",
                title: "Surgical Editing",
                info: "GPT-Image 1.5 performs complex image manipulations while maintaining perfect physical and structural consistency.",
                energy: "Professional",
                energyPoints: [40, 50, 60, 70, 80, 90, 80, 70, 60, 50],
                bgColor: "#fcfcfc",
                textColor: "#000",
                headerCol: "rgba(0,0,0,0.05)",
                mediaType: 'image',
                imageSrc: "/typescript.svg"
            },
            {
                prompt: "Convert this hand-drawn sketch into a clean, scalable SVG logo with precise geometric curves and brand-specific hex colors.",
                title: "Vector Mastery",
                info: "Seamlessly bridge the gap between raster and vector. GPT-Image 1.5 understands SVG syntax and geometric precision.",
                energy: "Vector Pro",
                energyPoints: [20, 30, 40, 50, 60, 70, 80, 90, 100, 90],
                bgColor: "#fff",
                textColor: "#000",
                headerCol: "rgba(0,0,0,0.02)",
                imageSrc: "/vite.svg",
                mediaType: 'image'
            },
            {
                prompt: "Apply a consistent 'cyber-noir' brand style to these 50 product photos, maintaining uniform contrast and color grading across all.",
                title: "Bulk Style Transfer",
                info: "Achieve perfect brand consistency. GPT-Image 1.5 can apply complex style rules to large batches of images with high fidelity.",
                energy: "Branding",
                energyPoints: [60, 65, 70, 75, 80, 85, 90, 85, 80, 75],
                bgColor: "#0a0a0a",
                textColor: "#fff",
                headerCol: "rgba(255,255,255,0.1)",
                videoSrc: "/cyberpunk-car.mp4",
                mediaType: 'video'
            },
            {
                prompt: "Code an automated design agent that uses GPT-Image 1.5 to generate localized marketing banners for 10 different regions.",
                title: "Design Automation",
                info: "Integrate GPT-Image 1.5 into your dev pipeline to automate repetitive design tasks via a powerful multimodal API.",
                energy: "Automation",
                energyPoints: [90, 95, 100, 98, 95, 92, 95, 98, 100, 95],
                bgColor: "#000",
                textColor: "#fff",
                headerCol: "rgba(255,255,255,0.1)",
                codeSnippet: "const Designer = new Agent();\nDesigner.localizeBanner({\n  model: 'gpt-image-1.5',\n  locales: ['JP', 'US', 'FR']\n});",
                mediaType: 'code'
            }
        ],
        benefits: [
            { title: 'Layer-Aware', desc: 'Edits specific parts of an image without affecting the rest of the composition.' },
            { title: 'Vector Native', desc: 'Generates and manipulates scalable vector graphics for professional branding.' },
            { title: 'Style Transfer', desc: 'Applies consistent brand styles across hundreds of images in seconds.' },
            { title: 'Lighting Master', desc: 'Physically accurate manipulation of shadows, highlights, and reflections.' },
            { title: 'Design Fluent', desc: 'Understands industry terms like "kerning", "rule of thirds", and "subsurface scattering".' }
        ],
        spec: {
            releaseDate: 'February 2026',
            provider: 'OpenAI',
            type: 'Visual Editing / Generative',
            status: 'Active',
            speed: 5,
            featureTiles: [
                { title: 'Studio Ready', desc: 'Built to integrate into professional creative software suites.' },
                { title: 'Precision First', desc: 'Every pixel is under your command with natural language.' }
            ]
        },
        explore: [
            { name: 'GPT-Image 1.5', category: 'image', provider: 'OpenAI' },
            { name: 'DALL-E 4', category: 'image', provider: 'OpenAI' },
            { name: 'Gemini 3.1 Pro', category: 'text', provider: 'Google' },
            { name: 'GPT-5.4', category: 'text', provider: 'OpenAI' },
            { name: 'Claude 4 Opus', category: 'text', provider: 'Anthropic' },
            { name: 'Sora 2 Pro', category: 'video', provider: 'OpenAI' }
        ]
    },
    'google-models-ai': {
        id: 'google-models-ai',
        title: 'Google AI Models - The Frontier of Intelligence',
        metaDescription: 'Explore the next generation of AI models from Google DeepMind, including Gemini, Nano Banana, and Veo.',
        description: 'Google\'s frontier models represent the pinnacle of agentic intelligence, seamlessly combining reasoning, creativity, and speed. From the massive 2M token context of Gemini 3.1 Pro to the rapid-fire responses of Flash, these models are designed to handle multi-step workflows, complex software engineering, and cinematic visual synthesis with unprecedented photorealism and safety.',
        logo: { src: '/gemini.svg', alt: 'Gemini Logo' },
        hero: {
            title: 'The Era of \n\Agentic Intelligence',
            subtitle: 'Redefining reasoning, creativity, and speed',
            footerLines: [
                'Powered by the latest Gemini 3.1 architecture.',
                'State-of-the-art multimodal understanding.'
            ]
        },
        bubble: {
            logoSrc: '/gemini.svg',
            title: 'Google DeepMind',
            desc: 'We are reaching a new frontier where AI models don\'t just predict text, but reason through complex problems and execute multi-step agentic workflows.'
        },
        models: [
            { name: 'Gemini 3.1 Pro', badge: 'Intelligence', icon: '/gemini.svg' },
            { name: 'Gemini 3 Flash', badge: 'Fast', icon: '/gemini.svg' },
            { name: 'Nano Banana 2', badge: 'Creative', icon: '/gemini.svg' },
            { name: 'Veo 3.1', badge: 'Video', icon: '/gemini.svg' }
        ],
        tips: [
            {
                prompt: "Show me a full Landing Page structure for a sustainable energy company.",
                title: "Complete LP Generation",
                info: "Gemini 3.1 can generate fully structured HTML/CSS components. See how it handles complex layout logic and professional copy in one go.",
                energy: "Complex",
                energyPoints: [10, 80, 20, 90, 30, 85, 40, 95, 20, 90],
                bgColor: "#f0f4f8",
                textColor: "#0a0101",
                headerCol: "rgba(0,0,0,0.05)",
                codeSnippet: `<!DOCTYPE html>\n<html lang="en">\n<head>\n    <meta charset="UTF-8">\n    <title>GreenEnergy - Sustainable Solutions</title>\n</head>\n<body>\n    <header>\n        <nav>\n            <ul>\n                <li><a href="#solar">Solar</a></li>\n                <li><a href="#wind">Wind</a></li>\n            </ul>\n        </nav>\n    </header>\n    <main>\n        <h1>Powering the Future</h1>\n        <section id="solar">\n            <h2>Solar Efficiency</h2>\n            <p>Our panels reach 24% efficiency...</p>\n        </section>\n    </main>\n</body>\n</html>`,
                mediaType: 'code'
            },
            {
                prompt: "Gemini 3.1: Generate a cinematic video of a futuristic city with flying vehicles.",
                title: "Cinematic Video Synthesis",
                info: "Experience the combined power of Gemini and Veo architectures. Generate consistent, high-fidelity video content directly from complex reasoning streams.",
                energy: "High Energy",
                energyPoints: [50, 60, 45, 75, 55, 65, 40, 80, 60, 70],
                bgColor: "#fffaf0",
                textColor: "#000",
                headerCol: "rgba(251, 188, 5, 0.08)",
                videoSrc: "/cyberpunk-car.mp4",
                mediaType: 'video'
            },
            {
                prompt: "Research the latest breakthroughs in RNA transcription using agentic search.",
                title: "Agentic Knowledge Retrieval",
                info: "Our models don't just search; they synthesize cross-domain research papers into actionable insights with citations and verification loops.",
                energy: "Deep Research",
                energyPoints: [20, 25, 22, 28, 20, 24, 22, 30, 25, 20],
                bgColor: "#f5f5f5",
                textColor: "#000",
                headerCol: "rgba(0, 0, 0, 0.05)",
                videoSrc: "/see-old-sailor.mp4",
                mediaType: 'video'
            },
            {
                prompt: "Code a 3D visualization of the universe using Nano Banana's creative flair.",
                title: "Multimodal Coding",
                info: "Combine the reasoning of Gemini with the creative rendering of Nano Banana to build interactive, pixel-perfect 3D experiences in seconds.",
                energy: "Creative Engine",
                energyPoints: [80, 85, 90, 88, 92, 95, 98, 100, 95, 98],
                bgColor: "#000",
                textColor: "#fff",
                headerCol: "rgba(255, 255, 255, 0.1)",
                codeSnippet: "const cosmic = new CreativeEngine({\n  mode: 'vibe-calibrated',\n  render: 'ray-traced'\n});\n\ncosmic.build('universe_prototype');",
                mediaType: 'code'
            }
        ],
        benefits: [
            { title: 'Global Scaling', desc: 'Models optimized for everything from mobile devices to massive data centers.' },
            { title: 'Unified Multimodality', desc: 'Understanding text, vision, and audio as a single native language.' },
            { title: 'Safety Built-in', desc: 'Pioneering techniques like SynthID and Constitutional AI for responsible deployment.' },
            { title: 'Developer Ecosystem', desc: 'Deeply integrated with Vertex AI, Firebase, and Android for seamless workflows.' },
            { title: 'Frontier Research', desc: 'Driven by Google DeepMind\'s breakthrough discoveries in reasoning and planning.' }
        ],
        spec: {
            releaseDate: 'Various (2025-2026)',
            provider: 'Google DeepMind',
            type: 'Multimodal / Agentic',
            status: 'Active',
            speed: 5,
            featureTiles: [
                { title: 'Agentic Core', desc: 'Capable of executing multi-step workflows with precision.' },
                { title: 'Unified Graph', desc: 'Cross-model synergy between Gemini, Veo, and Imagen.' }
            ]
        },
        explore: [
            { name: 'Gemini 3.1 Pro', category: 'text' },
            { name: 'Veo 3.1', category: 'video' },
            { name: 'Nano Banana 2', category: 'image' },
            { name: 'MusicLM', category: 'audio' },
            { name: 'Gemini 3 Flash', category: 'text' },
            { name: 'AudioLM', category: 'audio' }
        ]
    },
    'openai-models-ai': {
        id: 'openai',
        title: 'OpenAI Models - Powering the Future of AI',
        metaDescription: 'Explore OpenAI\'s state-of-the-art models like GPT-4o, Sora, and DALL-E 3.',
        description: 'OpenAI continues to push the boundaries of human-AI collaboration with the flagship GPT-4o and the revolutionary Sora video engine. These models provide world-leading reasoning, concept-accurate image generation via DALL-E 3, and near-instant creative feedback. Each model is engineered for scalability, privacy, and the rapid realization of human potential across coding, design, and analysis.',
        logo: {
            src: '/openai-logo.svg',
            alt: 'OpenAI Logo'
        },
        hero: {
            title: 'OpenAI',
            subtitle: 'Unlocking human potential through scalable AI',
            footerLines: [
                'OpenAI premium models are integrated directly into our creative workspace.',
                'Login to start generating with GPT-4o and Sora.'
            ]
        },
        bubble: {
            logoSrc: '/openai-icon.svg',
            title: 'The Frontier of Reasoning',
            desc: 'Experience models that reason, see, and hear. OpenAI\'s latest breakthroughs are now at your fingertips in FOTOhub.'
        },
        models: [
            { name: 'GPT-4o', badge: 'Flagship', icon: '/openai-icon.svg' },
            { name: 'GPT-4o mini', badge: 'Fast', icon: '/openai-icon.svg' },
            { name: 'o1-preview', badge: 'Reasoning', icon: '/openai-icon.svg' },
            { name: 'o1-mini', badge: 'Logic', icon: '/openai-icon.svg' },
            { name: 'Sora 1.0', badge: 'Video', icon: '/openai-icon.svg' },
            { name: 'DALL-E 3', badge: 'Image', icon: '/openai-icon.svg' }
        ],
        tips: [
            {
                prompt: "Show me a fully functional React Navbar component with mobile hamburger menu and transitions.",
                title: "Instant UI Prototyping",
                info: "Leverage Flash for near-instant creative feedback. See how it codes complex interactive components in milliseconds.",
                energy: "Flash Speed",
                energyPoints: [10, 80, 10, 90, 10, 95, 10, 90, 10, 80],
                bgColor: "#e3f2fd",
                textColor: "#000",
                headerCol: "rgba(33, 150, 243, 0.1)",
                codeSnippet: `import React, { useState } from 'react';\n\nexport const Navbar = () => {\n  const [isOpen, setIsOpen] = useState(false);\n  return (\n    <nav className="flex items-center justify-between p-4 bg-white shadow">\n      <div className="text-xl font-bold">Brand</div>\n      <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden">\n        {isOpen ? 'Close' : 'Menu'}\n      </button>\n      <ul className={\`lg:flex \${isOpen ? 'block' : 'hidden'}\`}>\n        <li className="mx-2">Home</li>\n        <li className="mx-2">About</li>\n      </ul>\n    </nav>\n  );\n};`,
                mediaType: 'code'
            },
            {
                prompt: "Interact with complex topics like RNA transcription using Gemini 3's reasoning.",
                title: "Unprecedented Nuance",
                info: "Gemini 3’s state-of-the-art reasoning provides unprecedented nuance and depth for understanding the world's most complex technical topics.",
                energy: "Deep Think",
                energyPoints: [20, 25, 22, 28, 20, 24, 22, 30, 25, 20],
                bgColor: "#f5f5f5",
                textColor: "#000",
                headerCol: "rgba(0, 0, 0, 0.05)",
                videoSrc: "/cyberpunk-car.mp4",
                mediaType: 'video'
            },
            {
                prompt: "Gemini 3 Pro: Turn treasured recipes into shareable family cookbooks.",
                title: "Multimodal Synthesis",
                info: "Gemini 3 seamlessly synthesizes information across text, images, video, audio, and even code to help you learn and master new material.",
                energy: "Complex",
                energyPoints: [50, 60, 45, 75, 55, 65, 40, 80, 60, 70],
                bgColor: "#fffaf0",
                textColor: "#000",
                headerCol: "rgba(251, 188, 5, 0.08)",
                videoSrc: "/see-old-sailor.mp4",
                mediaType: 'video'
            },
            {
                prompt: "Code a 3D visualization of the universe with Gemini 3 Pro and vibe coding.",
                title: "A leap in vibe coding",
                info: "See how it codes a seamless 3D journey through the scale of the universe, demonstrating a massive leap in 'vibe coding' performance.",
                energy: "Agentic",
                energyPoints: [80, 85, 90, 88, 92, 95, 98, 100, 95, 98],
                bgColor: "#000",
                textColor: "#fff",
                headerCol: "rgba(255, 255, 255, 0.1)",
                codeSnippet: "const universe = new Universe({\n  stars: 1000000,\n  nebulae: true,\n  blackHoles: 'vibe-calibrated'\n});\n\nuniverse.animate('cosmic-journey');",
                mediaType: 'code'
            }
        ],
        benefits: [
            { title: 'GPT-4o Intelligence', desc: 'Access to the world\'s leading reasoning and multimodal capabilities.' },
            { title: 'Visual Creativity', desc: 'DALL-E 3 integration for high-quality, concept-accurate image generation.' },
            { title: 'Global Knowledge', desc: 'Extensive training on massive datasets for deep general understanding.' },
            { title: 'Secure & Private', desc: 'Enterprise-grade security controls and data privacy standards.' },
            { title: 'Rapid Iteration', desc: 'New frontier models released consistently to push the boundaries of AI.' }
        ],
        spec: {
            releaseDate: 'May 2024',
            provider: 'OpenAI',
            type: 'Multimodal / Reasoning',
            status: 'Active',
            speed: 5,
            contextWindow: '128k Tokens',
            featureTiles: [
                { title: 'Speed of Light', desc: 'Low latency, high volume, pro results for real-time agents.' },
                { title: 'Efficiency Leader', desc: 'Best-in-class performance-to-cost ratio for massive workloads.' }
            ]
        },
        explore: [
            { name: 'GPT-4o', category: 'text' },
            { name: 'Sora', category: 'video' },
            { name: 'DALL-E 3', category: 'image' },
            { name: 'Whisper', category: 'audio' },
            { name: 'o1-preview', category: 'text' },
            { name: 'GPT-4', category: 'text' }
        ]
    },
    'veo-3-1': {
        id: 'veo-3-1',
        title: 'Veo 3.1 - The Future of Cinema',
        metaDescription: 'Veo 3.1 is our most advanced cinematic video generation model. Create cinema-quality 1080p clips with realistic physics.',
        description: 'Veo 3.1 is our most advanced cinematic video generation model, bridging the gap between imagination and professional filmmaking. It masters complex camera movements, lens-accurate depth of field, and character consistency over long narrative arcs. With native synchronized audio synthesis and studio-ready 1080p resolution, Veo transforms simple text prompts into photorealistic, cinema-quality storytelling experiences.',
        logo: { src: '/gemini.svg', alt: 'Gemini Logo' },
        hero: {
            title: 'Veo 3.1 \n\nCinematic Evolution',
            subtitle: 'Professional video generation at scale',
            footerLines: [
                'State-of-the-art cinematic lighting and movement.',
                'Native synchronized audio synthesis.'
            ]
        },
        bubble: {
            logoSrc: '/gemini.svg',
            title: 'Cinematic Flow',
            desc: 'Veo 3.1 brings your vision to life with unprecedented realism. It understands complex camera moves, professional framing, and realistic character consistency.'
        },
        models: [
            { name: 'Veo 3.1', badge: 'Active', icon: '/gemini.svg' },
            { name: 'Veo 3', badge: 'Standard', icon: '/gemini.svg' }
        ],
        tips: [
            {
                prompt: "Veo 3.1: Generate a high-speed car chase sequence through a rainy Tokyo night.",
                title: "Action Synthesis",
                info: "Veo 3.1 excels at high-motion, rapid-cut action sequences with photorealistic lighting.",
                energy: "Action Max",
                energyPoints: [90, 95, 92, 98, 90, 94, 92, 100, 95, 98],
                bgColor: "#000",
                textColor: "#fff",
                headerCol: "rgba(255, 255, 255, 0.1)",
                videoSrc: "/cyberpunk-car.mp4",
                mediaType: 'video'
            },
            {
                prompt: "Veo 3.1: A 3D render of a futuristic watch mechanisms with extreme lighting.",
                title: "Macro Photorealism",
                info: "Extreme close-ups with lens-accurate depth of field and refraction effects.",
                energy: "Macro Detail",
                energyPoints: [20, 25, 22, 28, 20, 24, 22, 30, 25, 20],
                bgColor: "#f5f5f5",
                textColor: "#000",
                headerCol: "rgba(0, 0, 0, 0.05)",
                videoSrc: "/see-old-sailor.mp4",
                mediaType: 'video'
            },
            {
                prompt: "Veo 3.1: A multi-shot storytelling sequence of a space pioneer landing on Mars.",
                title: "Storytelling",
                info: "Maintains character identity across multiple shots and complex narrative arcs.",
                energy: "Narrative",
                energyPoints: [40, 45, 42, 50, 40, 44, 42, 55, 45, 40],
                bgColor: "#fffaf0",
                textColor: "#000",
                headerCol: "rgba(251, 188, 5, 0.08)",
                videoSrc: "/cyberpunk-car.mp4",
                mediaType: 'video'
            },
            {
                prompt: "Code a video editor panel for scrubbing many Veo clips simultaneously.",
                title: "Creative Panels",
                info: "Design and code pro-grade creative tools with vibe coding efficiency.",
                energy: "Dev Tools",
                energyPoints: [80, 85, 90, 88, 92, 95, 98, 100, 95, 98],
                bgColor: "#000",
                textColor: "#fff",
                headerCol: "rgba(255, 255, 255, 0.1)",
                codeSnippet: "const editor = new VeoSuite({\n  preview: '8k-native',\n  timeline: 'non-destructive'\n});\n\neditor.scrub('sequence_01');",
                mediaType: 'code'
            }
        ],
        benefits: [
            { title: 'Multi-Shot Flow', desc: 'Generates cohesive sequences with seamless transitions between different shots.' },
            { title: 'Frame Control', desc: 'Specifies first and last frames to ensure exact storyboarding control.' },
            { title: 'True Realism', desc: 'Physically accurate lighting, fluid dynamics, and human movement.' },
            { title: 'Synced SFX', desc: 'Native audio generation with dialogue and ambient environmental noise.' },
            { title: '1080p Export', desc: 'Studio-ready resolution with professional color grading and high bitrates.' }
        ],
        spec: {
            releaseDate: 'October 14, 2025',
            provider: 'Google DeepMind',
            type: 'Cinematic Video',
            status: 'Preview',
            speed: 4,
            featureTiles: [
                { title: 'Action Legend', desc: 'Unmatched performance in high-speed, dynamic cinematography.' },
                { title: 'Identity Lock', desc: 'Keeps characters consistent through entire narrative arcs.' }
            ]
        },
        explore: [
            { name: 'Gemini 3.1 Pro', category: 'text', provider: 'Google' },
            { name: 'GPT-5.4', category: 'text', provider: 'OpenAI' },
            { name: 'Claude 4 Opus', category: 'text', provider: 'Anthropic' },
            { name: 'Sora 2 Pro', category: 'video', provider: 'OpenAI' },
            { name: 'Veo 3.1', category: 'video', provider: 'Google' },
            { name: 'Grok 3', category: 'text', provider: 'xAI' }
        ]
    },
    'gemini-3-pro': {
        id: 'gemini-3-pro',
        title: 'Gemini 3 Pro - Our Most Intelligent Model yet',
        metaDescription: 'Experience Gemini 3 Pro with state-of-the-art reasoning to help you learn, build, and plan anything.',
        description: 'Gemini 3 Pro is our most intelligent and capable reasoning model, built to solve humanity\'s toughest challenges in science, coding, and logical planning. With a massive 1M+ token context window and frontier-level multimodal understanding, it acts as a deep research partner that analyzes entire codebases and massive datasets with pinpoint accuracy and robust procedural reasoning.',
        logo: {
            src: '/gemini.svg',
            alt: 'Gemini Logo'
        },
        hero: {
            title: 'Gemini 3 Pro \n\our most intelligent model yet',
            subtitle: 'Unlocking human potential through scalable AI',
            footerLines: [
                'Gemini 3 Pro models are available in many FOTOhub tools.',
                'To use them, please log in to your user account.'
            ]
        },
        bubble: {
            logoSrc: '/gemini.svg',
            title: 'A Smarter Model',
            desc: 'Introducing our most intelligent model yet. With state-of-the-art reasoning to help you learn, build, and plan anything.'
        },
        models: [
            { name: 'Gemini 3 Pro', badge: 'Intelligence', icon: '/gemini.svg' },
            { name: 'Gemini 3 Flash', badge: 'Fast', icon: '/gemini.svg' },
            { name: 'Gemini 3 Deep Think', badge: 'Reasoning', icon: '/gemini.svg' },
            { name: 'Nano Banana 2', badge: 'Creative', icon: '/gemini.svg' }
        ],
        tips: [
            {
                prompt: "Show me how Gemini 3 Flash can generate a creative UI in a spark.",
                title: "Creative UI in a spark",
                info: "Generate new UIs instantly, explore creative variations, and interact in near real-time to have it come up with best UI outcomes, all with one click.",
                energy: "High Speed",
                energyPoints: [10, 80, 20, 90, 30, 85, 40, 95, 20, 90],
                bgColor: "#f0f7ff",
                textColor: "#000",
                headerCol: "rgba(66, 133, 244, 0.08)",
                codeSnippet: "export function App() {\n  return (\n    <div className=\"p-8 bg-blue-50\">\n      <h1 className=\"text-4xl font-bold\">Instant UI</h1>\n      <button className=\"mt-4 px-6 py-2 bg-blue-600 text-white rounded-full\">\n        Generated in 0.2s\n      </button>\n    </div>\n  );\n}",
                mediaType: 'code'
            },
            {
                prompt: "Gemini 3 Pro: Turn treasured recipes into shareable family cookbooks.",
                title: "Multimodal Synthesis",
                info: "Gemini 3 seamlessly synthesizes information across text, images, video, audio, and even code to help you learn and master new material.",
                energy: "Complex",
                energyPoints: [50, 60, 45, 75, 55, 65, 40, 80, 60, 70],
                bgColor: "#fffaf0",
                textColor: "#000",
                headerCol: "rgba(251, 188, 5, 0.08)",
                videoSrc: "/see-old-sailor.mp4",
                mediaType: 'video'
            },
            {
                prompt: "Interact with complex topics like RNA transcription using Gemini 3's reasoning.",
                title: "Unprecedented Nuance",
                info: "Gemini 3’s state-of-the-art reasoning provides unprecedented nuance and depth for understanding the world's most complex technical topics.",
                energy: "Deep Think",
                energyPoints: [20, 25, 22, 28, 20, 24, 22, 30, 25, 20],
                bgColor: "#f5f5f5",
                textColor: "#000",
                headerCol: "rgba(0, 0, 0, 0.05)",
                videoSrc: "/cyberpunk-car.mp4",
                mediaType: 'video'
            },
            {
                prompt: "Code a 3D visualization of the universe with Gemini 3 Pro and vibe coding.",
                title: "A leap in vibe coding",
                info: "See how it codes a seamless 3D journey through the scale of the universe, demonstrating a massive leap in 'vibe coding' performance.",
                energy: "Agentic",
                energyPoints: [80, 85, 90, 88, 92, 95, 98, 100, 95, 98],
                bgColor: "#000",
                textColor: "#fff",
                headerCol: "rgba(255, 255, 255, 0.1)",
                codeSnippet: "const universe = new Universe({\n  stars: 1000000,\n  nebulae: true,\n  blackHoles: 'vibe-calibrated'\n});\n\nuniverse.animate('cosmic-journey');",
                mediaType: 'code'
            }
        ],
        benefits: [
            { title: 'Frontier Reasoning', desc: 'Superior problem-solving capabilities for complex logic, math, and scientific challenges.' },
            { title: 'Multimodal Excellence', desc: 'Seamlessly processes text, audio, images, video, and code repositories in a single stream.' },
            { title: '1M Context Window', desc: 'Industry-leading ability to recall and analyze information from massive datasets and long documents.' },
            { title: 'Agentic Native', desc: 'Built from the ground up to power autonomous agents with robust tool use and function calling.' },
            { title: 'SWE-Bench Certified', desc: 'Top-tier performance in software engineering tasks, enabling efficient autonomous coding.' }
        ],
        spec: {
            releaseDate: 'Feb 19, 2026',
            provider: 'Google',
            type: 'Reasoning / Multimodal',
            status: 'Preview',
            speed: 5,
            contextWindow: '1M - 2M Tokens',
            featureTiles: [
                { title: 'Pure Intelligence', desc: 'Unlocking human potential through scalable AI metrics.' },
                { title: 'Multimodal King', desc: 'Understanding any input: text, audio, images, repo-wide code.' }
            ]
        },
        explore: [
            { name: 'Gemini 3.1 Pro', category: 'text', provider: 'Google' },
            { name: 'GPT-5.4', category: 'text', provider: 'OpenAI' },
            { name: 'Claude 4 Opus', category: 'text', provider: 'Anthropic' },
            { name: 'Sora 2 Pro', category: 'video', provider: 'OpenAI' },
            { name: 'Veo 3.1', category: 'video', provider: 'Google' },
            { name: 'Grok 3', category: 'text', provider: 'xAI' }
        ]
    },
    'gemini-3.1-pro': {
        id: 'gemini-3.1-pro',
        title: 'Gemini 3.1 Pro - Frontier AI Reasoning',
        metaDescription: 'Discover the reasoning powerhouse: Gemini 3.1 Pro, optimized for software engineering and complex agentic workflows.',
        description: 'Gemini 3.1 Pro elevates agentic workflows with a focus on software engineering and complex procedural logic. It is optimized for tool utilization, long-context coherence, and minimal hallucination. Whether performing deep architectural audits or managing multi-step reasoning loops, 3.1 Pro provides the high-precision focus required for professional-grade SWE-Bench tasks and autonomous system management.',
        logo: { src: '/gemini.svg', alt: 'Gemini Logo' },
        hero: {
            title: 'Gemini 3.1 Pro \n\nThe Reasoning Frontier',
            subtitle: 'Software engineering & agentic excellence',
            footerLines: [
                'Optimized for tool utilization and multi-step execution.',
                '1 million token context window for massive datasets.'
            ]
        },
        bubble: {
            logoSrc: '/gemini.svg',
            title: 'Pro-Grade Logic',
            desc: 'A smarter model designed for complex problem-solving. It excels in vibe coding, high-precision reasoning, and dependable software engineering tasks.'
        },
        models: [
            { name: 'Gemini 3.1 Pro', badge: 'Frontier', icon: '/gemini.svg' },
            { name: 'Gemini 3 Pro', badge: 'Reasoning', icon: '/gemini.svg' }
        ],
        tips: [
            {
                prompt: "Prompt: Analyze this entire codebase and identify potential race conditions in the polling logic.",
                title: "Agentic Analysis",
                info: "Gemini 3.1 Pro can ingest 1M+ tokens. Paste entire modules to get deep, context-aware architectural feedback and security audits.",
                energy: "Deep Analytical",
                energyPoints: [50, 52, 55, 60, 65, 70, 75, 80, 85, 90],
                bgColor: "#f8f9fa",
                textColor: "#000",
                headerCol: "rgba(66, 133, 244, 0.05)",
                codeSnippet: "function auditSecurity(code) {\n  // Analyzing multi-step workflows...\n  return deepIntelligence.detectVulnerabilities(code);\n}",
                mediaType: 'code'
            },
            {
                prompt: "Gemini 3.1 Pro: Explain the quantum decoherence in the context of holographic principle.",
                title: "Academic Excellence",
                info: "Pro-grade reasoning for complex theoretical physics. Gemini 3.1 Pro provides cited, step-by-step explanations for PhD-level inquiries.",
                energy: "High Reasoning",
                energyPoints: [30, 35, 32, 38, 30, 34, 32, 40, 35, 30],
                bgColor: "#fff",
                textColor: "#000",
                headerCol: "rgba(0, 0, 0, 0.05)",
                videoSrc: "/cyberpunk-car.mp4",
                mediaType: 'video'
            },
            {
                prompt: "Debug the memory leak in this C++ raytracer and suggest a smart pointer architecture.",
                title: "SWE-Bench Champion",
                info: "Leading performance in real-world software engineering benchmarks. Flash-lite speeds with Pro-grade logical depth.",
                energy: "Technical Focus",
                energyPoints: [70, 75, 72, 80, 70, 74, 72, 85, 75, 70],
                bgColor: "#f1f3f4",
                textColor: "#000",
                headerCol: "rgba(66, 133, 244, 0.08)",
                codeSnippet: "std::unique_ptr<Scene> optimizeMemory(Scene* legacy) {\n  // Detecting leak in raw pointer tree...\n  return std::make_unique<Scene>(std::move(*legacy));\n}",
                mediaType: 'code'
            },
            {
                prompt: "Create a detailed technical roadmap for a distributed blockchain architecture.",
                title: "Strategic Planning",
                info: "Synthesize complex requirements into a structured roadmap with milestones, trade-offs, and risk assessments.",
                energy: "Managerial AI",
                energyPoints: [40, 45, 42, 50, 40, 44, 42, 55, 45, 40],
                bgColor: "#e8f0fe",
                textColor: "#000",
                headerCol: "rgba(25, 103, 210, 0.08)",
                videoSrc: "/see-old-sailor.mp4",
                mediaType: 'video'
            }
        ],
        benefits: [
            { title: 'Software Engineering', desc: 'Leading performance in coding tasks and complex technical documentation.' },
            { title: 'Massive Scaling', desc: 'Efficiently scales from simple snippets to entire repository-level reasoning.' },
            { title: 'Tool Utilization', desc: 'Exceptional instruction following for complex API and function call workflows.' },
            { title: 'High Fidelity', desc: 'Minimal hallucination rate in data-intensive and logical analysis tasks.' },
            { title: 'Long Context', desc: 'Retains deep context over 1M tokens for unprecedented project-wide coherence.' }
        ],
        spec: {
            releaseDate: 'February 19, 2026',
            provider: 'Google',
            type: 'Reasoning / Agentic',
            status: 'Preview',
            speed: 4,
            contextWindow: '1M Tokens',
            featureTiles: [
                { title: 'Coding Leader', desc: 'Our best model for complex software engineering and debugging.' },
                { title: 'Agentic Core', desc: 'Powers autonomous workflows with high instruction fidelity.' }
            ]
        },
        explore: [
            { name: 'Gemini 3.1 Pro', category: 'text' },
            { name: 'Gemini 3 Deep Think', category: 'text' },
            { name: 'Nano Banana 2', category: 'image' },
            { name: 'Gemini 3 Flash', category: 'text' }
        ]
    },
    'gemini-3-flash': {
        id: 'gemini-3-flash',
        title: 'Gemini 3 Flash - Intelligence at Speed',
        metaDescription: 'Frontier intelligence with ultra-low latency. Gemini 3 Flash is built for high-volume, speed-critical AI applications.',
        description: 'Gemini 3 Flash is engineered for ultra-low latency without compromising on logical depth. Designed for high-volume, real-time applications, it powers instant UI prototyping, rapid-fire transcription, and fluid multimodal chat. Flash delivers professional-grade intelligence at the industry\'s most efficient price points, making it the perfect choice for scalable, speed-critical agentic interactions.',
        logo: { src: '/gemini.svg', alt: 'Gemini Logo' },
        hero: {
            title: 'Gemini 3 Flash \n\nIntelligence at Speed',
            subtitle: 'Low latency, high volume, pro results',
            footerLines: [
                '3x faster than previous Flash models.',
                'Exceptional performance for agentic coding and real-time interaction.'
            ]
        },
        bubble: {
            logoSrc: '/gemini.svg',
            title: 'Flash Performance',
            desc: 'Engineering pro-grade reasoning into a lightning-fast model. Perfect for real-time transcription, chat, and rapid code iterations.'
        },
        models: [
            { name: 'Gemini 3 Flash', badge: 'Fastest', icon: '/gemini.svg' },
            { name: 'Gemini 3.1 Flash-Lite', badge: 'Efficient', icon: '/gemini.svg' }
        ],
        tips: [
            {
                prompt: "Generate a fully functional React Navbar component with mobile hamburger menu and transitions.",
                title: "Instant UI Prototyping",
                info: "Leverage Flash for near-instant creative feedback. See how it codes complex interactive components in milliseconds.",
                energy: "Flash Speed",
                energyPoints: [10, 80, 10, 90, 10, 95, 10, 90, 10, 80],
                bgColor: "#e3f2fd",
                textColor: "#000",
                headerCol: "rgba(33, 150, 243, 0.1)",
                codeSnippet: `import React, { useState } from 'react';\n\nexport const Navbar = () => {\n  const [isOpen, setIsOpen] = useState(false);\n  return (\n    <nav className="flex items-center justify-between p-4 bg-white shadow">\n      <div className="text-xl font-bold">Brand</div>\n      <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden">\n        {isOpen ? 'Close' : 'Menu'}\n      </button>\n      <ul className={\`lg:flex \${isOpen ? 'block' : 'hidden'}\`}>\n        <li className="mx-2">Home</li>
        <li className="mx-2">About</li>\n      </ul>\n    </nav>\n  );\n};`,
                mediaType: 'code'
            },
            {
                prompt: "Interact with complex topics like RNA transcription using Gemini 3's reasoning.",
                title: "Unprecedented Nuance",
                info: "Gemini 3’s state-of-the-art reasoning provides unprecedented nuance and depth for understanding the world's most complex technical topics.",
                energy: "Deep Think",
                energyPoints: [20, 25, 22, 28, 20, 24, 22, 30, 25, 20],
                bgColor: "#f5f5f5",
                textColor: "#000",
                headerCol: "rgba(0, 0, 0, 0.05)",
                videoSrc: "/cyberpunk-car.mp4",
                mediaType: 'video'
            },
            {
                prompt: "Gemini 3 Pro: Turn treasured recipes into shareable family cookbooks.",
                title: "Multimodal Synthesis",
                info: "Gemini 3 seamlessly synthesizes information across text, images, video, audio, and even code to help you learn and master new material.",
                energy: "Complex",
                energyPoints: [50, 60, 45, 75, 55, 65, 40, 80, 60, 70],
                bgColor: "#fffaf0",
                textColor: "#000",
                headerCol: "rgba(251, 188, 5, 0.08)",
                videoSrc: "/see-old-sailor.mp4",
                mediaType: 'video'
            },
            {
                prompt: "Code a 3D visualization of the universe with Gemini 3 Pro and vibe coding.",
                title: "A leap in vibe coding",
                info: "See how it codes a seamless 3D journey through the scale of the universe, demonstrating a massive leap in 'vibe coding' performance.",
                energy: "Agentic",
                energyPoints: [80, 85, 90, 88, 92, 95, 98, 100, 95, 98],
                bgColor: "#000",
                textColor: "#fff",
                headerCol: "rgba(255, 255, 255, 0.1)",
                codeSnippet: "const universe = new Universe({\n  stars: 1000000,\n  nebulae: true,\n  blackHoles: 'vibe-calibrated'\n});\n\nuniverse.animate('cosmic-journey');",
                mediaType: 'code'
            }
        ],
        benefits: [
            { title: 'Ultra-Low Latency', desc: 'Designed for real-time interaction where every millisecond counts.' },
            { title: 'Multimodal Audio', desc: 'Processes audio and transcribes in 11+ languages with high precision.' },
            { title: 'Massive Throughout', desc: 'Ideal for high-volume developer workloads and content moderation.' },
            { title: 'Contextual Recall', desc: 'Efficiently recalls details from up to 1M tokens of history.' },
            { title: 'Cost Optimized', desc: 'Pro-grade intelligence at the industry\'s most efficient price points.' }
        ],
        spec: {
            releaseDate: 'March 3, 2026',
            provider: 'Google DeepMind',
            type: 'Fast Multimodal',
            status: 'Active',
            speed: 5,
            contextWindow: '1M Tokens',
            featureTiles: [
                { title: 'Speed of Light', desc: 'Low latency, high volume, pro results for real-time agents.' },
                { title: 'Efficiency Leader', desc: 'Best-in-class performance-to-cost ratio for massive workloads.' }
            ]
        },
        explore: [
            { name: 'Gemini 3 Flash', category: 'text' },
            { name: 'Gemini 3.1 Pro', category: 'text' },
            { name: 'Gemini 3 Deep Think', category: 'text' },
            { name: 'Nano Banana 2', category: 'image' }
        ]
    },
    'gemini-3-deep-think': {
        id: 'gemini-3-deep-think',
        title: 'Gemini 3 Deep Think - Breakthrough Reasoning',
        metaDescription: 'Push the boundaries of problem solving with Gemini 3 Deep Think. Designed for scientific rigor and logical depth.',
        description: 'Gemini 3 Deep Think provides unrivaled mathematical rigor and physical accuracy for scientific breakthroughs. It breaks from traditional predictive loops to prioritize structured steps of thought, validating every logical move before presenting a solution. This model excels in PhD-level theoretical physics, formal mathematical proofs, and cryptographic analysis where zero-error tolerance is the essential standard.',
        logo: { src: '/gemini.svg', alt: 'Gemini Logo' },
        hero: {
            title: 'Gemini 3 Deep Think \n\nUnrivaled Rigor',
            subtitle: 'Solving Humanity\'s toughest mathematical problems',
            footerLines: [
                'Gold medal-level performance in International Math Olympiad.',
                'Extended logical processing steps for breakthrough scientific research.'
            ]
        },
        bubble: {
            logoSrc: '/gemini.svg',
            title: 'Reasoning Over Speed',
            desc: 'Deep Think prioritizes accuracy and logical depth. It breaks challenges into structured steps, validating every move before presenting a solution.'
        },
        models: [
            { name: 'Gemini 3 Deep Think', badge: 'Reasoning', icon: '/gemini.svg' },
            { name: 'DeepMind AlphaProof', badge: 'Expert', icon: '/gemini.svg' }
        ],
        tips: [
            {
                prompt: "Solve the remaining steps for this fluid dynamics equation using PhD-level rigor.",
                title: "Structured Chains of Thought",
                info: "Use Deep Think for tasks that require zero-hallucination. It will spend more time 'thinking' to find the most mathematically sound path.",
                energy: "Max Rigor",
                energyPoints: [20, 20, 25, 25, 30, 30, 25, 25, 20, 20],
                bgColor: "#f3e5f5",
                textColor: "#000",
                headerCol: "rgba(156, 39, 176, 0.1)",
                codeSnippet: `// Step 1: Initialize the Navier-Stokes variables\n// Step 2: Apply the Divergence-Free Constraint\n// Step 3: Solve for Pressure using Poisson's Equation\n// Step 4: Validate the Reynolds Number at boundaries...\n\nfunction solveFluidDynamics(mesh, params) {\n  // Deep reasoning initiated...\n  return mesh.apply(navierStokesSolver);\n}`,
                mediaType: 'code'
            },
            {
                prompt: "Prove the Riemann Hypothesis assuming the existence of L-functions.",
                title: "Mathematical Proof",
                info: "Deep Think can generate formal proofs in Lean or LaTeX, providing step-by-step logical verification for frontier mathematics.",
                energy: "Logical Abyss",
                energyPoints: [10, 15, 12, 18, 10, 14, 12, 20, 15, 10],
                bgColor: "#fff",
                textColor: "#000",
                headerCol: "rgba(0, 0, 0, 0.05)",
                videoSrc: "/cyberpunk-car.mp4",
                mediaType: 'video'
            },
            {
                prompt: "Design a quantum-resistant cryptographic protocol for distributed ledgers.",
                title: "Complex Security",
                info: "Thinking through multi-layered security architectures where every trade-off is analyzed for long-term cryptographic stability.",
                energy: "Deep Security",
                energyPoints: [40, 45, 42, 50, 40, 44, 42, 55, 45, 40],
                bgColor: "#f8f0ff",
                textColor: "#000",
                headerCol: "rgba(156, 39, 176, 0.08)",
                codeSnippet: "function generateKey(entropy) {\n  // Lattice-based cryptography reasoning...\n  return deepThink.secureKey(entropy);\n}",
                mediaType: 'code'
            },
            {
                prompt: "Research the genetic markers for extreme longevity in deep-sea organisms.",
                title: "Genetic Analysis",
                info: "Ingesting massive biological datasets to find correlations that require human-like intuition and scientific deduction.",
                energy: "Bio Research",
                energyPoints: [30, 32, 35, 38, 40, 42, 45, 48, 50, 52],
                bgColor: "#f0f4f8",
                textColor: "#000",
                headerCol: "rgba(0, 0, 0, 0.05)",
                videoSrc: "/see-old-sailor.mp4",
                mediaType: 'video'
            }
        ],
        benefits: [
            { title: 'Scientific Accuracy', desc: 'Engineered for tasks requiring strict adherence to logical and physical laws.' },
            { title: 'Chain-of-Thought', desc: 'Exposes internal reasoning steps, ensuring every conclusion is verifiable.' },
            { title: 'Zero Hallucination', desc: 'Internal validation loops minimize errors in complex data processing.' },
            { title: 'Math Excellence', desc: 'World-leading performance on IMO and university-level mathematics.' },
            { title: 'Research Partner', desc: 'Acts as an expert collaborator for advanced R&D and engineering.' }
        ],
        spec: {
            releaseDate: 'December 2025',
            provider: 'Google DeepMind',
            type: 'Advanced Reasoning',
            status: 'Active',
            speed: 2,
            featureTiles: [
                { title: 'Zero Hallucination', desc: 'Designed for zero-error tolerance in scientific research.' },
                { title: 'Logical Depth', desc: 'Prioritizes reasoning over speed for complex breakthroughs.' }
            ]
        },
        explore: [
            { name: 'Gemini 3 Deep Think', category: 'text' },
            { name: 'Gemini 3.1 Pro', category: 'text' },
            { name: 'Gemini 3 Flash', category: 'text' },
            { name: 'Veo 3.1', category: 'video' }
        ]
    },
    'gemini-3.1': {
        id: 'gemini-3.1',
        title: 'Gemini 3.1 - Standard Intelligence',
        metaDescription: 'The standard Gemini 3.1 model, balancing speed, reasoning, and multimodal capabilities for everyday brilliance.',
        description: 'Gemini 3.1 is our balanced foundation for everyday brilliance, delivering reliable intelligence across all task domains. It masters the intersection of speed and reasoning, making it ideal for content summarization, multimodal search, and intuitive user interface generation. 3.1 represents a grounded, reliable partner for developers and creative professionals seeking consistency across various project types.',
        logo: { src: '/gemini.svg', alt: 'Gemini Logo' },
        hero: {
            title: 'Gemini 3.1 \n\nIntegrated Brilliance',
            subtitle: 'Our balanced foundation for all tasks',
            footerLines: [
                'Faster and more capable than Gemini 2.5.',
                'Native multimodal support across text, vision, and audio.'
            ]
        },
        bubble: {
            logoSrc: '/gemini.svg',
            title: 'Reliable Intelligence',
            desc: 'Gemini 3.1 delivers a consistent and grounded experience, making it the perfect choice for content moderation, translation, and user interface generation.'
        },
        models: [
            { name: 'Gemini 3.1', badge: 'Standard', icon: '/gemini.svg' },
            { name: 'Gemini 3.1 Flash-Lite', badge: 'Lite', icon: '/gemini.svg' }
        ],
        tips: [
            {
                prompt: "Write a summary of the latest AI trends in 2026.",
                title: "Daily Productivity",
                info: "Gemini 3.1 is your everyday companion for drafting, summarizing, and brainstorming.",
                energy: "Standard",
                energyPoints: [40, 45, 42, 48, 50, 52, 55, 58, 60, 62],
                bgColor: "#f0f4f8",
                textColor: "#000",
                headerCol: "rgba(0,0,0,0.05)",
                videoSrc: "/cyberpunk-car.mp4",
                mediaType: 'video'
            },
            {
                prompt: "Format this CSV data into a clean JSON structure.",
                title: "Data Utility",
                info: "Efficient data transformations for developers and analysts.",
                energy: "Utility",
                energyPoints: [10, 80, 20, 90, 30, 85, 40, 95, 20, 90],
                bgColor: "#fff",
                textColor: "#000",
                headerCol: "rgba(0, 0, 0, 0.05)",
                codeSnippet: "const data = csv.map(row => ({\n  id: row[0],\n  value: row[1]\n}));",
                mediaType: 'code'
            },
            {
                prompt: "Plan a 3-day itinerary for a creative retreat in Iceland.",
                title: "Creative Planning",
                info: "From travel to work-sessions, Gemini 3.1 helps you organize your life.",
                energy: "Planning",
                energyPoints: [50, 60, 45, 75, 55, 65, 40, 80, 60, 70],
                bgColor: "#fffaf0",
                textColor: "#000",
                headerCol: "rgba(251, 188, 5, 0.08)",
                videoSrc: "/see-old-sailor.mp4",
                mediaType: 'video'
            },
            {
                prompt: "Code a simple countdown timer in Python.",
                title: "Code Assistance",
                info: "Reliable coding help for beginners and pros alike.",
                energy: "Fast Code",
                energyPoints: [80, 85, 90, 88, 92, 95, 98, 100, 95, 98],
                bgColor: "#000",
                textColor: "#fff",
                headerCol: "rgba(255, 255, 255, 0.1)",
                codeSnippet: "import time\nfor i in range(10, 0, -1):\n  print(i)\n  time.sleep(1)",
                mediaType: 'code'
            }
        ],
        benefits: [
            { title: 'Balanced IQ', desc: 'Powerful enough for research, fast enough for production chatbots.' },
            { title: 'Wide Availability', desc: 'Accessible via the Gemini app, Search, and AI Studio for all users.' },
            { title: 'Flash Integration', desc: 'Built on the latest Flash architecture for efficient, sustainable AI compute.' }
        ],
        spec: {
            releaseDate: 'March 3, 2026',
            provider: 'Google DeepMind',
            type: 'Multimodal',
            status: 'Active',
            speed: 4,
            contextWindow: '1M Tokens',
            featureTiles: [
                { title: 'Daily Partner', desc: 'The most balanced model for your everyday productivity.' },
                { title: 'Multimodal Native', desc: 'See, hear, and speak with high fidelity and low latency.' }
            ]
        },
        explore: [
            { name: 'Gemini 3.1', category: 'text' },
            { name: 'Gemini 3.1 Pro', category: 'text' },
            { name: 'Nano Banana 2', category: 'image' },
            { name: 'Veo 3.1', category: 'video' }
        ]
    },
    'imagen-3': {
        id: 'imagen-3',
        title: 'Imagen 3 - High Quality Image Generation',
        metaDescription: 'Experience Google\'s highest quality text-to-image model. Imagen 3 delivers incredible detail and photorealism.',
        description: 'Imagen 3 is Google\'s highest quality text-to-image model, delivering incredible detail and photorealism with significantly improved prompt adherence. It excels at complex lighting, reflection mapping, and accurate text rendering within 3D scenes. Powered by SynthID for responsible watermarking, Imagen 3 masters every artistic style from oil paintings to hyper-realistic 8K photography.',
        logo: { src: '/gemini.svg', alt: 'Gemini Logo' },
        hero: {
            title: 'Imagen 3 \n\Photorealism Redefined',
            subtitle: 'Stunning visuals with simple prompts',
            footerLines: [
                'Leading the industry in photorealistic image synthesis.',
                'Exceptional prompt adherence and text rendering.'
            ]
        },
        bubble: {
            logoSrc: '/gemini.svg',
            title: 'Visual Excellence',
            desc: 'Google\'s highest quality text-to-image model. It delivers incredible detail, photorealism, and much better prompt adherence than before.'
        },
        models: [
            { name: 'Imagen 3', badge: 'Flagship', icon: '/gemini.svg' },
            { name: 'Imagen 3.1', badge: 'Advanced', icon: '/gemini.svg' }
        ],
        tips: [
            {
                prompt: "Prompt: A photorealistic portrait of an astronaut on a jungle planet. Reflections of exotic bioluminescent flora are visible in the visor.",
                title: "Extreme Detail",
                info: "Imagen 3 excels at complex lighting and reflections. Use detailed descriptions of environments for best results.",
                energy: "High Detail",
                energyPoints: [30, 35, 32, 38, 30, 34, 32, 40, 35, 30],
                bgColor: "#f8f9fa",
                textColor: "#000",
                headerCol: "rgba(66, 133, 244, 0.05)",
                videoSrc: "/cyberpunk-car.mp4",
                mediaType: 'video'
            },
            {
                prompt: "Prompt: A close up of a retro typewriter. The paper says 'The Era of Gemini'. Soft morning light.",
                title: "Text Rendering",
                info: "Leading the industry in accurate text rendering within complex 3D scenes.",
                energy: "Typography",
                energyPoints: [20, 25, 22, 28, 20, 24, 22, 30, 25, 20],
                bgColor: "#fff",
                textColor: "#000",
                headerCol: "rgba(0, 0, 0, 0.05)",
                videoSrc: "/see-old-sailor.mp4",
                mediaType: 'video'
            },
            {
                prompt: "Prompt: A blueprint of a futuristic city in neon blue ink on black paper.",
                title: "Style Adherence",
                info: "From blueprints to oil paintings, Imagen 3 follows style prompts with high fidelity.",
                energy: "Style Locked",
                energyPoints: [50, 60, 45, 75, 55, 65, 40, 80, 60, 70],
                bgColor: "#000",
                textColor: "#fff",
                headerCol: "rgba(255, 255, 255, 0.1)",
                videoSrc: "/cyberpunk-car.mp4",
                mediaType: 'video'
            },
            {
                prompt: "Code a gallery layout for displaying Imagen 3 AI art in 4K.",
                title: "Creative Panels",
                info: "Design beautiful galleries to showcase your high-resolution AI generations.",
                energy: "Design",
                energyPoints: [80, 85, 90, 88, 92, 95, 98, 100, 95, 98],
                bgColor: "#f1f3f4",
                textColor: "#000",
                headerCol: "rgba(66, 133, 244, 0.08)",
                codeSnippet: "const gallery = new ArtBoard({\n  layout: 'masonry',\n  resolution: '4k-ultra'\n});\n\ngallery.display(aiMasterpiece);",
                mediaType: 'code'
            }
        ],
        benefits: [
            { title: 'Extreme Detail', desc: 'Highest resolution and clarity for every pixel in your generation.' },
            { title: 'Better Adherence', desc: 'Understands complex prompts and spatial relationships more accurately.' },
            { title: 'Artistic Range', desc: 'From oil paintings to 8k photorealism, Imagen 3 masters every style.' },
            { title: 'Responsible AI', desc: 'Every image contains a SynthID watermark for secure and responsible usage.' },
            { title: 'Fast Iteration', desc: 'Generate multiple professional-grade creative variations in under 4 seconds.' }
        ],
        spec: {
            releaseDate: 'May 2024',
            provider: 'Google DeepMind',
            type: 'Text-to-Image',
            status: 'Active',
            speed: 5,
            featureTiles: [
                { title: 'Visual Frontier', desc: 'Our highest quality text-to-image model ever released.' },
                { title: 'Safety First', desc: 'Powered by SynthID for responsible digital watermarking.' }
            ]
        },
        explore: [
            { name: 'Imagen 3', category: 'image' },
            { name: 'Nano Banana 2', category: 'image' },
            { name: 'Veo 3.1', category: 'video' },
            { name: 'Gemini 3.1 Pro', category: 'text' }
        ]
    },
    'nano-banana-2': {
        id: 'nano-banana-2',
        title: 'Nano Banana 2 - Flash Speed, Studio Quality',
        metaDescription: 'Nano Banana 2 is the next step in AI image generation, offering 4K visual quality at accelerated speeds.',
        description: 'Nano Banana 2 accelerates visual creativity with studio-quality 4K rendering at blistering speeds. Powered by Gemini 3 reasoning, it understands spatial geometry, professional lighting, and intricate textures with hyper-realistic fidelity. This model offers unmatched flexibility for cinematic storyboarding, ultra-wide concept exploration, and concept-accurate artistic generation in under two seconds.',
        logo: { src: '/gemini.svg', alt: 'Gemini Logo' },
        hero: {
            title: 'Nano Banana 2 \n\nAccelerated Creativity',
            subtitle: 'Professional visual quality at Flash speeds',
            footerLines: [
                'Nano Banana 2 integrates Gemini 3 intelligence for better prompt adherence.',
                'Generate and edit 4K images in seconds.'
            ]
        },
        bubble: {
            logoSrc: '/gemini.svg',
            title: 'Visual Excellence',
            desc: 'Nano Banana 2 creates breathtaking 4K/2K visuals, now with real-time web knowledge to ensure every generated detail is contextually accurate.'
        },
        models: [
            { name: 'Nano Banana 2', badge: 'New', icon: '/gemini.svg' },
            { name: 'Nano Banana Pro', badge: 'Creative', icon: '/gemini.svg' },
            { name: 'Imagen 3', badge: 'Standard', icon: '/gemini.svg' }
        ],
        tips: [
            {
                prompt: "Prompt: Studio portrait of a futuristic cyborg with intricate gold plating and glowing crystalline skin. 4K, ray tracing, sharp focus.",
                title: "4K Studio Quality",
                info: "Nano Banana 2 excels at lighting and surface textures. Use 'ray tracing' or 'studio lighting' for professional results in under 2 seconds.",
                energy: "High Speed",
                energyPoints: [80, 85, 90, 95, 98, 100, 95, 90, 85, 80],
                bgColor: "#fff9e6",
                textColor: "#000",
                headerCol: "rgba(251, 192, 45, 0.1)",
                imageSrc: "/cyberpunk_city_frame_1771961920732.png",
                mediaType: 'image'
            },
            {
                prompt: "Prompt: A lush, bioluminescent underwater garden with floating jellyfish and vibrant coral reefs. 21:9 aspect ratio.",
                title: "Creative Flexibility",
                info: "With native support for any aspect ratio, Nano Banana 2 is perfect for cinematic backgrounds and ultra-wide creative explorations.",
                energy: "Vibrant",
                energyPoints: [40, 60, 80, 40, 60, 80, 40, 60, 80, 50],
                bgColor: "#e1f5fe",
                textColor: "#000",
                headerCol: "rgba(2, 136, 209, 0.1)",
                imageSrc: "/forest_creature_frame_1771961947745.png",
                mediaType: 'image'
            },
            {
                prompt: "Prompt: A macro shot of a single drop of water falling onto a calm violet lake. Ripples spread out in perfect concentric circles. Soft bioluminescent glow from below.",
                title: "Creative Geometry",
                info: "Nano Banana 2 understands spatial geometry better than any previous creative model.",
                energy: "Creative",
                energyPoints: [50, 80, 60, 90, 70, 85, 60, 95, 50, 90],
                bgColor: "#fffaf0",
                textColor: "#000",
                headerCol: "rgba(251, 188, 5, 0.08)",
                videoSrc: "/cyberpunk-car.mp4",
                mediaType: 'video'
            },
            {
                prompt: "Prompt: A hyper-detailed portrait of an elderly watchmaker. Individual dust motes are visible in the shaft of morning light. Brushed brass and weathered leather textures.",
                title: "Surface Texture",
                info: "Leading texture synthesis for difficult materials like skin, metal, and fabric.",
                energy: "High Fidelity",
                energyPoints: [20, 25, 22, 28, 20, 24, 22, 30, 25, 20],
                bgColor: "#f5f5f5",
                textColor: "#000",
                headerCol: "rgba(0, 0, 0, 0.05)",
                videoSrc: "/see-old-sailor.mp4",
                mediaType: 'video'
            }
        ],
        benefits: [
            { title: 'Flash Performance', desc: 'Accelerated processing for 4K/2K images, enabling near-instant creative feedback.' },
            { title: 'World Knowledge', desc: 'Integrates real-time information and search insights to create contextually accurate visuals.' },
            { title: 'Precise Text Rendering', desc: 'Direct control over embedded text, fonts, and styles for professional layouts.' },
            { title: 'Hyper-Realism', desc: 'Unprecedented lighting accuracy and texture mapping for human and robot skin.' },
            { title: 'Gemini 3 Guided', desc: 'Uses advanced reasoning to understand complex spatial prompts with infinite nuance.' }
        ],
        spec: {
            releaseDate: 'May 2025',
            provider: 'Google DeepMind',
            type: 'Image Generation',
            status: 'Active',
            speed: 4,
            featureTiles: [
                { title: 'Creative Soul', desc: 'The most artistically inclined model in the Google Frontier.' },
                { title: 'Spatial Expert', desc: 'Deep understanding of geometry, lighting, and composition.' }
            ]
        },
        explore: [
            { name: 'Nano Banana 2', category: 'image' },
            { name: 'Gemini 3.1 Pro', category: 'text' },
            { name: 'Veo 3.1', category: 'video' },
            { name: 'Gemini 3 Flash', category: 'text' },
            { name: 'Gemini 3.1', category: 'text' },
            { name: 'MusicLM', category: 'audio' }
        ]
    },
    'veo-3.1': {
        id: 'veo-3.1',
        title: 'Veo 3.1 - The Future of Cinema',
        metaDescription: 'Veo 3.1 is our most advanced cinematic video generation model. Create cinema-quality 1080p clips with realistic physics.',
        description: 'Veo 3.1 represents the next evolution in AI-driven cinematography, offering professional-grade video generation with unmatched realism and character consistency. It masters complex camera moves, cinematic lighting, and fluid dynamics, enabling creators to build deep narrative arcs with native synchronized audio. Veo 3.1 bridges the gap between simple text prompts and studio-quality 1080p filmmaking.',
        logo: { src: '/gemini.svg', alt: 'Gemini Logo' },
        hero: {
            title: 'Veo 3.1 \n\nCinematic Evolution',
            subtitle: 'Professional video generation at scale',
            footerLines: [
                'State-of-the-art cinematic lighting and movement.',
                'Native synchronized audio synthesis.'
            ]
        },
        bubble: {
            logoSrc: '/gemini.svg',
            title: 'Cinematic Flow',
            desc: 'Veo 3.1 brings your vision to life with unprecedented realism. It understands complex camera moves, professional framing, and realistic character consistency.'
        },
        models: [
            { name: 'Veo 3.1', badge: 'Active', icon: '/gemini.svg' },
            { name: 'Veo 3', badge: 'Standard', icon: '/gemini.svg' }
        ],
        tips: [
            {
                prompt: "Veo 3.1: Generate a high-speed car chase sequence through a rainy Tokyo night.",
                title: "Action Synthesis",
                info: "Veo 3.1 excels at high-motion, rapid-cut action sequences with photorealistic lighting.",
                energy: "Action Max",
                energyPoints: [90, 95, 92, 98, 90, 94, 92, 100, 95, 98],
                bgColor: "#000",
                textColor: "#fff",
                headerCol: "rgba(255, 255, 255, 0.1)",
                videoSrc: "/cyberpunk-car.mp4",
                mediaType: 'video'
            },
            {
                prompt: "Veo 3.1: A 3D render of a futuristic watch mechanisms with extreme lighting.",
                title: "Macro Photorealism",
                info: "Extreme close-ups with lens-accurate depth of field and refraction effects.",
                energy: "Macro Detail",
                energyPoints: [20, 25, 22, 28, 20, 24, 22, 30, 25, 20],
                bgColor: "#f5f5f5",
                textColor: "#000",
                headerCol: "rgba(0, 0, 0, 0.05)",
                videoSrc: "/see-old-sailor.mp4",
                mediaType: 'video'
            },
            {
                prompt: "Veo 3.1: A multi-shot storytelling sequence of a space pioneer landing on Mars.",
                title: "Storytelling",
                info: "Maintains character identity across multiple shots and complex narrative arcs.",
                energy: "Narrative",
                energyPoints: [40, 45, 42, 50, 40, 44, 42, 55, 45, 40],
                bgColor: "#fffaf0",
                textColor: "#000",
                headerCol: "rgba(251, 188, 5, 0.08)",
                videoSrc: "/cyberpunk-car.mp4",
                mediaType: 'video'
            },
            {
                prompt: "Code a video editor panel for scrubbing many Veo clips simultaneously.",
                title: "Creative Panels",
                info: "Design and code pro-grade creative tools with vibe coding efficiency.",
                energy: "Dev Tools",
                energyPoints: [80, 85, 90, 88, 92, 95, 98, 100, 95, 98],
                bgColor: "#000",
                textColor: "#fff",
                headerCol: "rgba(255, 255, 255, 0.1)",
                codeSnippet: "const editor = new VeoSuite({\n  preview: '8k-native',\n  timeline: 'non-destructive'\n});\n\neditor.scrub('sequence_01');",
                mediaType: 'code'
            }
        ],
        benefits: [
            { title: 'Multi-Shot Flow', desc: 'Generates cohesive sequences with seamless transitions between different shots.' },
            { title: 'Frame Control', desc: 'Specifies first and last frames to ensure exact storyboarding control.' },
            { title: 'True Realism', desc: 'Physically accurate lighting, fluid dynamics, and human movement.' },
            { title: 'Synced SFX', desc: 'Native audio generation with dialogue and ambient environmental noise.' },
            { title: '1080p Export', desc: 'Studio-ready resolution with professional color grading and high bitrates.' }
        ],
        spec: {
            releaseDate: 'October 14, 2025',
            provider: 'Google DeepMind',
            type: 'Cinematic Video',
            status: 'Preview',
            speed: 4,
            featureTiles: [
                { title: 'Action Legend', desc: 'Unmatched performance in high-speed, dynamic cinematography.' },
                { title: 'Identity Lock', desc: 'Keeps characters consistent through entire narrative arcs.' }
            ]
        },
        explore: [
            { name: 'Gemini 3.1 Pro', category: 'text', provider: 'Google' },
            { name: 'GPT-5.4', category: 'text', provider: 'OpenAI' },
            { name: 'Claude 4 Opus', category: 'text', provider: 'Anthropic' },
            { name: 'Sora 2 Pro', category: 'video', provider: 'OpenAI' },
            { name: 'Veo 3.1', category: 'video', provider: 'Google' },
            { name: 'Grok 3', category: 'text', provider: 'xAI' }
        ]
    },
    'veo-3': {
        id: 'veo-3',
        title: 'Veo 3 - Cinematic Video Generation',
        metaDescription: 'Veo 3 redefined AI video with cinema-grade 1080p outputs and realistic lighting.',
        description: 'Veo 3 transformed the landscape of AI video by introducing cinema-grade 1080p outputs with realistic physical lighting and fluid movement. It specializes in maintaining character identity and deep emotive expressions across long-form visual storytelling. With its deep integration into Vertex AI, Veo 3 serves as a foundational tool for professional filmmakers and creative directors seeking high-fidelity visual consistency.',
        logo: { src: '/gemini.svg', alt: 'Gemini Logo' },
        hero: {
            title: 'Veo 3 \n\nCinematic AI',
            subtitle: 'Studio-quality Video on demand',
            footerLines: [
                '1080p high-fidelity generation.',
                'Exceptional instruction following for camera moves.'
            ]
        },
        bubble: {
            logoSrc: '/gemini.svg',
            title: 'Visual Logic',
            desc: 'Veo 3 creates consistent cinematic worlds. From dialogue to sound effects, it generates accurate and inspiring storytelling tools.'
        },
        models: [
            { name: 'Veo 3', badge: 'Active', icon: '/gemini.svg' },
            { name: 'Veo 2.5', badge: 'Legacy', icon: '/gemini.svg' }
        ],
        tips: [
            {
                prompt: "Prompt: Close up of an old sailor telling a story by a fireplace. Emotive facial expressions, warm firelight.",
                title: "Character Consistency",
                info: "Focus on human emotion. Veo 3 maintains character features and micro-expressions throughout the scene.",
                energy: "Cinematic",
                energyPoints: [20, 25, 30, 25, 35, 40, 30, 20, 15, 10],
                bgColor: "#2e1a0b",
                textColor: "#fff",
                headerCol: "rgba(255, 140, 0, 0.1)",
                videoSrc: "/see-old-sailor.mp4",
                mediaType: 'video'
            },
            {
                prompt: "Prompt: A macro shot of a single drop of water falling onto a calm violet lake. Ripples spread out in perfect concentric circles. Soft bioluminescent glow from below.",
                title: "Creative Geometry",
                info: "Nano Banana 2 understands spatial geometry better than any previous creative model.",
                energy: "Creative",
                energyPoints: [50, 80, 60, 90, 70, 85, 60, 95, 50, 90],
                bgColor: "#fffaf0",
                textColor: "#000",
                headerCol: "rgba(251, 188, 5, 0.08)",
                videoSrc: "/cyberpunk-car.mp4",
                mediaType: 'video'
            },
            {
                prompt: "Prompt: A hyper-detailed portrait of an elderly watchmaker. Individual dust motes are visible in the shaft of morning light. Brushed brass and weathered leather textures.",
                title: "Surface Texture",
                info: "Leading texture synthesis for difficult materials like skin, metal, and fabric.",
                energy: "High Fidelity",
                energyPoints: [20, 25, 22, 28, 20, 24, 22, 30, 25, 20],
                bgColor: "#f5f5f5",
                textColor: "#000",
                headerCol: "rgba(0, 0, 0, 0.05)",
                videoSrc: "/see-old-sailor.mp4",
                mediaType: 'video'
            },
            {
                prompt: "Show me a conceptual UI design for a space-travel booking app.",
                title: "Design Intuition",
                info: "Nano Banana can prototype layout designs with incredible aesthetic intuition.",
                energy: "UI Design",
                energyPoints: [80, 85, 90, 88, 92, 95, 98, 100, 95, 98],
                bgColor: "#000",
                textColor: "#fff",
                headerCol: "rgba(255, 255, 255, 0.1)",
                codeSnippet: "const UI = new DesignSystem({\n  palette: 'cosmic-dark',\n  grid: 'fibonacci-scaled'\n});\n\nUI.render('hero-section');",
                mediaType: 'code'
            }
        ],
        benefits: [
            { title: '1-Minute Length', desc: 'Generate continuous cinema-grade video clips exceeding 60 seconds.' },
            { title: 'Character Depth', desc: 'Highly consistent character rendering for long-form visual storytelling.' },
            { title: 'Cinematic Lighting', desc: 'Breathtaking 4K rendering of complex light interactions and physics.' },
            { title: 'Sound Architecture', desc: 'Native generation of dialogue, sound effects, and ambient noise.' },
            { title: 'Vertex AI Integration', desc: 'Easily integrate video generation into professional enterprise workflows.' }
        ],
        spec: {
            releaseDate: 'May 2025',
            provider: 'Google DeepMind',
            type: 'Video Generation',
            status: 'Active',
            speed: 3,
            featureTiles: [
                { title: 'Creative Soul', desc: 'The most artistically inclined model in the Google Frontier.' },
                { title: 'Spatial Expert', desc: 'Deep understanding of geometry, lighting, and composition.' }
            ]
        },
        explore: [
            { name: 'Gemini 3.1 Pro', category: 'text', provider: 'Google' },
            { name: 'GPT-5.4', category: 'text', provider: 'OpenAI' },
            { name: 'Claude 4 Opus', category: 'text', provider: 'Anthropic' },
            { name: 'Sora 2 Pro', category: 'video', provider: 'OpenAI' },
            { name: 'Veo 3.1', category: 'video', provider: 'Google' },
            { name: 'Grok 3', category: 'text', provider: 'xAI' }
        ]
    }
};
