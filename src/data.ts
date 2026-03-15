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
    mediaType: 'video' | 'image' | 'code' | 'text';
    videoSrc?: string;
    imageSrc?: string;
    codeSnippet?: string;
    codeFiles?: { name: string, content: string }[];
}

export interface BenefitInfo {
    title: string;
    desc: string;
}

export interface ModelSpec {
    releaseDate: string;
    provider: string;
    type: string;
    status: string;
    speed: number;
    contextWindow?: string;
    featureTiles: { title: string; desc: string }[];
}

export interface ExploreModel {
    name: string;
    category: 'image' | 'video' | 'text' | 'audio';
    provider: string;
}

export interface AIConfig {
    id: string;
    title: string;
    metaDescription: string;
    canonical: string;
    description: string;
    specIntro: string;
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

export const ALL_EXPLORE_MODELS: ExploreModel[] = [
    // Google
    { name: 'Gemini 3.1 Pro', category: 'text', provider: 'Google' },
    { name: 'Gemini 3.0 Pro', category: 'text', provider: 'Google' },
    { name: 'Gemini 3.0 Flash', category: 'text', provider: 'Google' },
    { name: 'Gemini 2.5 Pro', category: 'text', provider: 'Google' },
    { name: 'Gemini 2.5 Flash', category: 'text', provider: 'Google' },
    { name: 'Veo 3.1 Fast', category: 'video', provider: 'Google' },
    { name: 'Veo 3.0 Standard', category: 'video', provider: 'Google' },
    { name: 'Nano Banana 2', category: 'image', provider: 'Google' },
    { name: 'Nano Banana', category: 'image', provider: 'Google' },
    { name: 'Nano Banana Pro', category: 'image', provider: 'Google' },
    { name: 'Nano Banana MAX', category: 'image', provider: 'Google' },
    
    // OpenAI
    { name: 'GPT-5.4', category: 'text', provider: 'OpenAI' },
    { name: 'GPT-5.1', category: 'text', provider: 'OpenAI' },
    { name: 'GPT Image 1.5', category: 'image', provider: 'OpenAI' },
    { name: 'GPT Image 1', category: 'image', provider: 'OpenAI' },
    { name: 'GPT Image 1 Mini', category: 'image', provider: 'OpenAI' },
    { name: 'Sora 2 Pro', category: 'video', provider: 'OpenAI' },
    { name: 'Sora 2', category: 'video', provider: 'OpenAI' },
    { name: 'DALL·E 3', category: 'image', provider: 'OpenAI' },
    
    // Bytedance
    { name: 'Jimeng T2V', category: 'video', provider: 'Bytedance' },
    { name: 'Jimeng I2V', category: 'video', provider: 'Bytedance' },
    { name: 'Doubao T2I', category: 'image', provider: 'Bytedance' },
    { name: 'Seedance 1.5 Pro', category: 'video', provider: 'Bytedance' },
    { name: 'Seedance 1.0 Pro', category: 'video', provider: 'Bytedance' },
    { name: 'Seedance 1.0 Pro Fast', category: 'video', provider: 'Bytedance' },
    { name: 'Seedance Lite I2V', category: 'video', provider: 'Bytedance' },
    { name: 'Seedance Lite T2V', category: 'video', provider: 'Bytedance' },
    { name: 'Seedance 2.0', category: 'video', provider: 'Bytedance' },
    { name: 'Seedream 5.0 Lite', category: 'image', provider: 'Bytedance' },
    { name: 'Seedream 4.5', category: 'image', provider: 'Bytedance' },
    { name: 'Seedream 4.0', category: 'image', provider: 'Bytedance' },
    { name: 'Seedream 3.0', category: 'image', provider: 'Bytedance' },
    
    // xAI
    { name: 'Grok 4.1 Fast', category: 'text', provider: 'xAI' },
    { name: 'Grok 4.1 Fast NR', category: 'text', provider: 'xAI' },
    { name: 'Grok 4 Fast', category: 'text', provider: 'xAI' },
    { name: 'Grok Imagine Pro', category: 'image', provider: 'xAI' },
    { name: 'Grok Imagine', category: 'image', provider: 'xAI' },
    { name: 'Grok 2 Image', category: 'image', provider: 'xAI' },
    { name: 'Grok Video', category: 'video', provider: 'xAI' },
    
    // Anthropic
    { name: 'Claude 3.5 Sonnet', category: 'text', provider: 'Anthropic' },
    { name: 'Claude 3 Opus', category: 'text', provider: 'Anthropic' },
    
    // Alibaba
    { name: 'Qwen 3 Max', category: 'text', provider: 'Alibaba' },
    { name: 'Qwen Plus', category: 'text', provider: 'Alibaba' },
    { name: 'Qwen Flash', category: 'text', provider: 'Alibaba' },
    { name: 'Wan 2.6 T2V', category: 'video', provider: 'Alibaba' },
    { name: 'Wan 2.5 T2V', category: 'video', provider: 'Alibaba' },
    { name: 'Wan 2.2 T2V Plus', category: 'video', provider: 'Alibaba' },
    { name: 'Wan 2.1 T2V Plus', category: 'video', provider: 'Alibaba' },
    { name: 'Wan 2.1 T2V Turbo', category: 'video', provider: 'Alibaba' },
    { name: 'Wan 2.6 I2V', category: 'video', provider: 'Alibaba' },
    { name: 'Wan 2.6 I2V Flash', category: 'video', provider: 'Alibaba' },
    { name: 'Wan 2.5 I2V', category: 'video', provider: 'Alibaba' },
    { name: 'Wan 2.2 I2V Plus', category: 'video', provider: 'Alibaba' },
    { name: 'Wan 2.2 I2V Flash', category: 'video', provider: 'Alibaba' },
    { name: 'Wan 2.1 I2V Turbo', category: 'video', provider: 'Alibaba' },
    { name: 'Wan 2.2 KF2V', category: 'video', provider: 'Alibaba' },
    { name: 'Wan 2.6 T2I', category: 'image', provider: 'Alibaba' },
    { name: 'Wan 2.5 T2I', category: 'image', provider: 'Alibaba' },
    { name: 'Wan 2.2 T2I Plus', category: 'image', provider: 'Alibaba' },
    { name: 'Wan 2.5 Image Edit', category: 'image', provider: 'Alibaba' },
    
    // Kimi
    { name: 'Kimi K2 Thinking', category: 'text', provider: 'Kimi' },
    { name: 'Kimi K2', category: 'text', provider: 'Kimi' },
    
    // DeepSeek
    { name: 'DeepSeek V3.2', category: 'text', provider: 'DeepSeek' },
    { name: 'DeepSeek V3.1', category: 'text', provider: 'DeepSeek' },
    
    // Kling
    { name: 'Kling 3.0 Pro', category: 'video', provider: 'Kling' },
    { name: 'Kling V2.6', category: 'video', provider: 'Kling' },
    { name: 'Kling V2.5 Turbo', category: 'video', provider: 'Kling' },
    { name: 'Kling V2.1 Master', category: 'video', provider: 'Kling' },
    { name: 'Kling V2.0 Master', category: 'video', provider: 'Kling' },
    { name: 'Kling V1.6', category: 'video', provider: 'Kling' },
    { name: 'Kling V1.0', category: 'video', provider: 'Kling' },
    { name: 'Kling 3', category: 'image', provider: 'Kling' },
    
    // Hailuo
    { name: 'Hailuo 2.3', category: 'video', provider: 'Hailuo' },
    { name: 'Hailuo 2.3 Fast', category: 'video', provider: 'Hailuo' },
    { name: 'Hailuo O2', category: 'video', provider: 'Hailuo' },
    { name: 'Hailuo S2V', category: 'video', provider: 'Hailuo' },
    { name: 'MiniMax Image-01', category: 'image', provider: 'Hailuo' },
    
    // Zhipu
    { name: 'Z-Image Turbo', category: 'image', provider: 'Zhipu' },
    
    // Flux
    { name: 'FLUX.2 Pro', category: 'image', provider: 'Flux' },
    { name: 'FLUX.2 Max', category: 'image', provider: 'Flux' },
    { name: 'FLUX.2 Flex', category: 'image', provider: 'Flux' },
    { name: 'FLUX.2 Klein 9B', category: 'image', provider: 'Flux' },
    { name: 'FLUX.2 Klein 4B', category: 'image', provider: 'Flux' },
    { name: 'FLUX 1.1 Pro Ultra', category: 'image', provider: 'Flux' },
    { name: 'FLUX 1.1 Pro', category: 'image', provider: 'Flux' },
    { name: 'FLUX 1.1 Pro Raw', category: 'image', provider: 'Flux' },
    { name: 'FLUX Kontext Pro', category: 'image', provider: 'Flux' },
    { name: 'FLUX Kontext Max', category: 'image', provider: 'Flux' },
    
    // FOTOcore AI
    { name: 'FOTOcore 4.0 Ultra', category: 'image', provider: 'FOTOcore' },
    { name: 'FOTOcore 4.0', category: 'image', provider: 'FOTOcore' },
    { name: 'FOTOcore 4.0 Fast', category: 'image', provider: 'FOTOcore' },
    { name: 'FOTOcore 3.0 HD', category: 'image', provider: 'FOTOcore' },
    { name: 'FOTOcore 3.0 Fast', category: 'image', provider: 'FOTOcore' },
    { name: 'FOTOhub AI Photo', category: 'image', provider: 'FOTOcore' }
];

export const PAGES_DATA: Record<string, AIConfig> = {
    'nano-banana-2': {
        id: 'nano-banana-2',
        title: 'Nano Banana 2 - Google DeepMind state-of-the-art Image Generation',
        metaDescription: 'Discover Nano Banana 2 by Google DeepMind. Lightning-fast image generation with Pro-level reasoning.',
        canonical: 'https://fotohub.app/nano-banana-2',
        description: 'Nano Banana 2 (Gemini 3.1 Flash Image) represents the pinnacle of high-speed visual intelligence, seamlessly merging the advanced reasoning of Google DeepMind\'s Pro models with the lightning-fast efficiency of the Flash architecture. This state-of-the-art model is designed for rapid iteration, allowing creators to move from concept to photorealistic output in milliseconds without sacrificing visual quality. By leveraging Google\'s massive real-world knowledge base, Nano Banana 2 provides unprecedented factual accuracy in generated imagery.',
        specIntro: 'The technical architecture of Nano Banana 2 is built upon the Gemini 3.1 Flash backbone, optimized for low-latency visual synthesis. It features a novel \"Grounding Layer\" that integrates real-time information to ensure subjects are rendered with high factual fidelity.',
        logo: { src: '/google-logo.svg', alt: 'Google Logo' },
        hero: {
            title: 'Nano Banana 2 \n\nFlash Speed',
            subtitle: 'Pro Intelligence Meets Lightning-Fast Speed',
            footerLines: ['Google\'s latest model for rapid image generation.', 'Production-ready 4K specs with integrated search-grounding.']
        },
        bubble: {
            logoSrc: '/google-logo.svg',
            title: 'Flash Intelligence',
            desc: 'Nano Banana 2 brings advanced world knowledge to the high-speed Flash architecture. It allows for rapid edits and seamless iteration, making professional creative controls accessible to everyone.'
        },
        models: [
            { name: 'Nano Banana 2', badge: 'Fast', icon: '/google-logo.svg' },
            { name: 'Nano Banana Pro', badge: 'Pro', icon: '/google-logo.svg' }
        ],
        tips: [
            {
                prompt: "Photography of a DIY infographic explaining the water cycle.",
                title: "Precision Text",
                info: "Nano Banana 2 excels at generating accurate, legible text and complex data visualizations.",
                energy: "Flash Logic",
                energyPoints: [80, 85, 90, 95, 100, 95, 90, 85, 80, 75],
                bgColor: "#ffffff",
                textColor: "#000",
                headerCol: "rgba(0,0,0,0.05)",
                mediaType: 'image'
            }
        ],
        benefits: [
            { title: 'Rapid Edits', desc: 'Accelerated processing for 4K/2K images, enabling near-instant creative feedback.' },
            { title: 'Search Grounding', desc: 'Powered by real-time information from Google Search for factual fidelity.' }
        ],
        spec: {
            releaseDate: '2025', provider: 'Google', type: 'Image Model', status: 'Active', speed: 5, contextWindow: 'Flash Architecture',
            featureTiles: [{ title: '4K Ready', desc: 'Generate high-resolution assets for professional print and digital media.' }, { title: 'Subject Logic', desc: 'Maintains character likeness across multiple generation sessions.' }]
        },
        explore: ALL_EXPLORE_MODELS
    },
    'gemini-3-1-pro': {
        id: 'gemini-3-1-pro',
        title: 'Gemini 3.1 Pro - Google Frontier AI Reasoning',
        metaDescription: 'Discover Gemini 3.1 Pro by Google, the powerhouse for software engineering.',
        canonical: 'https://fotohub.app/gemini-3-1-pro',
        description: 'Gemini 3.1 Pro is Google\'s most sophisticated reasoning model, specifically engineered to power the next generation of agentic workflows and software engineering tasks. Built on a refined multimodal architecture, it excels at managing complex, multi-step reasoning loops with a focus on tool utilization and high-precision instruction following.',
        specIntro: 'Gemini 3.1 Pro leverages a proprietary Mixture-of-Experts (MoE) architecture that has been fine-tuned for high-fidelity reasoning and tool-calling accuracy.',
        logo: { src: '/gemini.svg', alt: 'Gemini Logo' },
        hero: {
            title: 'Gemini 3.1 Pro \n\nThe Reasoning Frontier',
            subtitle: 'Software engineering & agentic excellence',
            footerLines: ['Optimized for tool utilization.', '1 million token context window.']
        },
        bubble: {
            logoSrc: '/gemini.svg',
            title: 'Pro-Grade Logic',
            desc: 'A smarter model designed for complex problem-solving and dependable software engineering tasks.'
        },
        models: [{ name: 'Gemini 3.1 Pro', badge: 'Frontier', icon: '/gemini.svg' }],
        tips: [{
            prompt: "Analyze this entire codebase and identify potential race conditions.",
            title: "Deep Analysis",
            info: "Gemini 3.1 Pro can ingest 1M+ tokens for comprehensive security audits.",
            energy: "Deep Analytical",
            energyPoints: [50, 52, 55, 60, 65, 70, 75, 80, 85, 90],
            bgColor: "#f8f9fa",
            textColor: "#000",
            headerCol: "rgba(66, 133, 244, 0.05)",
            mediaType: 'code'
        }],
        benefits: [{ title: 'SWE-Bench Leader', desc: 'Specifically optimized for professional software engineering and debugging.' }, { title: 'Long Context', desc: 'Retains deep context over 1M tokens for unprecedented project-wide coherence.' }],
        spec: {
            releaseDate: '2026', provider: 'Google', type: 'Reasoning / Agentic', status: 'Active', speed: 4, contextWindow: '1M Tokens',
            featureTiles: [{ title: 'Coding Leader', desc: 'Our best model for complex software engineering.' }, { title: 'Agentic Core', desc: 'Powers autonomous workflows with high instruction fidelity.' }]
        },
        explore: ALL_EXPLORE_MODELS
    },
    'veo-3-1': {
        id: 'veo-3-1',
        title: 'Veo 3.1 - Google Cinematic Video Generation',
        metaDescription: 'Experience Veo 3.1, Google\'s most capable video generation model.',
        canonical: 'https://fotohub.app/veo-3-1',
        description: 'Veo 3.1 represents a breakthrough in cinematic AI, capable of generating ultra-realistic 1080p video with deep understanding of cinematography.',
        specIntro: 'Built on a massive video-native transformer, Veo 3.1 processes temporal and spatial information simultaneously.',
        logo: { src: '/gemini.svg', alt: 'Veo Logo' },
        hero: {
            title: 'Veo 3.1 \n\nCinematic Vision',
            subtitle: 'Professional Video Generation by Google',
            footerLines: ['1080p photorealistic video synthesis.', 'Advanced control over camera and lighting.']
        },
        bubble: { logoSrc: '/google-logo.svg', title: 'Video Native', desc: 'Veo 3.1 understands the language of cinema, allowing you to direct scenes with specific instructions.' },
        models: [{ name: 'Veo 3.1 Fast', badge: 'NEW', icon: '/gemini.svg' }],
        tips: [{
            prompt: "Cinematic shot of a sunset over Mars, extreme detail.",
            title: "Cinematic Synthesis",
            info: "Veo 3.1 creates high-fidelity scenes with professional lighting.",
            energy: "Render Max",
            energyPoints: [40, 60, 80, 100, 90, 70, 50],
            bgColor: "#000",
            textColor: "#fff",
            headerCol: "rgba(255,255,255,0.1)",
            mediaType: 'video',
            videoSrc: "/veo-3.1/cyberpunk-car.mp4"
        }],
        benefits: [{ title: 'Creative Control', desc: 'Direct every aspect of your scene, from camera movement to emotional tone.' }, { title: 'Temporal Fidelity', desc: 'Maintains perfect subject and detail consistency across every frame.' }],
        spec: {
            releaseDate: '2025', provider: 'Google', type: 'Video Diffusion', status: 'Active', speed: 4,
            featureTiles: [{ title: '1080p Master', desc: 'High-definition output ready for professional creative workflows.' }, { title: 'Physics Engine', desc: 'Deep understanding of how light and matter interact.' }]
        },
        explore: ALL_EXPLORE_MODELS
    },
    'sora-2-pro': {
        id: 'sora-2-pro',
        title: 'Sora 2 Pro - OpenAI Frontier World Simulator',
        metaDescription: 'Experience Sora 2 Pro by OpenAI. The world simulator for cinematic sequences.',
        canonical: 'https://fotohub.app/sora-2-pro',
        description: 'Sora 2 Pro is OpenAI\'s most advanced video engine. It acts as a world simulator, understanding the physical properties of objects and their interactions in 3D space.',
        specIntro: 'Sora 2 Pro utilizes a massive latent diffusion transformer architecture trained on professional datasets.',
        logo: { src: '/openai.svg', alt: 'Sora Logo' },
        hero: {
            title: 'Sora 2 Pro \n\nWorld Simulator',
            subtitle: 'OpenAI\'s Professional Video Engine',
            footerLines: ['Physically accurate world simulation.', 'Highest fidelity video generation.']
        },
        bubble: { logoSrc: '/openai.svg', title: 'Visual Physics', desc: 'Sora 2 Pro simulates world physics, ensuring that motion and collisions appear natural.' },
        models: [{ name: 'Sora 2 Pro', badge: 'PRO', icon: '/openai.svg' }],
        tips: [{
            prompt: "Professional cinematic drone shot of a coastline.",
            title: "Frontier Video",
            info: "Sora 2 Pro achieves unparalleled realism in complex landscape captures.",
            energy: "Compute Max",
            energyPoints: [20, 40, 60, 80, 100, 100, 80],
            bgColor: "#000",
            textColor: "#fff",
            headerCol: "rgba(255,255,255,0.1)",
            mediaType: 'video',
            videoSrc: "/sora-2/Vikings Go To War.mp4"
        }],
        benefits: [{ title: 'World Simulation', desc: 'A model that understands 3D space and how objects move within it.' }, { title: 'Extended Duration', desc: 'Capable of generating long, coherent sequences.' }],
        spec: {
            releaseDate: '2026', provider: 'OpenAI', type: 'World Simulator', status: 'Active', speed: 3,
            featureTiles: [{ title: 'Physics Expert', desc: 'Accurate simulation of gravity and light.' }, { title: 'High Res', desc: 'Studio-quality resolution for professional film.' }]
        },
        explore: ALL_EXPLORE_MODELS
    },
    'gpt-5-4': {
        id: 'gpt-5-4',
        title: 'GPT-5.4 - OpenAI Flagship Agentic AI',
        metaDescription: 'Experience GPT-5.4 by OpenAI, featuring PhD-level reasoning.',
        canonical: 'https://fotohub.app/gpt-5-4',
        description: 'GPT-5.4 represents the ultimate milestone in OpenAI\'s mission. It is a multimodal agentic system designed to solve complex challenges with native Computer Use capabilities.',
        specIntro: 'The GPT-5.4 architecture introduces a hierarchical agentic layer that allows the model to manage sub-processes.',
        logo: { src: '/openai.svg', alt: 'OpenAI Logo' },
        hero: {
            title: 'GPT-5.4 \n\nBeyond Intelligence',
            subtitle: 'Native Computer Use & Reasoning',
            footerLines: ['State-of-the-art 2 million token window.', 'Integrated Chain-of-Thought.']
        },
        bubble: { logoSrc: '/openai.svg', title: 'OpenAI Frontier', desc: 'GPT-5.4 is the apex of agentic reasoning, a model designed to see, hear, and act with precision.' },
        models: [{ name: 'GPT-5.4', badge: 'Flagship', icon: '/openai.svg' }],
        tips: [{
            prompt: "Build a high-end Landing Page for a fintech startup.",
            title: "Project Synthesis",
            info: "GPT-5.4 architectures entire ready-to-deploy websites in seconds.",
            energy: "Production Ready",
            energyPoints: [95, 98, 99, 97, 96, 98, 100, 99, 97, 98],
            bgColor: "#0d1117",
            textColor: "#fff",
            headerCol: "#fff",
            mediaType: 'code'
        }],
        benefits: [{ title: 'Computer Use', desc: 'Directly controls computer interfaces to perform multi-app workflows.' }, { title: '2M Context', desc: 'Ingest entire codebases without losing track of details.' }],
        spec: {
            releaseDate: '2026', provider: 'OpenAI', type: 'Agentic / Multimodal', status: 'Active', speed: 5, contextWindow: '2M Tokens',
            featureTiles: [{ title: 'AGI-Ready', desc: 'Human-level performance across all planning benchmarks.' }, { title: 'Audit Trail', desc: 'Transparent reasoning paths for every decision.' }]
        },
        explore: ALL_EXPLORE_MODELS
    },
    'gpt-image-1.5': {
        id: 'gpt-image-1.5',
        title: 'GPT-Image 1.5 - Next-Gen Visual Editing',
        metaDescription: 'GPT-Image 1.5 combines generative power with pixel-perfect control.',
        canonical: 'https://fotohub.app/gpt-image-1.5',
        description: 'GPT-Image 1.5 is OpenAI\'s specialized model for professional visual workflows, offering layer-aware editing and native vector support.',
        specIntro: 'GPT-Image 1.5 understands industry terms like \"kerning\" and \"rule of thirds\", allowing creators to manipulate pixels with natural language.',
        logo: { src: '/openai.svg', alt: 'OpenAI Logo' },
        hero: {
            title: 'GPT-Image 1.5 \n\nDesign Reinvented',
            subtitle: 'Professional Pixel Control & Layer-Aware Editing',
            footerLines: ['Native support for professional formats.', 'Surgical precision in texture manipulation.']
        },
        bubble: { logoSrc: '/openai.svg', title: 'Visual Logic', desc: 'GPT-Image 1.5 understands the structure of design, from layers to vectors.' },
        models: [{ name: 'GPT-Image 1.5', badge: 'Design', icon: '/openai.svg' }],
        tips: [{
            prompt: "Change the lighting in this product shot to a sunset vibe.",
            title: "Surgical Editing",
            info: "GPT-Image 1.5 performs image manipulations while maintaining structural consistency.",
            energy: "Professional",
            energyPoints: [40, 50, 60, 70, 80, 90, 80, 70, 60, 50],
            bgColor: "#fcfcfc",
            textColor: "#000",
            headerCol: "rgba(0,0,0,0.05)",
            mediaType: 'image',
            imageSrc: "/public/gpt-image-1.5/chatgpt-images-quality-1.webp"
        }],
        benefits: [{ title: 'Layer-Aware', desc: 'Edits specific parts of an image without affecting the composition.' }, { title: 'Vector Native', desc: 'Generates and manipulates scalable vector graphics.' }],
        spec: {
            releaseDate: '2026', provider: 'OpenAI', type: 'Visual Editing', status: 'Active', speed: 5,
            featureTiles: [{ title: 'Studio Ready', desc: 'Built to integrate into professional creative software.' }, { title: 'Precision First', desc: 'Every pixel is under your command.' }]
        },
        explore: ALL_EXPLORE_MODELS
    },
    'kimi-k2': {
        id: 'kimi-k2',
        title: 'Kimi K2 - Moonshot AI Deep Reasoning',
        metaDescription: 'Explore Kimi K2 and K2 Thinking. Advanced reasoning models from Moonshot AI.',
        canonical: 'https://fotohub.app/kimi-k2',
        description: 'Kimi K2 is Moonshot AI\'s latest breakthrough, featuring enhanced reasoning capabilities and a focus on deep logical consistency over millions of characters.',
        specIntro: 'Moonshot AI specializes in long-context models that maintain high precision over millions of characters.',
        logo: { src: '/kimi.svg', alt: 'Kimi Logo' },
        hero: { title: 'Kimi K2 \n\nThinking', subtitle: 'Fast · Efficient · Deep Reasoning', footerLines: ['Moonshot\'s frontier reasoning model.', 'Industry leader in long-context precision.'] },
        bubble: { logoSrc: '/kimi.svg', title: 'Long-Context', desc: 'Kimi K2 excels at maintaining logical threads across vast datasets, making it ideal for legal and scientific analysis.' },
        models: [{ name: 'Kimi K2 Thinking', badge: 'THINK', icon: '/kimi.svg' }, { name: 'Kimi K2', badge: 'Fast', icon: '/kimi.svg' }],
        tips: [{ prompt: "Compare these three scientific papers.", title: "Research Logic", info: "High-precision analysis of contradictory evidence.", energy: "Logic", energyPoints: [70, 80, 90, 100, 95], bgColor: "#ffffff", textColor: "#000", headerCol: "rgba(0,0,0,0.05)", mediaType: 'text' }],
        benefits: [{ title: 'Scientific Expert', desc: 'Optimized for academic research and dense document analysis.' }, { title: 'Efficient Depth', desc: 'Fast responses without sacrificing reasoning quality.' }],
        spec: { releaseDate: '2025', provider: 'Kimi', type: 'Reasoning LLM', status: 'Active', speed: 4, contextWindow: '1M Tokens', featureTiles: [{ title: 'Memory King', desc: 'Maintains focus over millions of characters of input.' }, { title: 'Context Pro', desc: 'Best-in-class retrieval from massive document sets.' }] },
        explore: ALL_EXPLORE_MODELS
    },
    'deepseek-v3': {
        id: 'deepseek-v3',
        title: 'DeepSeek V3.2 - Open SOTA Efficiency',
        metaDescription: 'Discover DeepSeek V3.2. State-of-the-art open models with unmatched efficiency.',
        canonical: 'https://fotohub.app/deepseek-v3',
        description: 'DeepSeek V3.2 is the latest flagship in the DeepSeek family, offering SOTA performance in coding and mathematics while maintaining efficiency.',
        specIntro: 'DeepSeek models are known for their strong mathematical foundations and open-source accessibility.',
        logo: { src: '/deepseek.svg', alt: 'DeepSeek Logo' },
        hero: { title: 'DeepSeek \n\nV3.2 Latest', subtitle: 'Efficient · Math Expert · Open', footerLines: ['The world\'s most efficient open model.', 'Leading benchmarks in coding and reasoning.'] },
        bubble: { logoSrc: '/deepseek.svg', title: 'Math & Code', desc: 'DeepSeek V3.2 dominates mathematical benchmarks and is a favorite among autonomous developers.' },
        models: [{ name: 'DeepSeek V3.2', badge: 'LATEST', icon: '/deepseek.svg' }, { name: 'DeepSeek V3.1', badge: 'Standard', icon: '/deepseek.svg' }],
        tips: [{ prompt: "Solve this complex differential equation.", title: "Math SOTA", info: "DeepSeek is specialized in higher mathematics and logical proofs.", energy: "Math Max", energyPoints: [85, 90, 95, 100, 95], bgColor: "#ffffff", textColor: "#000", headerCol: "rgba(0,0,0,0.05)", mediaType: 'code' }],
        benefits: [{ title: 'Efficiency Leader', desc: 'Highest performance-to-cost ratio in the entire industry.' }, { title: 'Open Excellence', desc: 'Proving that open weights models can match proprietary giants.' }],
        spec: { releaseDate: '2025', provider: 'DeepSeek', type: 'Reasoning LLM', status: 'Active', speed: 5, contextWindow: '512K Tokens', featureTiles: [{ title: 'Math Champ', desc: 'SOTA performance on global mathematical benchmarks.' }, { title: 'Open Weights', desc: 'Bringing frontier intelligence to the global community.' }] },
        explore: ALL_EXPLORE_MODELS
    }
};
