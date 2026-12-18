


import {
    SiPython,
    SiDocker,
    SiKubernetes,
    SiAmazon,
    SiTerraform,
    SiJenkins,
    SiGit,
    SiAnsible,
    SiReact,
    SiNextdotjs,
    SiLinux,
    SiPrometheus,
    SiGrafana,
    SiGnubash,
    SiJavascript,
    SiHtml5,
    SiCss3,
    SiTypescript,
    SiTailwindcss,
    SiNodedotjs,
    SiMongodb,
    SiPostgresql,
    SiRedis,
    SiAwslambda,
    SiSocketdotio,
    SiNginx,
    SiAmazons3,
    SiRazorpay,
    SiCloudflare,
    SiAuth0,
    SiAnthropic,
    SiGithubcopilot,
    SiOpenai,
    SiMysql,
    SiGooglecloud,
    SiPhp,
    SiBun,
    SiHono,
    SiZod,
    SiTelegram,
    SiWhatsapp,
    SiFfmpeg,
    SiExpress,
    SiPrisma,
    SiCloudinary,
    SiGithubactions,
    SiSentry,
    SiGooglemaps,
    SiGooglegemini,
    SiHuggingface,
    SiLangchain,
    SiOllama,
    SiFastapi,
    SiGraphql,
    SiVercel,
    SiDrizzle
} from 'react-icons/si';
import {
    FaServer, FaCode, FaLock, FaSpaceShuttle, FaMousePointer, FaRobot,
    FaBrain, FaSearch, FaEnvelope, FaCogs, FaBolt, FaDatabase, FaPlug,
    FaProjectDiagram, FaRoute, FaUsers, FaLayerGroup, FaVectorSquare,
    FaSortAmountUp, FaChartLine, FaCheckDouble, FaShieldAlt, FaMicrophone, FaGlobe
} from 'react-icons/fa';
import { GiRabbit } from 'react-icons/gi';
import Image from 'next/image';
import { SpotlightCard } from './MotionPrimitives';

const CustomAntigravityIcon = (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 24 24" {...props}>
        <path d="m19.94,20.59c1.09.82,2.73.27,1.23-1.23-4.5-4.36-3.55-16.36-9.14-16.36S7.39,15,2.89,19.36c-1.64,1.64.14,2.05,1.23,1.23,4.23-2.86,3.95-7.91,7.91-7.91s3.68,5.05,7.91,7.91Z" />
    </svg>
);

const CustomCursorIcon = (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 24 24" {...props}>
        <path d="m20.42,6.73L12.42,2.11c-.26-.15-.57-.15-.83,0L3.58,6.73c-.22.12-.35.36-.35.61v9.32c0,.25.13.48.35.61l8.01,4.62c.26.15.57.15.83,0l8.01-4.62c.22-.12.35-.36.35-.61V7.34c0-.25-.13-.48-.35-.61h0Zm-.5.98h0s-7.73,13.39-7.73,13.39c-.05.09-.19.05-.19-.05v-8.77c0-.18-.09-.34-.25-.43l-7.59-4.38c-.09-.05-.05-.19.05-.19h15.46c.22,0,.36.24.25.43Z" />
    </svg>
);

const CustomKiroIcon = (props: any) => (
    <svg width="1em" height="1em" viewBox="0 0 1200 1200" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <rect width="1200" height="1200" rx="260" fill="#9046FF" />
        <mask id="mask_kiro" style={{ maskType: 'luminance' }} maskUnits="userSpaceOnUse" x="272" y="202" width="655" height="796">
            <path d="M926.578 202.793H272.637V997.857H926.578V202.793Z" fill="white" />
        </mask>
        <g mask="url(#mask_kiro)">
            <path d="M398.554 818.914C316.315 1001.03 491.477 1046.74 620.672 940.156C658.687 1059.66 801.052 970.473 852.234 877.795C964.787 673.567 919.318 465.357 907.64 422.374C827.637 129.443 427.623 128.946 358.8 423.865C342.651 475.544 342.402 534.18 333.458 595.051C328.986 625.86 325.507 645.488 313.83 677.785C306.873 696.424 297.68 712.819 282.773 740.645C259.915 783.881 269.604 867.113 387.87 823.883L399.051 818.914H398.554Z" fill="white" />
            <path d="M636.123 549.353C603.328 549.353 598.359 510.097 598.359 486.742C598.359 465.623 602.086 448.977 609.293 438.293C615.504 428.852 624.697 424.131 636.123 424.131C647.555 424.131 657.492 428.852 664.447 438.541C672.398 449.474 676.623 466.12 676.623 486.742C676.623 525.998 661.471 549.353 636.375 549.353H636.123Z" fill="black" />
            <path d="M771.24 549.353C738.445 549.353 733.477 510.097 733.477 486.742C733.477 465.623 737.203 448.977 744.41 438.293C750.621 428.852 759.814 424.131 771.24 424.131C782.672 424.131 792.609 428.852 799.564 438.541C807.516 449.474 811.74 466.12 811.74 486.742C811.74 525.998 796.588 549.353 771.492 549.353H771.24Z" fill="black" />
        </g>
    </svg>
);

const CustomMoltbotIcon = (props: any) => (
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" {...props}>
        <defs>
            <linearGradient id="moltbot-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ff4d4d" />
                <stop offset="100%" stopColor="#991b1b" />
            </linearGradient>
        </defs>
        <path d="M60 10 C30 10 15 35 15 55 C15 75 30 95 45 100 C50 100 55 103 60 106 C65 103 70 100 75 100 C90 95 105 75 105 55 C105 35 90 10 60 10 Z M45 100 C50 100 55 103 60 106 C65 103 70 100 75 100 C70 108 65 110 60 110 C55 110 50 108 45 100 Z" fill="url(#moltbot-gradient)" fillRule="evenodd" />
        <path d="M3 50 A 6,6 0 0,1 11 50 A 6,6 0 0,1 19 50 C 19,56 15,62 11,65 C 7,62 3,56 3,50 Z" fill="url(#moltbot-gradient)" />
        <path d="M101 50 A 6,6 0 0,1 109 50 A 6,6 0 0,1 117 50 C 117,56 113,62 109,65 C 105,62 101,56 101,50 Z" fill="url(#moltbot-gradient)" />
        <path d="M48 14 Q38 4 34 8" stroke="#ff4d4d" strokeWidth="5" strokeLinecap="round" />
        <path d="M72 14 Q82 4 86 8" stroke="#ff4d4d" strokeWidth="5" strokeLinecap="round" />
        <circle cx="48" cy="36" r="6" fill="#050810" />
        <circle cx="72" cy="36" r="6" fill="#050810" />
        <circle cx="49" cy="35" r="2.5" fill="#ffffff" />
        <circle cx="73" cy="35" r="2.5" fill="#ffffff" />
    </svg>
);

const BullMQIcon = ({ className, style }: any) => (
    <div className={`relative w-[1em] h-[1em] ${className}`} style={style}>
        <Image src="/images/bullmq-logo.webp" alt="BullMQ" fill sizes="40px" className="object-contain" />
    </div>
);

const MicroservicesIcon = ({ className, style }: any) => (
    <div className={`relative w-[1em] h-[1em] ${className}`} style={style}>
        <Image src="/images/microservices.webp" alt="Microservices" fill sizes="40px" className="object-contain" />
    </div>
);

// Map icon strings to React Icons and their brand colors
const IconData: { [key: string]: { icon: any; color: string; className?: string } } = {
    SiPython: { icon: SiPython, color: "#3776AB" },
    SiDocker: { icon: SiDocker, color: "#2496ED" },
    SiKubernetes: { icon: SiKubernetes, color: "#326CE5" },
    SiAmazonaws: { icon: SiAmazon, color: "#FF9900" },
    SiTerraform: { icon: SiTerraform, color: "#7B42BC" },
    SiJenkins: { icon: SiJenkins, color: "#D24939" },
    SiGit: { icon: SiGit, color: "#F05032" },
    SiAnsible: { icon: SiAnsible, color: "#EE0000" },
    SiReact: { icon: SiReact, color: "#61DAFB" },
    SiNextdotjs: { icon: SiNextdotjs, color: "" },
    SiLinux: { icon: SiLinux, color: "#FCC624" },
    SiPrometheus: { icon: SiPrometheus, color: "#E6522C" },
    SiGrafana: { icon: SiGrafana, color: "#F46800" },
    SiGnubash: { icon: SiGnubash, color: "#4EAA25" },
    SiJavascript: { icon: SiJavascript, color: "#F7DF1E" },
    SiHtml5: { icon: SiHtml5, color: "#E34F26" },
    SiCss3: { icon: SiCss3, color: "#1572B6" },
    SiTypescript: { icon: SiTypescript, color: "#3178C6" },
    SiTailwindcss: { icon: SiTailwindcss, color: "#06B6D4" },
    SiNodedotjs: { icon: SiNodedotjs, color: "#339933" },
    SiMongodb: { icon: SiMongodb, color: "#47A248" },
    SiPostgresql: { icon: SiPostgresql, color: "#4169E1" },
    SiRedis: { icon: SiRedis, color: "#DC382D" },
    FaServer: { icon: FaServer, color: "#333333" },
    FaCode: { icon: FaCode, color: "#A0A0A0" },
    SiAuth0: { icon: SiAuth0, color: "#EB5424" },
    SiAwslambda: { icon: SiAwslambda, color: "#FF9900" },
    FaLock: { icon: FaLock, color: "#A0A0A0" },
    SiSocketdotio: { icon: SiSocketdotio, color: "#010101" },
    SiCloudflare: { icon: SiCloudflare, color: "#F38020" },
    SiRazorpay: { icon: SiRazorpay, color: "#3395FF" },
    SiAmazons3: { icon: SiAmazons3, color: "#569A31" },
    SiNginx: { icon: SiNginx, color: "#009639" },
    FaSpaceShuttle: { icon: CustomAntigravityIcon, color: "#ffffff" },
    FaMousePointer: { icon: CustomCursorIcon, color: "#cbd5e1" },
    FaRobot: { icon: CustomKiroIcon, color: "" },
    SiMoltbot: { icon: CustomMoltbotIcon, color: "" },
    SiAnthropic: { icon: SiAnthropic, color: "#d97757" },
    SiGithubcopilot: { icon: SiGithubcopilot, color: "#ffffff" },
    SiOpenai: { icon: SiOpenai, color: "#00a67e" },
    GiRabbit: { icon: GiRabbit, color: "#ffffff" },
    SiBullmq: { icon: BullMQIcon, color: "" },
    SiMicroservices: { icon: MicroservicesIcon, color: "" },
    SiMysql: { icon: SiMysql, color: "#4479A1" },
    SiGooglecloud: { icon: SiGooglecloud, color: "#4285F4" },
    SiPhp: { icon: SiPhp, color: "#777BB4" },
    FaBrain: { icon: FaBrain, color: "#9046FF" },
    SiBun: { icon: SiBun, color: "#FBF0DF" },
    SiHono: { icon: SiHono, color: "#E36002" },
    SiZod: { icon: SiZod, color: "#3E67B1" },
    SiTelegram: { icon: SiTelegram, color: "#26A5E4" },
    SiWhatsapp: { icon: SiWhatsapp, color: "#25D366" },
    SiFfmpeg: { icon: SiFfmpeg, color: "#007808" },
    FaSearch: { icon: FaSearch, color: "#E94E4C" },
    SiExpress: { icon: SiExpress, color: "#ffffff" },
    SiPrisma: { icon: SiPrisma, color: "#2D3748" },
    SiCloudinary: { icon: SiCloudinary, color: "#3448C5" },
    SiGithubactions: { icon: SiGithubactions, color: "#2088FF" },
    SiSentry: { icon: SiSentry, color: "#362D59" },
    SiGooglemaps: { icon: SiGooglemaps, color: "#4285F4" },
    FaEnvelope: { icon: FaEnvelope, color: "#EA4335" },
    SiGooglegemini: { icon: SiGooglegemini, color: "#8E75B2" },
    FaCogs: { icon: FaCogs, color: "#38bdf8" },
    CustomAntigravity: { icon: CustomAntigravityIcon, color: "#ffffff" },
    CustomCursor: { icon: CustomCursorIcon, color: "#cbd5e1" },
    SiHuggingface: { icon: SiHuggingface, color: "#FFD21E" },
    SiLangchain: { icon: SiLangchain, color: "#1C3C3C" },
    SiOllama: { icon: SiOllama, color: "#ffffff" },
    SiFastapi: { icon: SiFastapi, color: "#009688" },
    SiGraphql: { icon: SiGraphql, color: "#E10098" },
    SiVercel: { icon: SiVercel, color: "#ffffff" },
    SiDrizzle: { icon: SiDrizzle, color: "#C5F74F" },
    FaBolt: { icon: FaBolt, color: "#F55036" },
    FaDatabase: { icon: FaDatabase, color: "#60A5FA" },
    FaPlug: { icon: FaPlug, color: "#A78BFA" },
    FaProjectDiagram: { icon: FaProjectDiagram, color: "#38BDF8" },
    FaRoute: { icon: FaRoute, color: "#F472B6" },
    FaUsers: { icon: FaUsers, color: "#FB923C" },
    FaLayerGroup: { icon: FaLayerGroup, color: "#FACC15" },
    FaVectorSquare: { icon: FaVectorSquare, color: "#34D399" },
    FaSortAmountUp: { icon: FaSortAmountUp, color: "#818CF8" },
    FaChartLine: { icon: FaChartLine, color: "#2DD4BF" },
    FaCheckDouble: { icon: FaCheckDouble, color: "#4ADE80" },
    FaShieldAlt: { icon: FaShieldAlt, color: "#F87171" },
    FaMicrophone: { icon: FaMicrophone, color: "#C084FC" },
    FaGlobe: { icon: FaGlobe, color: "#60A5FA" }
};

interface TechStackProps {
    data: {
        fullStack: { name: string; icon: string }[];
        devOpsLearning: { name: string; icon: string; status?: string; blur?: boolean }[];
        ai?: { name: string; icon: string; status?: string; blur?: boolean }[];
    };
}

const TechStack = ({ data }: TechStackProps) => {
    const renderTechGrid = (items: any[]) => {
        // Sort items: non-blurred first, blurred last
        const sortedItems = [...items].sort((a, b) => (a.blur === b.blur ? 0 : a.blur ? 1 : -1));

        return (
            <div className="flex flex-wrap gap-2">
                {sortedItems.map((tech) => {
                    const techData = IconData[tech.icon] || { icon: FaCode, color: "#000000" };
                    const Icon = techData.icon;

                    return (
                        <div
                            key={tech.name}
                            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-white/10 bg-white/5 transition-colors relative ${tech.blur ? 'opacity-40 grayscale blur-[1px]' : ''}`}
                        >
                            <Icon
                                className={`text-sm ${techData.className || ''}`}
                                style={{ color: techData.color || undefined }}
                                aria-hidden="true"
                            />
                            <span className="text-xs font-medium tracking-wide text-gray-200 whitespace-nowrap">
                                {tech.name}
                            </span>

                            {tech.status && (
                                <span className="absolute -top-1 -right-1 bg-makima-red text-white text-[7px] px-1 py-0.5 rounded-full font-bold uppercase tracking-tighter z-10">
                                    {tech.status}
                                </span>
                            )}
                        </div>
                    );
                })}
            </div>
        );
    };

    const renderInlineSection = (title: string, items: any[]) => {
        const sortedItems = [...items].sort((a, b) => (a.blur === b.blur ? 0 : a.blur ? 1 : -1));

        return (
            <div className="relative z-10 flow-root">
                <div className="float-left mr-4 h-[26px] flex items-center gap-2">
                    <div className="w-1 h-4 bg-makima-red rounded-full" />
                    <h3 className="text-sm md:text-base font-bold text-white tracking-tight uppercase whitespace-nowrap leading-none">{title}</h3>
                </div>
                {sortedItems.map((tech) => {
                    const techData = IconData[tech.icon] || { icon: FaCode, color: "#000000" };
                    const Icon = techData.icon;

                    return (
                        <div
                            key={tech.name}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 mr-2 mb-2 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/25 hover:-translate-y-0.5 transition-all duration-200 align-top relative ${tech.blur ? 'opacity-40 grayscale blur-[1px]' : ''}`}
                        >
                            <Icon
                                className={`text-sm ${techData.className || ''}`}
                                style={{ color: techData.color || undefined }}
                                aria-hidden="true"
                            />
                            <span className="text-xs font-medium tracking-wide text-gray-200 whitespace-nowrap">
                                {tech.name}
                            </span>

                            {tech.status && (
                                <span className="absolute -top-1 -right-1 bg-makima-red text-white text-[7px] px-1 py-0.5 rounded-full font-bold uppercase tracking-tighter z-10">
                                    {tech.status}
                                </span>
                            )}
                        </div>
                    );
                })}
            </div>
        );
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4">
            {/* Full Stack Card - TOP FULL WIDTH */}
            <SpotlightCard delay={0.04} className="md:col-span-12 bg-neutral-900/50 border border-white/10 hover:border-white/20 rounded-3xl p-5 md:p-6 transition-colors">
                <div className="absolute top-0 right-0 w-56 h-56 bg-makima-red/5 blur-[80px] rounded-full pointer-events-none -mr-16 -mt-16" />
                {renderInlineSection('Full Stack', data.fullStack)}
            </SpotlightCard>

            {/* AI Card - BOTTOM LEFT (WIDER: 8 COLS) */}
            {data.ai && (
                <SpotlightCard delay={0.1} className="md:col-span-8 bg-neutral-900/50 border border-white/10 hover:border-white/20 rounded-3xl p-5 md:p-6 transition-colors">
                    <div className="absolute top-0 left-0 w-72 h-72 bg-makima-red/5 blur-[90px] rounded-full pointer-events-none -ml-24 -mt-24" />
                    {renderInlineSection('GEN AI & AI TOOLS', data.ai)}
                </SpotlightCard>
            )}

            {/* DevOps Card - BOTTOM RIGHT (4 COLS) */}
            <SpotlightCard delay={0.16} className="md:col-span-4 bg-neutral-900/50 border border-white/10 hover:border-white/20 rounded-3xl p-5 md:p-6 transition-colors">
                <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-3">
                        <div className="w-1 h-5 bg-makima-red rounded-full" />
                        <h3 className="text-base md:text-lg font-bold text-white tracking-tight uppercase">DevOps &amp; Infrastructure</h3>
                    </div>
                    {renderTechGrid(data.devOpsLearning)}
                </div>
            </SpotlightCard>
        </div>
    );
};

export default TechStack;
