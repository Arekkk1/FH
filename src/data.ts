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
    codeFiles?: { name: string, content: string }[]; // Support for multiple files
    mediaType: 'video' | 'image' | 'code' | 'text';
}

export interface BenefitInfo {
    title: string;
    desc: string;
}

export interface ExploreModel {
    name: string;
    category: 'image' | 'video' | 'text' | 'audio';
    provider: 'Google' | 'OpenAI' | 'Anthropic' | 'Bytedance' | 'xAI' | 'Alibaba' | 'Kling' | 'Flux';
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
    canonical: string;
    ogTitle?: string;
    ogDescription?: string;
    description: string; // Long description for Section 5 Left (~100+ words)
    specIntro: string; // Long description for Section 5 Right (~80+ words)
    logo: { src: string; alt: string };
    hero: {
        title: string;
        subtitle: string;
        footerLines: string[];
    };
    bubble: {
        logoSrc: string;
        title: string;
        desc: string; // Long description for Section 2 (~50+ words)
    };
    models: ModelInfo[];
    tips: TipVariation[];
    benefits: BenefitInfo[]; // Min 50 words each for SEO
    spec: ModelSpec;
    explore: ExploreModel[];
}

export const PAGES_DATA: Record<string, AIConfig> = {
    'nano-banana-2': {
        id: 'nano-banana-2',
        title: 'Nano Banana 2 - Google DeepMind state-of-the-art Image Generation',
        metaDescription: 'Discover Nano Banana 2 by Google DeepMind. Lightning-fast image generation with Pro-level capabilities, subject consistency, and 4K production-ready specs.',
        canonical: 'https://fotohub.app/nano-banana-2',
        ogTitle: 'Nano Banana 2: Pro Intelligence at Flash Speed',
        ogDescription: 'Experience Google\'s newest image model. High-speed reasoning, precise text rendering, and incredible subject consistency.',
        description: 'Nano Banana 2 (Gemini 3.1 Flash Image) represents the pinnacle of high-speed visual intelligence, seamlessly merging the advanced reasoning of Google DeepMind\'s Pro models with the lightning-fast efficiency of the Flash architecture. This state-of-the-art model is designed for rapid iteration, allowing creators to move from concept to photorealistic output in milliseconds without sacrificing visual quality. By leveraging Google\'s massive real-world knowledge base and real-time search grounding, Nano Banana 2 provides unprecedented factual accuracy in generated imagery. Whether you are building complex marketing infographics, storyboarding with up to five consistent characters, or generating production-ready 4K widescreen backdrops, Nano Banana 2 offers the surgical precision and creative control needed for modern professional workflows. It is the definitive tool for those who require studio-quality results at the speed of thought, redefining what is possible in the realm of rapid generative media and automated design pipelines.',
        specIntro: 'The technical architecture of Nano Banana 2 is built upon the highly efficient Gemini 3.1 Flash backbone, optimized specifically for low-latency visual synthesis. It features a novel "Grounding Layer" that integrates real-time information from Google Search to ensure that specific subjects and entities are rendered with high factual fidelity. The model also introduces an advanced "Consistency Engine" capable of maintaining the likeness of five distinct characters and 14 objects across a single session, making it the leading choice for developers and artists who need stable, multi-frame narrative control in a high-throughput production environment.',
        logo: { src: '/google-logo.svg', alt: 'Google Nano Banana Logo' },
        hero: {
            title: 'Nano Banana 2 \n\nFlash Speed',
            subtitle: 'Pro Intelligence Meets Lightning-Fast Speed',
            footerLines: [
                'Google\'s latest model for rapid, state-of-the-art image generation.',
                'Production-ready 4K specs with integrated search-grounding.'
            ]
        },
        bubble: {
            logoSrc: '/google-logo.svg',
            title: 'Flash Intelligence',
            desc: 'Nano Banana 2 brings the advanced world knowledge and reasoning of Pro models to the high-speed Flash architecture. It allows for rapid edits and seamless iteration, making professional creative controls accessible to everyone. With its ability to pull real-time information from web search, it renders specific subjects with stunning accuracy, ensuring your ideas are visualized perfectly in 4K resolution at incredible speeds.'
        },
        models: [
            { name: 'Nano Banana 2', badge: 'Fast', icon: '/google-logo.svg' },
            { name: 'Nano Banana Pro', badge: 'Pro', icon: '/google-logo.svg' },
            { name: 'Gemini 3.1 Flash', badge: 'Engine', icon: '/google-logo.svg' }
        ],
        tips: [
            {
                prompt: "High-quality flat lay photography of a DIY infographic explaining the water cycle on a clean, light gray textured background with hand-drawn black arrows.",
                title: "Precision Text & Diagrams",
                info: "Nano Banana 2 excels at generating accurate, legible text and complex data visualizations. It can turn simple notes into professional-grade infographics with perfect layout logic and clear technical rendering.",
                energy: "Flash Logic",
                energyPoints: [80, 85, 90, 95, 100, 95, 90, 85, 80, 75],
                bgColor: "#ffffff",
                textColor: "#000",
                headerCol: "rgba(66, 133, 244, 0.05)",
                imageSrc: "/gemini.svg", // Placeholder, ideally use real image if available
                mediaType: 'image'
            },
            {
                prompt: "A silly and joyful image showing 14 consistent characters and items having fun together in a farm setting.",
                title: "Unmatched Subject Consistency",
                info: "Maintain character resemblance for up to five distinct entities and fidelity for up to 14 objects. This allows for complex storyboarding and narrative building without losing the unique appearance of your original inputs.",
                energy: "Consistency Max",
                energyPoints: [40, 60, 80, 100, 90, 70, 50, 30, 20, 10],
                bgColor: "#fff7ed",
                textColor: "#000",
                headerCol: "rgba(234, 88, 12, 0.1)",
                imageSrc: "/vite.svg", 
                mediaType: 'image'
            }
        ],
        benefits: [
            { 
                title: 'Lightning-Fast Rapid Edits', 
                desc: 'Speed is the defining characteristic of Nano Banana 2. By utilizing the Gemini Flash architecture, the model allows for near-instantaneous image generation and editing. This rapid feedback loop is essential for creative professionals who need to iterate quickly on ideas, explore multiple variations in seconds, and make real-time adjustments during live production sessions. It removes the waiting time from the creative process, enabling a truly fluid and expressive workflow that keeps up with the speed of human imagination.' 
            },
            { 
                title: 'Advanced World Knowledge Grounding', 
                desc: 'Nano Banana 2 is powered by real-time information and images from Google web search. This unique grounding capability allows the model to render specific subjects, current events, and niche objects with a level of factual accuracy that traditional offline models cannot achieve. This deep understanding of the world makes it the perfect tool for creating educational infographics, turning research notes into accurate diagrams, and generating data visualizations that are both visually stunning and factually dependable.' 
            },
            { 
                title: 'Superior Subject Consistency', 
                desc: 'One of the most powerful features of Nano Banana 2 is its ability to maintain character and object resemblance across a single workflow. The model can keep up to five distinct characters and 14 objects consistent, allowing you to build complex narratives and storyboards without the appearance of your subjects changing between frames. This stability is crucial for professional storytellers and advertisers who need to maintain a coherent visual identity throughout a long-form project or a multi-part campaign.' 
            },
            { 
                title: 'Production-Ready 4K Specs', 
                desc: 'Designed for professional output, Nano Banana 2 offers full control over a wide range of aspect ratios and resolutions, from 512px up to stunning 4K. Whether you are designing a vertical post for social media or a high-resolution backdrop for a widescreen display, the model ensures that textures remain rich and details stay sharp. This technical flexibility makes it a universal tool for designers and marketers who need to produce high-quality assets for a diverse range of digital and physical platforms with zero compromise on quality.' 
            },
            { 
                title: 'Robust Provenance with SynthID', 
                desc: 'Google DeepMind is committed to the responsible development of AI, and Nano Banana 2 includes state-of-the-art provenance tools. By coupling SynthID marking technology with C2PA Content Credentials, the model provides users with a transparent and contextual view of how AI was used in the creation process. These tools have already been used millions of times to help people identify AI-generated content, fostering a safer and more trustworthy digital ecosystem where the power of generation is balanced with ethical clarity and verification.' 
            }
        ],
        spec: {
            releaseDate: 'February 26, 2026',
            provider: 'Google',
            type: 'State-of-the-art Image Generation',
            status: 'Active',
            speed: 5,
            featureTiles: [
                { title: 'Grounding Expert', desc: 'Powered by real-time web search information to render specific subjects with unprecedented factual accuracy.' },
                { title: 'Consistency Engine', desc: 'Maintains resemblance for 5 characters and 14 objects, enabling stable multi-frame narrative storytelling.' }
            ]
        },
        explore: [
            { name: 'Nano Banana 2', category: 'image', provider: 'Google' },
            { name: 'Veo 3.1', category: 'video', provider: 'Google' },
            { name: 'Gemini 3.1 Pro', category: 'text', provider: 'Google' },
            { name: 'GPT Image 1.5', category: 'image', provider: 'OpenAI' },
            { name: 'Jimeng', category: 'video', provider: 'Bytedance' },
            { name: 'Qwen 2.5', category: 'text', provider: 'Alibaba' }
        ]
    },
    'veo-3-1': {
        id: 'veo-3-1',
        title: 'Veo 3.1 - Google DeepMind Cinematic AI Video Generation & Native Audio',
        metaDescription: 'Explore Veo 3.1 by Google, the next generation of cinematic AI video. Support for 4K, vertical social media formats, and native synchronized audio.',
        canonical: 'https://fotohub.app/veo-3-1',
        ogTitle: 'Veo 3.1: Cinematic Power by Google DeepMind',
        ogDescription: 'Experience photorealistic 4K video generation with unparalleled physics and native audio synthesis.',
        description: 'Veo 3.1 represents Google DeepMind\'s most significant breakthrough in generative video to date, moving beyond simple frame prediction into the territory of high-end cinematic production. This latest release is engineered to handle the rigorous demands of professional workflows, offering stunning 4K output and native support for both landscape (16:9) and vertical (9:16) aspect ratios. By training on diverse datasets with complex light-shadow interplay and real-world physics, Veo 3.1 achieves a level of realism that was previously unattainable. The model is fine-tuned for precise instruction following, allowing creators to direct scenes with multiple reference images to maintain perfect character, object, and style consistency. With integrated native audio generation that understands the visual context, Veo 3.1 provides a complete, story-ready output directly from text or image prompts, making it the ultimate tool for filmmakers, advertisers, and social media developers seeking to push the boundaries of digital storytelling.',
        specIntro: 'The technical foundation of Veo 3.1 is built on a highly optimized latent diffusion model that specializes in spatio-temporal coherence. It utilizes a novel "Cross-Modal Audio-Video Bridge" that allows the audio branch of the network to reason about the physical events occurring in the video, ensuring that every sound is perfectly synced to the action. The architecture also introduces advanced creative controls, such as reference image guidance and clip extension, which allow for more expressive and complex narrative structures in a single generation stream.',
        logo: { src: '/google-logo.svg', alt: 'Google Veo Logo' },
        hero: {
            title: 'Veo 3.1 \n\nCinematic Vision',
            subtitle: 'Professional 4K Video with Native Audio',
            footerLines: [
                'Google DeepMind\'s most advanced model for high-fidelity video synthesis.',
                'Native support for vertical formats and multi-image character reference.'
            ]
        },
        bubble: {
            logoSrc: '/google-logo.svg',
            title: 'Cinematic Mastery',
            desc: 'Veo 3.1 is engineered to bring your most ambitious stories to life with unprecedented control. It excels at interplay between light, shadow, and physics, providing photorealistic results that respect the natural laws of our world. With the ability to direct characters and styles through multiple reference images, it is a tool designed for professionals who need both speed and surgical precision in their creative process.'
        },
        models: [
            { name: 'Veo 3.1 Pro', badge: 'Flagship', icon: '/google-logo.svg' },
            { name: 'Veo 3.1 Fast', badge: 'Speed', icon: '/google-logo.svg' }
        ],
        tips: [
            {
                prompt: "Cinematic drone shot of lush green hills in Ireland, foggy atmosphere, morning light, ancient stone walls, 4K photorealistic.",
                title: "Atmospheric Realism",
                info: "Veo 3.1 captures complex environmental lighting and textures with high fidelity. Notice the realistic fog density and the way light filters through the morning mist over the Irish landscape.",
                energy: "Cinematic",
                energyPoints: [30, 45, 60, 80, 100, 90, 75, 60, 40, 20],
                bgColor: "#f0f4f8",
                textColor: "#000",
                headerCol: "rgba(66, 133, 244, 0.05)",
                videoSrc: "/veo-3.1/fotohub__veo-3__ireland.webm",
                mediaType: 'video'
            },
            {
                prompt: "A close-up portrait of an old sailor, weathered face, telling a story by the docks at sunset, extreme detail, native synchronized audio.",
                title: "Character Consistency",
                info: "Experience best-in-class prompt adherence and native audio. The model generates synchronized dialogue and ambient dock sounds that perfectly match the sailor's facial performance and environment.",
                energy: "AV Coherence",
                energyPoints: [20, 30, 40, 50, 60, 70, 80, 90, 100, 95],
                bgColor: "#fffaf0",
                textColor: "#000",
                headerCol: "rgba(251, 188, 5, 0.08)",
                videoSrc: "/veo-3.1/see-old-sailor.mp4",
                mediaType: 'video'
            },
            {
                prompt: "Fast-paced night drive through a neon-lit cyberpunk city, reflections on the wet asphalt, high-speed motion blur, 4K resolution.",
                title: "Dynamic Physics",
                info: "Veo 3.1 masters the interplay of light and physics in fast-moving scenes. Wet asphalt reflections and cinematic motion blur are rendered with studio-grade accuracy and speed.",
                energy: "High Energy",
                energyPoints: [50, 70, 90, 100, 95, 80, 60, 40, 30, 20],
                bgColor: "#0a0a0a",
                textColor: "#fff",
                headerCol: "rgba(255,255,255,0.1)",
                videoSrc: "/veo-3.1/cyberpunk-car.mp4",
                mediaType: 'video'
            },
            {
                prompt: "Slow motion of a peaceful forest glade, sunbeams filtering through ancient trees, light dust motes, serene atmosphere.",
                title: "Creative Storytelling",
                info: "Use Veo 3.1 to break creative blocks. It visualizes concepts instantly, from lighting moods to product prototyping, providing an expressive and intuitive partner for your brainstorming sessions.",
                energy: "Serenity",
                energyPoints: [10, 20, 30, 40, 50, 60, 70, 80, 90, 100],
                bgColor: "#f5f5f5",
                textColor: "#000",
                headerCol: "rgba(0, 0, 0, 0.05)",
                videoSrc: "/veo-3.1/serene-in-wood.mp4",
                mediaType: 'video'
            }
        ],
        benefits: [
            { 
                title: 'High-Fidelity 4K Output', 
                desc: 'Veo 3.1 is built for high-end production, offering stunning 4K video output that meets the standards of modern professional workflows. Whether you are creating for film, advertising, or enterprise presentations, the clarity and detail provided by the model ensure that every frame is sharp and ready for the big screen. This resolution advantage allows for greater flexibility in post-production and ensures a premium viewing experience across all devices and platforms.' 
            },
            { 
                title: 'Native Audio-Visual Coherence', 
                desc: 'Unlike traditional video models, Veo 3.1 features a native audio engine that generates synchronized soundscapes based on the visual context. This means that environmental sounds, dialogue, and foley effects are created in unison with the video frames, providing a level of "AV Coherence" that was previously unattainable. It eliminates the need for manual sound design for quick prototypes and creates a much more immersive and believable storytelling experience directly from a prompt.' 
            },
            { 
                title: 'Vertical Format Support', 
                desc: 'Designed with the modern social media landscape in mind, Veo 3.1 provides native support for vertical (9:16) video generation. By simply providing a portrait-oriented reference or instruction, users can create mobile-ready content for social platforms with ease. This native aspect ratio handling ensures that composition and subject framing are optimized for mobile viewing, making it an essential tool for content creators and marketers looking to dominate the vertical-first digital space.' 
            },
            { 
                title: 'Reference Image Direction', 
                desc: 'One of the standout features of Veo 3.1 is the ability to upload multiple reference images to direct the characters, objects, and overall style of a scene. This allows for unmatched consistency across clips, ensuring that your digital characters look the same regardless of the environment or action. This level of creative control empowers directors to maintain a stable visual language and build complex narrative universes with a level of precision that traditional AI generators cannot match.' 
            },
            { 
                title: 'Optimized Speed and Pricing', 
                desc: 'With the introduction of the Veo 3.1 Fast model, Google DeepMind has optimized the balance between speed, price, and quality. This allows for rapid iteration and development, making it perfect for building interactive applications or generating large volumes of ad creatives on the fly. This efficiency ensures that you can move from a creative concept to a high-quality video output in seconds, significantly accelerating the content production lifecycle while maintaining professional standards.' 
            }
        ],
        spec: {
            releaseDate: 'September 2025',
            provider: 'Google',
            type: 'Cinematic Video Generation',
            status: 'Active',
            speed: 5,
            featureTiles: [
                { title: '4K Production Quality', desc: 'Veo 3.1 delivers professional-grade 4K resolution with sophisticated physics and atmospheric rendering.' },
                { title: 'Creative Control Suite', desc: 'Direct your stories using multiple reference images for character, object, and style consistency across any format.' }
            ]
        },
        explore: [
            { name: 'Veo 3.1', category: 'video', provider: 'Google' },
            { name: 'Nano Banana 2', category: 'image', provider: 'Google' },
            { name: 'Gemini 3.1 Pro', category: 'text', provider: 'Google' },
            { name: 'Sora 2 Pro', category: 'video', provider: 'OpenAI' }
            ]
            },
            'claude-3-5-sonnet': {
            id: 'claude-3-5-sonnet',
            title: 'Claude 3.5 Sonnet - Anthropic Frontier Intelligence',
            metaDescription: 'Experience Claude 3.5 Sonnet by Anthropic. High-level reasoning, coding expertise, and artifact-based collaboration.',
            canonical: 'https://fotohub.app/claude-3-5-sonnet',
            description: 'Claude 3.5 Sonnet sets a new industry benchmark for graduate-level reasoning, undergraduate-level knowledge, and coding proficiency. It operates at twice the speed of Claude 3 Opus, making it ideal for complex tasks like contextual customer support and multi-step workflow orchestration.',
            specIntro: 'Built on Anthropic\'s latest frontier architecture, Claude 3.5 Sonnet excels at nuanced instruction following and technical documentation analysis. It introduces the Artifacts UI for real-time code and design collaboration.',
            logo: { src: '/anthropic.svg', alt: 'Anthropic Logo' },
            hero: { title: 'Claude 3.5 \n\nSonnet', subtitle: 'Advanced Reasoning & Artifacts', footerLines: ['Anthropic\'s most intelligent and capable model.', 'New standards for coding and visual reasoning.'] },
            bubble: { logoSrc: '/claude-color.svg', title: 'Human-Centric AI', desc: 'Claude 3.5 Sonnet is designed to be a collaborative partner, excelling at complex reasoning and high-fidelity content generation while maintaining safety and factual accuracy.' },
            models: [{ name: 'Claude 3.5 Sonnet', badge: 'Frontier', icon: '/anthropic.svg' }, { name: 'Claude 3 Opus', badge: 'Legacy', icon: '/anthropic.svg' }],
            tips: [{
            prompt: "Write a high-performance Rust library for concurrent data processing.",
            title: "Expert Coding",
            info: "Claude 3.5 Sonnet is a leader in SWE-bench, capable of solving complex architectural challenges and writing production-ready code.",
            energy: "High Logic",
            energyPoints: [90, 95, 100, 98, 92, 94, 96, 98, 100, 95],
            bgColor: "#f9f7f2", textColor: "#000", headerCol: "rgba(0,0,0,0.05)", mediaType: 'code', codeSnippet: "// Rust implementation..."
            }],
            benefits: [{ title: 'Advanced Reasoning', desc: 'Superior performance on complex tasks requiring deep logical analysis and graduate-level knowledge.' }, { title: 'Artifacts Interface', desc: 'A new way to interact with AI, allowing for side-by-side code execution and design previews.' }],
            spec: { releaseDate: 'June 2024', provider: 'Anthropic', type: 'Large Language Model', status: 'Active', speed: 5, featureTiles: [{ title: 'Coding Expert', desc: 'The most capable model for autonomous software engineering and debugging.' }, { title: 'Visual Reasoning', desc: 'State-of-the-art understanding of charts, graphs, and technical drawings.' }] },
            explore: [{ name: 'Claude 3.5 Sonnet', category: 'text', provider: 'Anthropic' }, { name: 'GPT-5.4', category: 'text', provider: 'OpenAI' }]
            },
            'grok-2': {
            id: 'grok-2',
            title: 'Grok-2 - xAI Real-time Intelligence',
            metaDescription: 'Discover Grok-2 by xAI. Real-time information, uncensored intelligence, and Flux-powered image generation.',
            canonical: 'https://fotohub.app/grok-2',
            description: 'Grok-2 is the latest frontier model from xAI, integrated directly into the X platform for real-time world knowledge. It features enhanced reasoning and a new image generation engine powered by Flux.',
            specIntro: 'Grok-2 is designed for high-throughput intelligence, utilizing real-time data from the X platform to provide up-to-the-minute insights on current events and global trends.',
            logo: { src: '/xai.svg', alt: 'xAI Logo' },
            hero: { title: 'Grok-2 \n\nReal-time', subtitle: 'Uncensored Knowledge & Real-time Data', footerLines: ['Powered by xAI\'s frontier research.', 'Integrated with Flux for stunning imagery.'] },
            bubble: { logoSrc: '/grok.svg', title: 'Total Awareness', desc: 'Grok-2 understands the world as it happens, processing billions of signals from the X platform to provide a unique, real-time perspective on global events.' },
            models: [{ name: 'Grok-2', badge: 'Frontier', icon: '/xai.svg' }, { name: 'Grok-2 Mini', badge: 'Fast', icon: '/xai.svg' }],
            tips: [{
            prompt: "A futuristic sports car drifting through a cyberpunk version of Mars, extreme detail.",
            title: "Flux-Powered Imagery",
            info: "Grok-2 integrates Flux technology for state-of-the-art image synthesis with incredible prompt adherence and realism.",
            energy: "Max Flux",
            energyPoints: [70, 80, 90, 100, 95, 85, 75, 65, 55, 45],
            bgColor: "#000", textColor: "#fff", headerCol: "rgba(255,255,255,0.1)", imageSrc: "/flux.svg", mediaType: 'image'
            }],
            benefits: [{ title: 'Real-time Search', desc: 'Access to the global conversation on X for up-to-the-minute factual accuracy.' }, { title: 'Unfiltered Logic', desc: 'Designed to answer difficult questions with more freedom and less bias.' }],
            spec: { releaseDate: 'August 2024', provider: 'xAI', type: 'Multimodal LLM', status: 'Active', speed: 5, featureTiles: [{ title: 'X Integration', desc: 'Native access to real-time global news and trends.' }, { title: 'Flux Engine', desc: 'High-fidelity image generation integrated directly into the chat.' }] },
            explore: [{ name: 'Grok-2', category: 'text', provider: 'xAI' }, { name: 'Flux.1', category: 'image', provider: 'Flux' }]
            },
            'flux-1-pro': {
            id: 'flux-1-pro',
            title: 'Flux.1 Pro - Black Forest Labs SOTA Image Generation',
            metaDescription: 'Explore Flux.1 Pro, the new state-of-the-art in AI image generation. Unmatched text rendering and subject detail.',
            canonical: 'https://fotohub.app/flux-1-pro',
            description: 'Flux.1 Pro is the flagship image generation model from Black Forest Labs. It defines the new state-of-the-art in visual synthesis, offering incredible detail, perfect text rendering, and complex composition control.',
            specIntro: 'Based on a massive flow-matching architecture, Flux.1 Pro achieves unprecedented fidelity in human anatomy and typographic accuracy in generative media.',
            logo: { src: '/flux.svg', alt: 'Flux Logo' },
            hero: { title: 'Flux.1 \n\nPro SOTA', subtitle: 'The New Standard in Image Synthesis', footerLines: ['Developed by the original creators of Stable Diffusion.', 'Unmatched typographic and anatomical precision.'] },
            bubble: { logoSrc: '/flux.svg', title: 'Visual Frontier', desc: 'Flux.1 Pro is the most capable image model currently available, excelling at rendering human forms and complex text without distortions.' },
            models: [{ name: 'Flux.1 Pro', badge: 'Flagship', icon: '/flux.svg' }, { name: 'Flux.1 Dev', badge: 'Open', icon: '/flux.svg' }],
            tips: [{
            prompt: "A neon sign that says 'PHOTOREAL' in a rainy Tokyo street, cinematic lighting.",
            title: "Perfect Typography",
            info: "Flux.1 Pro is the world leader in rendering accurate, stylized text within complex environments.",
            energy: "Visual Max",
            energyPoints: [80, 90, 100, 95, 85, 75, 65, 55, 45, 35],
            bgColor: "#ffffff", textColor: "#000", headerCol: "rgba(0,0,0,0.05)", imageSrc: "/flux.svg", mediaType: 'image'
            }],
            benefits: [{ title: 'Typographic Mastery', desc: 'The first model to consistently render complex and dense text with zero errors.' }, { title: 'Anatomical Precision', desc: 'Stunning realism in human forms, hands, and facial expressions.' }],
            spec: { releaseDate: 'August 2024', provider: 'Flux', type: 'Flow-matching Image Model', status: 'Active', speed: 5, featureTiles: [{ title: 'Text Leader', desc: 'Unmatched performance in generating legible and stylized text.' }, { title: 'Detail Engine', desc: 'Ultra-high resolution and detail in complex compositions.' }] },
            explore: [{ name: 'Flux.1 Pro', category: 'image', provider: 'Flux' }, { name: 'Grok-2', category: 'text', provider: 'xAI' }]
        },
        'sora-2': {
            id: 'sora-2',
        title: 'Sora 2 - OpenAI Cinematic World Simulator & AI Video Generator',
        metaDescription: 'Discover Sora 2 by OpenAI, the most advanced AI video generator. Featuring synchronized audio, realistic physics, and the revolutionary Cameo feature for cinematic world simulation.',
        canonical: 'https://fotohub.app/sora-2',
        ogTitle: 'Sora 2: The Future of AI Cinematography is Here',
        ogDescription: 'Experience photorealistic video generation with OpenAI\'s newest model. Real physics, synchronized audio, and incredible control.',
        description: 'Sora 2 represents a monumental leap in artificial intelligence, moving beyond simple pixel prediction into the realm of true world simulation. By training on massive scales of video data, Sora 2 has mastered the fundamental laws of physics, understanding the weight of objects, the fluidity of motion, and the permanence of form. This model doesn\'t just create videos; it simulates reality with unprecedented accuracy, allowing creators to bridge the gap between imagination and professional-grade cinematography. Whether you are a filmmaker, designer, or researcher, Sora 2 provides the tools to build coherent, high-fidelity worlds that follow realistic dynamics, from the bounce of a basketball to the complex aerodynamics of a dragon\'s flight. It is the GPT-3.5 moment for the video generation industry, setting a new standard for realism, control, and creative potential in the digital age. By integrating multi-shot consistency and native audio, Sora 2 becomes a foundational simulator for both digital entertainment and physical-world robotics training.',
        specIntro: 'The technical architecture of Sora 2 is built upon a revolutionary spatio-temporal transformer backbone that processes video and audio as a unified stream of data. This allows the model to maintain absolute character and environmental consistency over long sequences, far exceeding the capabilities of previous diffusion-based systems. By scaling neural networks to unprecedented sizes and training on diverse cinematic datasets, Sora 2 achieves a level of "World Model" fidelity that is essential for both high-end film production and advanced robotic simulation in complex physical environments.',
        logo: { src: '/openai.svg', alt: 'OpenAI Sora 2 Logo' },
        hero: {
            title: 'Sora 2 \n\nWorld Simulator',
            subtitle: 'Cinematic Realism with Synchronized Audio',
            footerLines: [
                'OpenAI\'s flagship model for high-fidelity video and audio synthesis.',
                'Revolutionary world simulation capabilities with realistic physical laws.'
            ]
        },
        bubble: {
            logoSrc: '/openai.svg',
            title: 'Reality Reimagined',
            desc: 'Sora 2 is our most advanced cinematic world generator, capable of synthesizing 4K video clips with perfect character consistency and native audio. Unlike previous models that distorted reality to fit a prompt, Sora 2 understands physical dynamics, ensuring that every movement feels grounded and every interaction follows the natural laws of our world with stunning precision and artistic flair. It is a tool designed to empower creators by providing a stable, predictable, and highly controllable environment for storytelling.'
        },
        models: [
            { name: 'Sora 2 Pro', badge: 'Flagship', icon: '/openai.svg' },
            { name: 'Sora 2 Turbo', badge: 'Fast', icon: '/openai.svg' },
            { name: 'Sora Cameo', badge: 'Social', icon: '/openai.svg' }
        ],
        tips: [
            {
                prompt: "figure skater performs a triple axle with a cat on her head",
                title: "Complex Physical Dynamics",
                info: "Sora 2 handles impossible scenarios with realistic physics. Notice how the cat clings to the skater, reacting to the centripetal force and momentum of the triple axle jump with fluid, lifelike responses.",
                energy: "Physics Max",
                energyPoints: [20, 40, 80, 100, 90, 70, 50, 30, 20, 10],
                bgColor: "#0a0a0a",
                textColor: "#fff",
                headerCol: "rgba(255,255,255,0.1)",
                videoSrc: "/sora-2/triple_axel.mp4",
                mediaType: 'video'
            },
            {
                prompt: "Vikings Go To War — North Sea Launch (10.0s, Winter cool daylight / early medieval)",
                title: "Cinematic Consistency",
                info: "Generate long-form sequences with incredible atmospheric depth. Sora 2 maintains stylistic consistency across multiple shots, accurately rendering cold winter lighting, textured wooden ships, and the rough spray of the North Sea.",
                energy: "Cinematic",
                energyPoints: [40, 50, 60, 70, 80, 90, 100, 95, 85, 80],
                bgColor: "#1a1f2b",
                textColor: "#fff",
                headerCol: "rgba(255,255,255,0.05)",
                videoSrc: "/sora-2/Vikings Go To War.mp4",
                mediaType: 'video'
            },
            {
                prompt: "Two mountain explorers in bright technical shells, ice crusted faces, eyes narrowed with urgency shout in the snow, one at a time",
                title: "Audio-Visual Coherence",
                info: "Experience native synchronized dialogue and ambient sound. Sora 2 generates the shouting voices and the howling wind in unison with the visual performance, capturing the urgency and texture of the explorers' frozen environment.",
                energy: "Coherence",
                energyPoints: [30, 35, 40, 45, 50, 55, 60, 65, 70, 75],
                bgColor: "#f0f4f8",
                textColor: "#000",
                headerCol: "rgba(0,0,0,0.05)",
                videoSrc: "/sora-2/20250917_1550_Two mountain explorers in bright technical shells, ice crusted faces, eyes narrowed with urgency sho_simple_compose_01k5cxxqm3f3as63704h22e6vp (1).mp4",
                mediaType: 'video'
            },
            {
                prompt: "A dragon cutting through jagged ice spires, air vortices at wingtips lift snow mist; glacier face cracks and falls into a cobalt fjord",
                title: "Professional Cinematography",
                info: "Use professional camera terminology to control the output. This u-shot features a 50mm spherical lens on a nose-mounted platform, capturing the massive scale and predatory calm of the dragon with realistic parallax and lighting.",
                energy: "Epic Scale",
                energyPoints: [90, 95, 100, 98, 95, 92, 95, 98, 100, 95],
                bgColor: "#000",
                textColor: "#fff",
                headerCol: "rgba(255,255,255,0.1)",
                videoSrc: "/sora-2/dragon2.mp4",
                mediaType: 'video'
            }
        ],
        benefits: [
            {
                title: 'Realistic World Physics',
                desc: 'Sora 2 moves beyond simple animation by simulating the fundamental laws of physics. It understands gravity, buoyancy, and structural integrity, ensuring that objects interact naturally within their environment. Whether it is a basketball bouncing off a rim or a figure skater performing a complex spin, the motion is calculated and realistic, providing a level of immersion previously thought impossible for AI-generated video content. This deep physical understanding allows for the creation of content that feels heavy, meaningful, and grounded in a way that respects the viewer\'s intuition of the real world and provides a truly cinematic experience.'
            },
            {
                title: 'Synchronized Audio Engine',
                desc: 'For the first time, Sora 2 introduces a native audio-visual engine that generates synchronized soundscapes, dialogue, and ambient effects. This means that voices are perfectly lip-synced to characters and environmental sounds like crashing waves or howling wind are coherent with the visual events. This unified generation approach eliminates the need for external audio tools and provides a complete cinematic experience directly from a single text prompt. By treating audio and video as a single, coherent stream, Sora 2 achieves a level of "AV Coherence" that is essential for professional filmmaking and high-end digital storytelling across all genres.'
            },
            {
                title: 'Revolutionary Cameo Feature',
                desc: 'The new Cameo feature allows users to upload a single short video of themselves to create a high-fidelity digital twin. Sora 2 can then place this digital avatar into any generated environment, maintaining accurate facial features, voice, and personal style. This opens up entirely new avenues for communication, social interaction, and personalized storytelling, allowing you to become the star of your own cinematic masterpieces with professional-grade fidelity. This technology is designed to be social, encouraging friendships and creative collaboration through shared digital experiences that feel more personal, engaging, and emotionally resonant than ever before.'
            },
            {
                title: 'Multi-Shot World Coherence',
                desc: 'Sora 2 excels at maintaining character and environmental consistency across multiple shots and long sequences. Unlike earlier models that struggled with changing identities or morphing backgrounds, Sora 2 creates a stable "world model." Characters retain their clothing, features, and personality, while environments stay consistent even when the camera moves or cuts to a different angle, making it an essential tool for professional narrative storytelling and high-end creative projects. This stability is the key to creating long-form content that feels like a real movie rather than a collection of disjointed clips, ensuring a high-quality viewer experience.'
            },
            {
                title: 'Responsible AI Deployment',
                desc: 'OpenAI has built Sora 2 with a deep focus on safety and responsibility. The model includes advanced moderation systems instructed by large language models to prevent the generation of harmful content. Additionally, parents can utilize integrated controls via ChatGPT to manage content filters and daily limits for teens. Every video generated is also part of a transparent ecosystem, ensuring that the origins of the content are clear and the rights of individuals are protected through robust consent mechanisms. We believe that by building safety into the core of the model, we can foster a creative environment that is both limitless and secure for everyone involved in the digital ecosystem.'
            }
        ],
        spec: {
            releaseDate: 'September 30, 2025',
            provider: 'OpenAI',
            type: 'Cinematic World Simulator',
            status: 'Active',
            speed: 4,
            featureTiles: [
                { title: 'Cameo Digital Twins', desc: 'Sora 2 can place real people into any environment with high-fidelity cameo cameos, maintaining voice and look after a single short recording.' },
                { title: 'Physical Accuracy', desc: 'The model simulates realistic world dynamics, understanding everything from buoyancy to the complex momentum of an Olympic skater.' }
            ]
        },
        explore: [
            { name: 'Sora 2 Pro', category: 'video', provider: 'OpenAI' },
            { name: 'GPT-5.4', category: 'text', provider: 'OpenAI' },
            { name: 'Veo 3.1', category: 'video', provider: 'Google' },
            { name: 'DALL·E 3', category: 'image', provider: 'OpenAI' },
            { name: 'Kling AI', category: 'video', provider: 'Kling' }
        ]
    },
    'gpt-image-1.5': {
        id: 'gpt-image-1.5',
        title: 'GPT Image 1.5 - OpenAI Next-Gen Visual Editing & Photorealistic Generation',
        metaDescription: 'Experience GPT Image 1.5 (ChatGPT Images), OpenAI\'s most advanced image model. 4x faster generation, precise edits, and professional text rendering for designers.',
        canonical: 'https://fotohub.app/gpt-image-1.5',
        ogTitle: 'GPT Image 1.5: Your Pocket Creative Studio',
        ogDescription: '4x faster, pixel-perfect edits, and consistent likeness across all your AI creations. Now in ChatGPT.',
        description: 'GPT Image 1.5 (API: gpt-image-1.5) is OpenAI\'s newest flagship model for high-fidelity visual generation and surgical-grade editing. Moving beyond standard text-to-image generators, it offers a revolutionary level of control through layer-aware editing and native support for professional design workflows. Whether you are creating a masterpiece from a blank canvas or performing precise modifications on an existing photo, GPT Image 1.5 ensures that critical elements like lighting, composition, and facial likeness remain 100% consistent across iterations. It handles complex instruction following with ease, allowing for the generation of dense text, intricate 6x6 grids of specific items, and hyper-realistic amateur-style photography. This model is 4 times faster than its predecessor, enabling a truly fluid creative process where ideas can be explored and refined in real-time. From e-commerce product catalogs to Hollywood-style movie posters, GPT Image 1.5 is the definitive tool for professional visual expression in the AI era.',
        specIntro: 'Built on a refined Latent Diffusion architecture, GPT Image 1.5 achieves unprecedented throughput by optimizing the sampling steps without sacrificing visual fidelity. The model introduces a novel "Likeness Token" system that allows for the embedding of specific subjects into the generation stream, ensuring that consistent identities are maintained across different styles and environments. Furthermore, the specialized text-rendering branch of the network has been trained on a massive corpus of professional typography, making it the first general-purpose model capable of producing pixel-perfect layouts for advertising, documentation, and interface design at scale.',
        logo: { src: '/openai.svg', alt: 'OpenAI Logo' },
        hero: {
            title: 'GPT Image 1.5 \n\nCreative Studio',
            subtitle: 'Professional Pixel Control & 4x Faster Generation',
            footerLines: [
                'Native support for precise image editing and consistent likeness.',
                'Optimized for professional text rendering and complex compositions.'
            ]
        },
        bubble: {
            logoSrc: '/openai.svg',
            title: 'Visual Perfection',
            desc: 'GPT Image 1.5 transforms ChatGPT into a professional creative studio. It doesn\'t just generate pixels; it understands the structure of design, allowing you to add, remove, merge, and transpose elements with surgical precision. With consistent lighting and facial likeness across every edit, it is the ultimate tool for designers, marketers, and creative explorers seeking studio-level quality in seconds.'
        },
        models: [
            { name: 'GPT Image 1.5', badge: 'New', icon: '/openai.svg' },
            { name: 'DALL·E 3', badge: 'Creative', icon: '/openai.svg' },
            { name: 'GPT-5.4', badge: 'Brain', icon: '/openai.svg' }
        ],
        tips: [
            {
                prompt: "Make an old school golden age hollywood movie poster of a movie called 'codex' from the image of these two men. Actors: Wojciech Zaremba and Greg Brockman. Directed by Sam Altman.",
                title: "Creative Reinterpretation",
                info: "GPT Image 1.5 excels at stylistic transformations while maintaining the essence of original subjects. It handles complex text rendering and layout changes with professional-grade precision.",
                energy: "Studio Pro",
                energyPoints: [40, 60, 70, 80, 90, 100, 90, 80, 70, 60],
                bgColor: "#fcfcfc",
                textColor: "#000",
                headerCol: "rgba(0,0,0,0.05)",
                imageSrc: "/gpt-image-1.5/codex-fotohub.webp",
                mediaType: 'image'
            },
            {
                prompt: "draw a 6x6 grid\n\nMake a 6 (columns) by 6 (rows) grid grid of:\n\nRow 1: the Greek letter beta, a beach ball, a lemon, a robot, a fish tank, a frog\n\nRow 2: a praying mantis, an expensive watch, a baththub, a pair of sunglasses, a colorful butterfly, an envelope\n\nRow 3: a stamp, a picture frame, a steaming dumpling, the word \"miracle\", a pair of skis, the letter Z\n\nRow 4: a toilet, a subway token, a mute icon, a bottle of perfume, a dragonfly, a skateboard helmet\n\nRow 5: a Bluetooth icon, the number 13, a green heart, a rubik's cube, a Canada goose, a soldier's helmet\n\nRow 6: a white dog, a life jacket, a knot, a keyboard, a tissue box, the number 14",
                title: "Instruction Following",
                info: "The model follows complex structural commands with incredible accuracy. It can organize dozens of specific items into precise layouts without distortions or missing elements.",
                energy: "Logic Max",
                energyPoints: [20, 30, 40, 50, 60, 70, 80, 90, 100, 90],
                bgColor: "#fff",
                textColor: "#000",
                headerCol: "rgba(0,0,0,0.02)",
                imageSrc: "/gpt-image-1.5/chatgpt-images-instruction-following-new.webp",
                mediaType: 'image'
            },
            {
                prompt: "make a scene in chelsea, london in the 1970s, photorealistic, everything in focus, with tons of people, and a bus with an advertisement for \"ImageGen 1.5\" with the OpenAI logo and subtitle \"Create what you imagine\". Hyper-realistic amateur photography, iPhone snapshot quality…",
                title: "Hyper-Realistic Textures",
                info: "Achieve natural-looking results that mimic amateur photography. The model accurately renders vintage film grain, complex crowds, and brand-consistent logos within a believable environment.",
                energy: "Realism",
                energyPoints: [60, 65, 70, 75, 80, 85, 90, 85, 80, 75],
                bgColor: "#0a0a0a",
                textColor: "#fff",
                headerCol: "rgba(255,255,255,0.1)",
                imageSrc: "/gpt-image-1.5/chatgpt-images-quality-1.webp",
                mediaType: 'image'
            },
            {
                prompt: "There is a newspaper on a desk. The newspaper shows the markdown below laid out as a **natural** newspaper article. Preserve all content, formatting, and numbers exactly. The image should be tall.\n\n# Introducing GPT‑5.2\n\n### *The most advanced frontier model for professional work and long-running agents*\n\n**December 11, 2025**\n\n---\n\nWe are introducing **GPT‑5.2**, the most capable model series yet for professional knowledge work.\n\nAlready, the average ChatGPT Enterprise user says AI saves them 40–60 minutes a day, and heavy users say it saves them more than 10 hours a week. We designed GPT‑5.2 to unlock even more economic value for people; it’s better at creating spreadsheets, building presentations, writing code, perceiving images, understanding long contexts, using tools, and handling complex, multi-step projects.\n\nGPT‑5.2 sets a new state of the art across many benchmarks, including GDPval, where it outperforms industry professionals at well-specified knowledge work tasks spanning 44 occupations.",
                title: "Advanced Text Rendering",
                info: "Handle dense text and professional layouts. The model can render entire newspaper articles, infographics, and documentation with perfect legibility and alignment.",
                energy: "Design Logic",
                energyPoints: [90, 95, 100, 98, 95, 92, 95, 98, 100, 95],
                bgColor: "#000",
                textColor: "#fff",
                headerCol: "rgba(255,255,255,0.1)",
                imageSrc: "/gpt-image-1.5/newspaper.webp",
                mediaType: 'image'
            }
        ],
        benefits: [
            {
                title: 'Pixel-Perfect Precision',
                desc: 'GPT Image 1.5 allows for surgical editing of existing visuals. You can add, remove, or transpose specific elements while the model ensures that the overall composition, lighting, and textures remain physically accurate. This level of control means you can perform high-end photo retouching or complex graphic design modifications using simple natural language commands, drastically reducing the time spent in traditional editing software. It empowers artists to focus on the creative vision rather than the technical minutiae of pixel manipulation and layering.'
            },
            {
                title: '4x Faster Generation',
                desc: 'Speed is at the core of the 1.5 architecture. By optimizing the underlying diffusion process, OpenAI has achieved generation speeds that are four times faster than previous flagship models. This allows for a more iterative and fluid creative workflow, where you can explore dozens of variations and refinements in the time it used to take to generate a single image, making it perfect for high-pressure production environments and live creative sessions. This rapid feedback loop encourages experimentation and leads to higher quality final results for every user.'
            },
            {
                title: 'Unmatched Text Clarity',
                desc: 'One of the most significant upgrades in GPT Image 1.5 is its ability to render dense, small, and stylized text with professional clarity. Whether you are generating a newspaper layout, a complex infographic, or a brand logo, the text remains sharp and properly aligned. This makes the model uniquely capable of handling tasks that require information density, such as documentation, advertising materials, and data visualization. It bridges the gap between pure artistic generation and functional graphic design, providing a universal tool for all visual communicators.'
            },
            {
                title: 'Absolute Subject Consistency',
                desc: 'Maintaining the likeness of individuals and the consistency of brand assets is now natively supported. By uploading a one-time reference image, users can ensure that the same face or object appears across multiple generations and edits with perfect fidelity. This "Cameo-like" consistency for images is a game-changer for marketers and storytellers who need to maintain a coherent visual identity throughout a campaign or a narrative series. It ensures that the story you are telling remains visually stable and professionally polished from start to finish.'
            },
            {
                title: 'Professional Creation Space',
                desc: 'The model is integrated into a new dedicated Images experience in the ChatGPT sidebar, providing a centralized hub for visual discovery and testing. This space includes preset filters, trending prompt libraries, and advanced tools for batch processing and catalog creation. It simplifies the bridge from concept to production, allowing e-commerce teams and designers to build entire product libraries from a single source image with unmatched ease and speed. This environment is designed to inspire creativity while providing the practical tools needed for professional-grade output every day.'
            }
        ],
        spec: {
            releaseDate: 'December 16, 2025',
            provider: 'OpenAI',
            type: 'Visual Editing / Generative',
            status: 'Active',
            speed: 5,
            featureTiles: [
                { title: 'Surgical Editing', desc: 'Add, remove, and merge elements with 100% lighting and composition consistency across subsequent modifications.' },
                { title: 'Instruction Leader', desc: 'The highest score in complex prompt adherence, capable of rendering precise grids and dense text layouts.' }
            ]
        },
        explore: [
            { name: 'GPT Image 1.5', category: 'image', provider: 'OpenAI' },
            { name: 'Nano Banana 2', category: 'image', provider: 'Google' },
            { name: 'Sora 2 Pro', category: 'video', provider: 'OpenAI' },
            { name: 'DALL·E 3', category: 'image', provider: 'OpenAI' },
            { name: 'Gemini 3.1 Pro', category: 'text', provider: 'Google' }
        ]
    },
    'dall-e-3': {
        id: 'dall-e-3',
        title: 'DALL·E 3 - OpenAI Precise Text-to-Image AI Model',
        metaDescription: 'DALL·E 3 understands significantly more nuance and detail than previous systems. Easily translate your ideas into exceptionally accurate images with ChatGPT.',
        canonical: 'https://fotohub.app/dall-e-3',
        ogTitle: 'DALL·E 3: Precision Image Generation',
        ogDescription: 'From simple sentences to detailed paragraphs, DALL·E 3 brings your creative vision to life with unprecedented accuracy.',
        description: 'DALL·E 3 represents a significant evolutionary step in text-to-image synthesis, moving beyond the limitations of traditional prompt engineering. Built natively on ChatGPT, it allows users to use conversational language to refine and brainstorm visual concepts. DALL·E 3 excels at following complex instructions, rendering intricate details, and maintaining stylistic integrity without ignoring critical parts of the user\'s request. It features robust safety mitigations, including the refusal to generate images of public figures or in the style of living artists, while providing creators with full commercial rights over their generated works. Whether creating expressive oil paintings or hyper-realistic product concepts, DALL·E 3 provides a reliable and intuitive bridge between human imagination and digital reality, ensuring that every generated pixel aligns perfectly with the intended creative vision.',
        specIntro: 'DALL·E 3 utilizes a highly refined image-text alignment protocol that processes prompts through an advanced LLM-based encoder before passing them to the diffusion network. This unique pipeline ensures that complex spatial relationships and abstract conceptual descriptors are correctly mapped to the final pixel output. The model also incorporates a proprietary safety-by-design framework that actively identifies and filters potentially harmful content at the latent level, making it one of the most secure and ethical image generation systems currently available to the public and enterprise developers alike.',
        logo: { src: '/openai.svg', alt: 'OpenAI DALL·E 3 Logo' },
        hero: {
            title: 'DALL·E 3 \n\nPrecision Vision',
            subtitle: 'Nuanced Understanding & ChatGPT Integration',
            footerLines: [
                'Native integration with ChatGPT for conversational brainstorming.',
                'Unprecedented adherence to complex and detailed text prompts.'
            ]
        },
        bubble: {
            logoSrc: '/openai.svg',
            title: 'Nuance & Detail',
            desc: 'DALL·E 3 understands significantly more nuance and detail than previous systems, allowing you to easily translate your ideas into exceptionally accurate images. By partnering with ChatGPT, the model automatically refines your concepts into detailed instructions, ensuring that the final output matches your intent with stunning clarity and artistic precision.'
        },
        models: [
            { name: 'DALL·E 3', badge: 'Precise', icon: '/openai.svg' },
            { name: 'DALL·E 2', badge: 'Legacy', icon: '/openai.svg' },
            { name: 'GPT Image 1.5', badge: 'Next-Gen', icon: '/openai.svg' }
        ],
        tips: [
            {
                prompt: "An illustration of an avocado sitting in a therapist's chair, saying 'I just feel so empty inside' with a pit-sized hole in its center. The therapist, a spoon, scribbles notes.",
                title: "Nuanced Conceptualization",
                info: "DALL·E 3 captures subtle humor and complex metaphors. It understands the relationship between objects, such as the avocado's 'emptiness' and the spoon-therapist's role, with perfect conceptual clarity.",
                energy: "Creative Logic",
                energyPoints: [30, 50, 40, 70, 80, 90, 100, 80, 60, 40],
                bgColor: "#f0fdf4",
                textColor: "#000",
                headerCol: "rgba(22, 163, 74, 0.1)",
                imageSrc: "/gemini.svg",
                mediaType: 'image'
            },
            {
                prompt: "A 2D animation of a folk music band composed of anthropomorphic autumn leaves, each playing traditional bluegrass instruments, amidst a rustic forest setting.",
                title: "Stylistic Versatility",
                info: "From 2D animation to expressive oil paintings, DALL·E 3 follows stylistic instructions with high fidelity. It accurately renders complex group scenes with varied characters and detailed environmental lighting.",
                energy: "Artistic Max",
                energyPoints: [50, 60, 70, 80, 90, 100, 95, 85, 75, 65],
                bgColor: "#fff7ed",
                textColor: "#000",
                headerCol: "rgba(234, 88, 12, 0.1)",
                imageSrc: "/vite.svg",
                mediaType: 'image'
            },
            {
                prompt: "A middle-aged Tongan woman twirls against a deep black backdrop. Her attire, like marble and porcelain shards, catches the light, creating a dreamlike scene.",
                title: "Lighting & Texture",
                info: "Experience superior rendering of complex materials and light interactions. DALL·E 3 manages the contrast between the rich, glowing skin and the sharp, reflective porcelain shards with photographic precision.",
                energy: "Visual Depth",
                energyPoints: [20, 40, 60, 80, 100, 90, 70, 50, 30, 10],
                bgColor: "#000",
                textColor: "#fff",
                headerCol: "rgba(255, 255, 255, 0.1)",
                imageSrc: "/google-logo.svg",
                mediaType: 'image'
            },
            {
                prompt: "Photo of a lychee-inspired spherical chair, with a bumpy white exterior and plush interior, set against a tropical wallpaper.",
                title: "Design Intuition",
                info: "Perfect for industrial and interior design concept exploration. DALL·E 3 understands the physical textures of surfaces and how they should look in a professionally composed photograph.",
                energy: "Design Pro",
                energyPoints: [80, 85, 90, 95, 98, 100, 95, 90, 85, 80],
                bgColor: "#fdf2f8",
                textColor: "#000",
                headerCol: "rgba(219, 39, 119, 0.1)",
                imageSrc: "/typescript.svg",
                mediaType: 'image'
            }
        ],
        benefits: [
            {
                title: 'Nuance and Detail Adherence',
                desc: 'DALL·E 3 represents a significant leap in the ability of AI to follow complex, detailed instructions. Unlike previous models that might ignore certain words or descriptions, DALL·E 3 pays attention to every nuance of your prompt. This means you no longer need to learn "prompt engineering" or specialized hacks; you can simply describe your vision in natural language and trust the model to render it with exceptional accuracy and conceptual integrity. This opens up creative expression to anyone who can describe their thoughts in words, democratizing high-end digital artistry for the world.'
            },
            {
                title: 'ChatGPT Brainstorming Partner',
                desc: 'Built natively on the ChatGPT platform, DALL·E 3 allows for a conversational creative process. You can ask ChatGPT to help you come up with ideas or refine existing ones. ChatGPT will automatically generate tailored, detailed prompts for DALL·E 3, acting as a translator for your creative vision. If an image is almost perfect but needs a small adjustment, you can simply ask for the change in a few words, making the creative cycle faster, more intuitive, and highly collaborative. This synergy between language and vision models marks a new era in interactive AI assistance.'
            },
            {
                title: 'Commercial Ownership Rights',
                desc: 'OpenAI provides users with full ownership of the images they create with DALL·E 3. You do not need OpenAI\'s permission to print, sell, or use your generated visuals for any commercial purpose. This makes DALL·E 3 an ideal tool for professional designers, marketers, and entrepreneurs who need high-quality, unique assets for their business ventures, ensuring that your creative output is truly your own to utilize as you see fit. Whether it is for a product launch or a digital marketing campaign, your creations are legally yours to command and monetize without restriction.'
            },
            {
                title: 'Advanced Safety Mitigations',
                desc: 'Safety is a core component of DALL·E 3. The model features advanced protections designed to prevent the generation of harmful content, propaganda, or misinformation. It is specifically programmed to refuse requests for images of public figures by name and has been extensively tested by "red teams" to identify and mitigate biases. This ensures a responsible creative environment where the power of generative AI is balanced with the need for digital integrity and public safety. By building safety into the latent space of the model, OpenAI provides a secure platform for all ages and industries.'
            },
            {
                title: 'Creative Control and Artist Rights',
                desc: 'DALL·E 3 is engineered to respect the rights of creators. The model is designed to refuse requests to generate images in the specific style of a living artist, protecting individual artistic identities. Furthermore, OpenAI has implemented mechanisms for creators to opt-out their images from future training data. This commitment to creative control and intellectual property rights ensures a more ethical and sustainable relationship between AI developers and the global artistic community, fostering a future where AI and human creators can thrive together in a mutually respectful and innovative environment.'
            }
        ],
        spec: {
            releaseDate: 'October 2023',
            provider: 'OpenAI',
            type: 'Text-to-Image',
            status: 'Active',
            speed: 4,
            featureTiles: [
                { title: 'ChatGPT Native', desc: 'Seamlessly brainstorm and refine your visual concepts through natural conversation with ChatGPT.' },
                { title: 'Nuance Expert', desc: 'Superior adherence to complex instructions, ensuring no part of your creative request is ignored.' }
            ]
        },
        explore: [
            { name: 'DALL·E 3', category: 'image', provider: 'OpenAI' },
            { name: 'Nano Banana 2', category: 'image', provider: 'Google' },
            { name: 'Sora 2 Pro', category: 'video', provider: 'OpenAI' },
            { name: 'GPT Image 1.5', category: 'image', provider: 'OpenAI' },
            { name: 'Gemini 3.1 Pro', category: 'text', provider: 'Google' }
        ]
    },
    'gpt-5-4': {
        id: 'gpt-5-4',
        title: 'GPT-5.4 - OpenAI Flagship Agentic AI & AGI Ready Model',
        metaDescription: 'Experience GPT-5.4 by OpenAI, featuring a 2 million token context window, native computer use, and PhD-level reasoning for autonomous software engineering.',
        canonical: 'https://fotohub.app/gpt-5-4',
        ogTitle: 'GPT-5.4: Beyond Human Intelligence',
        ogDescription: 'The most powerful AI model ever built. Native computer use, 2M context, and perfect reasoning.',
        description: 'GPT-5.4 represents the ultimate milestone in OpenAI\'s mission to achieve Artificial General Intelligence (AGI). It is not merely a language model, but a multimodal agentic system designed to solve the most complex challenges humanity faces. With its native Computer Use capabilities, GPT-5.4 can navigate any digital interface, from professional IDEs to enterprise cloud consoles, executing multi-step workflows exactly like a high-level human engineer. Its unprecedented 2 million token context window allows it to ingest entire repositories or massive research datasets, maintaining perfect coherence and providing deep, actionable insights. GPT-5.4 is the definitive partner for frontier research, autonomous coding, and global strategic planning, offering a level of reliable, verifiable reasoning that sets a new industry standard for intelligence and productivity. By integrating advanced Chain-of-Thought processing, it provides a transparent and audit-ready reasoning path for every decision it makes.',
        specIntro: 'The GPT-5.4 architecture introduces a hierarchical agentic layer that allows the model to manage sub-processes and verify its own reasoning steps in real-time. By utilizing a massive 2-million token attention mechanism, the model maintains a persistent global state that enables it to understand long-range dependencies in complex software projects and scientific research papers. The native Computer Use interface is powered by a specialized visual-tactile encoder that translates GUI layouts into actionable symbolic maps, allowing the agent to interact with any legacy or modern software suite with the same precision and error-recovery capabilities as a senior human engineer.',
        logo: { src: '/openai.svg', alt: 'OpenAI Logo' },
        hero: {
            title: 'GPT-5.4 \n\nBeyond Intelligence',
            subtitle: 'Native Computer Use & Human-Level Reasoning',
            footerLines: [
                'State-of-the-art 2 million token context window.',
                'Integrated Chain-of-Thought for verifiable logic.'
            ]
        },
        bubble: {
            logoSrc: '/openai.svg',
            title: 'OpenAI Frontier',
            desc: 'GPT-5.4 is the apex of agentic reasoning, a model designed to see, hear, and act with human-level precision. It can manage entire software projects autonomously, solve PhD-level mathematical problems, and provide strategic guidance across any domain, all while maintaining a massive context of up to 2 million tokens for unmatched situational awareness. It represents a paradigm shift from models that simply talk to models that can actively execute complex plans in the digital world.'
        },
        models: [
            { name: 'GPT-5.4', badge: 'Flagship', icon: '/openai.svg' },
            { name: 'GPT-5.3 Thinking', badge: 'Reasoning', icon: '/openai.svg' },
            { name: 'GPT-5.3 Instant', badge: 'Fast', icon: '/openai.svg' }
        ],
        tips: [
            {
                prompt: "Show me a detailed comparison of quantum computing algorithms versus classical ones.",
                title: "Advanced Reasoning",
                info: "GPT-5.4 excels at complex technical comparisons, maintaining precision across deep hierarchies of logic.",
                energy: "Low Latency",
                energyPoints: [85, 88, 92, 90, 87, 89, 94, 91, 88, 90],
                bgColor: "#0a0a0a",
                headerCol: "#fff",
                textColor: "#fff",
                mediaType: "text"
            },
            {
                prompt: "Build a high-end, professional Landing Page for a fintech startup using modern HTML5, CSS Grid, and vanilla JavaScript for animations. The code must be complete and ready for production.",
                title: "Full Project Synthesis",
                info: "GPT-5.4 doesn't just write snippets; it architectures entire ready-to-deploy websites with best practices in SEO and performance.",
                energy: "Production Ready",
                energyPoints: [95, 98, 99, 97, 96, 98, 100, 99, 97, 98],
                bgColor: "#0d1117",
                headerCol: "#fff",
                textColor: "#fff",
                mediaType: "code",
                codeFiles: [
                    {
                        name: "index.html",
                        content: `<!DOCTYPE html>\n<html lang="en">\n<head>\n    <meta charset="UTF-8">\n    <meta name="viewport" content="width=device-width, initial-scale=1.0">\n    <title>FinTech Elite | Future of Banking</title>\n    <link rel="stylesheet" href="style.css">\n</head>\n<body>\n    <nav class="navbar">\n        <div class="logo">ELITE</div>\n        <ul class="nav-links">\n            <li><a href="#features">Features</a></li>\n            <li><a href="#security">Security</a></li>\n            <li><button class="btn-primary">Open Account</button></li>\n        </ul>\n    </nav>\n    <main class="hero">\n        <h1>Intelligence in Every Transaction.</h1>\n        <p>The world's first AI-governed banking platform for the digital elite.</p>\n    </main>\n    <script src="app.js"></script>\n</body>\n</html>`
                    },
                    {
                        name: "style.css",
                        content: `* { box-sizing: border-box; margin: 0; }\nbody { background: #000; color: #fff; font-family: 'Inter', sans-serif; }\n.navbar { display: flex; justify-content: space-between; padding: 2rem 5%; }\n.hero { height: 80vh; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; }\nh1 { font-size: 5rem; letter-spacing: -2px; }\n.btn-primary { background: #fff; color: #000; border: none; padding: 1rem 2rem; border-radius: 50px; cursor: pointer; }`
                    },
                    {
                        name: "app.js",
                        content: `document.addEventListener('DOMContentLoaded', () => {\n    const title = document.querySelector('h1');\n    title.style.opacity = '0';\n    setTimeout(() => {\n        title.style.transition = 'opacity 2s ease, transform 2s ease';\n        title.style.opacity = '1';\n        title.style.transform = 'translateY(0)';\n    }, 500);\n});`
                    }
                ]
            },
            {
                prompt: "Cyberpunk Tokyo street, neon signs reflecting in puddles, cinematic lighting, 8k, Sora 2 Pro engine.",
                title: "Sora 2 Video Engine",
                info: "Integrated Sora 2 Pro allows GPT-5.4 to conceptualize and direct cinematic video sequences with physics-perfect realism.",
                energy: "Ultra High",
                energyPoints: [40, 60, 80, 95, 100, 90, 70, 50, 30, 20],
                bgColor: "#1a0505",
                headerCol: "#fff",
                textColor: "#fff",
                mediaType: "video",
                videoSrc: "/sora-2/Vikings Go To War.mp4"
            },
            {
                prompt: "Create a modern TODO application using React and TypeScript. Include features like task persistence, filtering, and a clean glassmorphism UI.",
                title: "React Engineering",
                info: "Beyond snippets: GPT-5.4 architectures entire React applications with clean code principles and robust, type-safe structures.",
                energy: "Stable Logic",
                energyPoints: [70, 75, 72, 78, 80, 75, 73, 77, 79, 75],
                bgColor: "#010409",
                headerCol: "#fff",
                textColor: "#fff",
                mediaType: "code",
                codeFiles: [
                    {
                        name: "App.tsx",
                        content: `import React, { useState, useEffect } from 'react';\nimport './App.css';\n\ninterface Todo { id: number; text: string; done: boolean; }\n\nexport default function App() {\n  const [todos, setTodos] = useState<Todo[]>([]);\n\n  const addTask = (text: string) => {\n    const newTodo = { id: Date.now(), text, done: false };\n    setTodos([...todos, newTodo]);\n  };\n\n  return (\n    <div className=\"app-container\">\n      <h1>Deep Tasks</h1>\n      <TodoList todos={todos} onToggle={(id) => {}} />\n    </div>\n  );\n}`
                    },
                    {
                        name: "TodoList.tsx",
                        content: `import React from 'react';\n\nexport const TodoList = ({ todos, onToggle }) => (\n  <ul className=\"todo-list\">\n    {todos.map(todo => (\n      <li key={todo.id} className={todo.done ? 'done' : ''}>\n        {todo.text}\n      </li>\n    ))}\n  </ul>\n);`
                    }
                ]
            },
            {
                prompt: "Triple axel on ice, slow motion, crystalline ice shards, extreme close up, professional broadcast quality.",
                title: "Kinetic Realism",
                info: "Witness unparalleled detail as GPT-5.4 directs Sora 2 Pro to create breathtaking, physically accurate motion captures.",
                energy: "Max Quality",
                energyPoints: [60, 80, 100, 85, 70, 90, 100, 95, 80, 75],
                bgColor: "#0a0a0a",
                headerCol: "#fff",
                textColor: "#fff",
                mediaType: "video",
                videoSrc: "/sora-2/triple_axel.mp4"
            }
        ],
        benefits: [
            {
                title: 'Native Computer Use',
                desc: 'GPT-5.4 is equipped with the revolutionary ability to control computer interfaces directly. It can move cursors, click buttons, and type text within any application, allowing it to perform complex, multi-app workflows that were previously impossible for AI. This makes it an invaluable asset for automating repetitive tasks, managing cloud infrastructure, or even performing end-to-end software testing with the same intuition and flexibility as a human operator. The model understands screen layouts and can navigate through nested menus, making it a truly universal digital agent for all software platforms.'
            },
            {
                title: 'Massive 2M Context Window',
                desc: 'With a context window of 2 million tokens, GPT-5.4 has the unprecedented ability to "remember" and analyze enormous amounts of data in a single session. This allows the model to ingest entire codebases, thousands of pages of legal documentation, or massive scientific datasets without losing track of details. It enables a level of project-wide analysis and global coherence that allows for deeper insights and more accurate conclusions across complex, long-form tasks. This massive memory allows for a seamless integration of project history and future goals into every response, ensuring nothing is ever missed.'
            },
            {
                title: 'Verifiable Chain-of-Thought',
                desc: 'GPT-5.4 integrates an advanced Chain-of-Thought reasoning process that is both visible and verifiable. By breaking down complex problems into logical, sequential steps, the model ensures much higher accuracy and allows users to follow its thinking process. This transparency is crucial for high-stakes domains like medicine, law, and engineering, where understanding the "how" and "why" behind an AI\'s conclusion is just as important as the conclusion itself. It provides an audit trail for complex decisions, ensuring safety and accountability in enterprise environments and research facilities around the globe.'
            },
            {
                title: 'Autonomous SWE-Bench Leader',
                desc: 'This model is specifically optimized for software engineering, achieving top-tier results on the SWE-Bench benchmark. It can autonomously identify bugs, suggest architectural improvements, and write production-ready code in multiple languages. Its ability to understand complex system dependencies and manage multi-file changes makes it the ultimate co-pilot for developers, significantly accelerating the software development lifecycle while maintaining high code quality. It can act as a senior architect, reviewing code and ensuring best practices are followed across the entire stack, from frontend to cloud infra.'
            },
            {
                title: 'AGI-Level Reasoning Depth',
                desc: 'GPT-5.4 pushes the boundaries of PhD-level reasoning, demonstrating a deep understanding of abstract concepts, complex mathematics, and formal logic. It can act as a high-level research partner, helping scientists formulate hypotheses, design experiments, and analyze results with extreme precision. This level of intellectual depth brings us closer than ever to Artificial General Intelligence, providing a universal tool for solving the world\'s most difficult and meaningful problems. Whether it is solving equations or strategizing global logistics, GPT-5.4 offers a depth of insight that rivals human expertise and pushes human capability forward.'
            }
        ],
        spec: {
            releaseDate: 'March 2026',
            provider: 'OpenAI',
            type: 'Agentic / Multimodal',
            status: 'Active',
            speed: 5,
            contextWindow: '2M Tokens',
            featureTiles: [
                { title: 'AGI-Ready Architecture', desc: 'Our most advanced system, achieving human-level performance across all standardized reasoning and planning benchmarks.' },
                { title: 'Enterprise Privacy', desc: 'Built with the highest security standards, ensuring your massive data remains private and protected at every step of the process.' }
            ]
        },
        explore: [
            { name: 'GPT-5.4', category: 'text', provider: 'OpenAI' },
            { name: 'Nano Banana 2', category: 'image', provider: 'Google' },
            { name: 'Sora 2 Pro', category: 'video', provider: 'OpenAI' },
            { name: 'Gemini 3.1 Pro', category: 'text', provider: 'Google' },
            { name: 'DALL·E 3', category: 'image', provider: 'OpenAI' }
        ]
    },
    'gemini-3.1-pro': {
        id: 'gemini-3.1-pro',
        title: 'Gemini 3.1 Pro - Google Frontier AI Reasoning & Agentic Workflows',
        metaDescription: 'Discover Gemini 3.1 Pro by Google, the powerhouse for software engineering and long-context agentic workflows with a 1M token window.',
        canonical: 'https://fotohub.app/gemini-3.1-pro',
        ogTitle: 'Gemini 3.1 Pro: The Reasoning Powerhouse',
        ogDescription: 'Google\'s best model for complex coding and agentic tasks. 1M context and unmatched fidelity.',
        description: 'Gemini 3.1 Pro is Google\'s most sophisticated reasoning model, specifically engineered to power the next generation of agentic workflows and software engineering tasks. Built on a refined multimodal architecture, it excels at managing complex, multi-step reasoning loops with a focus on tool utilization and high-precision instruction following. With its massive 1 million token context window, Gemini 3.1 Pro can maintain deep coherence across entire project ecosystems, performing comprehensive architectural audits and security checks with pinpoint accuracy. It is designed to minimize hallucinations while maximizing logical output, making it the preferred choice for professional-grade SWE-Bench tasks, deep research, and the management of autonomous enterprise systems. Gemini 3.1 Pro represents the pinnacle of Google\'s frontier research, providing a dependable and highly capable partner for the most demanding digital challenges. It continuously learns from massive datasets to provide the most current and contextually relevant insights across all professional domains.',
        specIntro: 'Gemini 3.1 Pro leverages a proprietary Mixture-of-Experts (MoE) architecture that has been fine-tuned for high-fidelity reasoning and tool-calling accuracy. The 1-million token context window is supported by a state-of-the-art retrieval-augmented generation (RAG) system that allows for near-instantaneous access to any part of the ingested data without significant latency. The model\'s native multimodality is integrated at the foundational level, allowing for cross-domain reasoning where text, code, and visual data are processed in a single, unified cognitive space, ensuring maximum instruction following and minimal cognitive drift during long-horizon tasks.',
        logo: { src: '/gemini.svg', alt: 'Google Gemini Logo' },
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
            desc: 'Gemini 3.1 Pro is a smarter, more focused model designed for high-precision problem-solving. It excels in complex "vibe coding" tasks, high-fidelity software engineering, and dependable agentic workflows, offering a 1 million token context window that allows it to maintain perfect coherence across vast amounts of data and long-term project goals. It is the cornerstone of the Google AI ecosystem, designed to act as a reliable cognitive engine for professional builders.'
        },
        models: [
            { name: 'Gemini 3.1 Pro', badge: 'Frontier', icon: '/gemini.svg' },
            { name: 'Gemini 3 Pro', badge: 'Reasoning', icon: '/gemini.svg' }
        ],
        tips: [
            {
                prompt: "Analyze this entire codebase and identify potential race conditions in the polling logic.",
                title: "Deep Repository Analysis",
                info: "Gemini 3.1 Pro can ingest 1M+ tokens. Paste entire modules to get context-aware architectural feedback, identify subtle bugs, and perform comprehensive security audits with high instruction fidelity.",
                energy: "Deep Analytical",
                energyPoints: [50, 52, 55, 60, 65, 70, 75, 80, 85, 90],
                bgColor: "#f8f9fa",
                textColor: "#000",
                headerCol: "rgba(66, 133, 244, 0.05)",
                codeSnippet: "function auditSecurity(code) {\n  // Analyzing multi-step workflows...\n  return deepIntelligence.detectVulnerabilities(code);\n}",
                mediaType: 'code'
            }
        ],
        benefits: [
            {
                title: 'Autonomous Coding Leader',
                desc: 'Gemini 3.1 Pro is specifically optimized for professional software engineering tasks. It consistently achieves leading results on real-world benchmarks, demonstrating an ability to debug complex systems, suggest architectural improvements, and write clean, production-ready code. Its deep understanding of system dependencies makes it an invaluable tool for developers looking to accelerate their workflow without compromising on quality or security. It acts as an integrated part of the development cycle, anticipating needs and providing solutions before problems arise and saving thousands of engineering hours.'
            },
            {
                title: '1M Token Context Mastery',
                desc: 'The model\'s industry-leading 1 million token context window allows it to retain and analyze enormous amounts of information simultaneously. Whether you are reviewing an entire repository, a massive legal contract, or a year\'s worth of research papers, Gemini 3.1 Pro maintains perfect situational awareness. This allows for more coherent summaries, more accurate cross-referencing, and a deeper level of insight than models with smaller context capacities. You can trust the model to remember connections between the first and last pages of even the largest documents without loss of detail.'
            },
            {
                title: 'High-Fidelity Reasoner',
                desc: 'Engineered to minimize hallucinations, Gemini 3.1 Pro provides a highly dependable output for data-intensive and logical analysis tasks. It follows complex instructions with extreme fidelity, ensuring that conclusions are based strictly on provided data and logical principles. This makes it an essential tool for high-stakes environments where factual accuracy and robust procedural reasoning are the primary requirements. The model provides clear, cited responses that allow users to verify information quickly and easily across many domains and languages.'
            },
            {
                title: 'Exceptional Tool Utilization',
                desc: 'Gemini 3.1 Pro is designed from the ground up to interact with external tools and APIs with high precision. It can generate accurate function calls, manage multi-step tool workflows, and synthesize outputs from various external sources into a single, coherent response. This capability is at the heart of its agentic power, allowing it to act as a central controller for complex, automated digital processes. It handles the nuances of API calls and data formatting with the precision of a human developer and the speed of a machine.'
            },
            {
                title: 'Unified Multimodal Graph',
                desc: 'As a native multimodal model, Gemini 3.1 Pro processes text, images, video, and audio as a single, unified language. This allows for deep cross-domain reasoning, such as explaining a complex diagram, summarizing a technical video, or identifying patterns across various media types. This holistic understanding provides a more human-like intuition and a more versatile toolset for solving diverse, real-world problems. It bridges the gap between different data formats, providing a complete picture of complex challenges and enabling deeper human-machine collaboration.'
            }
        ],
        spec: {
            releaseDate: 'February 19, 2026',
            provider: 'Google',
            type: 'Reasoning / Agentic',
            status: 'Preview',
            speed: 4,
            contextWindow: '1M Tokens',
            featureTiles: [
                { title: 'SWE-Bench Champion', desc: 'The leading model for complex repository-wide software engineering and debugging tasks.' },
                { title: 'Minimal Hallucination', desc: 'Advanced internal verification loops ensure high factual accuracy in data-intensive tasks.' }
            ]
        },
        explore: [
            { name: 'Gemini 3.1 Pro', category: 'text', provider: 'Google' },
            { name: 'Nano Banana 2', category: 'image', provider: 'Google' },
            { name: 'Veo 3.1', category: 'video', provider: 'Google' },
            { name: 'Sora 2 Pro', category: 'video', provider: 'OpenAI' },
            { name: 'GPT-5.4', category: 'text', provider: 'OpenAI' },
            { name: 'DALL·E 3', category: 'image', provider: 'OpenAI' }
        ]
    }
};
