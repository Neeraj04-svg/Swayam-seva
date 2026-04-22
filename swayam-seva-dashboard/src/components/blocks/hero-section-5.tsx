'use client'
import React from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { InfiniteSlider } from '@/components/ui/infinite-slider'
import { ProgressiveBlur } from '@/components/ui/progressive-blur'
import { cn } from '@/lib/utils'
import { Menu, X, ChevronRight, ShieldCheck, MapPin, FileText, Building2, Users, BarChart3, Brain, Sparkles, Bot, TrendingUp } from 'lucide-react'
import { useScroll, motion } from 'motion/react'
import AboutUsFeatures from '@/components/AboutUsFeatures'

export function HeroSection() {
    return (
        <>
            <HeroHeader />
            <main className="overflow-x-hidden">
                <section>
                    <div className="relative py-24 md:pb-32 lg:pb-36 lg:pt-72">
                        {/* Background Image Overlay */}
                        <div className="absolute inset-0 overflow-hidden bg-slate-950">
                            {/* SDG Handshake Background */}
                            <div 
                                className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-50" 
                                style={{ backgroundImage: "url('/sdg-background.jpg')" }} 
                            />
                            {/* Gradient overlay for text readability */}
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent" />
                        </div>

                        <div className="relative z-10 mx-auto flex max-w-7xl flex-col px-6 lg:block lg:px-12">
                            <div className="mx-auto max-w-lg text-center lg:ml-0 lg:max-w-full lg:text-left">
                                {/* Badge */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5 }}
                                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-blue-300 backdrop-blur-sm">
                                    <ShieldCheck className="h-4 w-4" />
                                    <span>Unified Civic Reporting Platform</span>
                                </motion.div>

                                <motion.h1
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: 0.1 }}
                                    className="mt-8 max-w-2xl text-balance text-5xl font-bold text-white md:text-6xl lg:mt-10 xl:text-7xl">
                                    Empowering Citizens with{' '}
                                    <span className="font-extrabold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-cyan-300 to-blue-500 drop-shadow-[0_0_15px_rgba(52,211,153,0.5)]">
                                        Swayam Seva
                                    </span>
                                </motion.h1>
                                <motion.p
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: 0.2 }}
                                    className="mt-8 max-w-2xl text-balance text-lg text-slate-300">
                                    The unified civic issue reporting platform. Report, track, and resolve community problems in real-time with complete transparency and accountability.
                                </motion.p>

                                <motion.div
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: 0.3 }}
                                    className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
                                    <Button
                                        asChild
                                        size="lg"
                                        className="h-12 rounded-full bg-gradient-to-r from-emerald-600 to-green-500 pl-6 pr-4 text-base text-white shadow-lg shadow-emerald-600/30 hover:shadow-emerald-600/50 hover:from-emerald-500 hover:to-green-400 transition-all duration-300 border-0">
                                        <Link href="/report">
                                            <FileText className="mr-1.5 h-4 w-4" />
                                            <span className="text-nowrap">Report an Issue</span>
                                            <ChevronRight className="ml-1 h-5 w-5" />
                                        </Link>
                                    </Button>
                                    <Button
                                        asChild
                                        size="lg"
                                        className="h-12 rounded-full bg-gradient-to-r from-blue-600 to-blue-500 pl-6 pr-4 text-base text-white shadow-lg shadow-blue-600/30 hover:shadow-blue-600/50 hover:from-blue-500 hover:to-blue-400 transition-all duration-300 border-0">
                                        <Link href="/login">
                                            <span className="text-nowrap">Admin Dashboard</span>
                                            <ChevronRight className="ml-1 h-5 w-5" />
                                        </Link>
                                    </Button>
                                    <Button
                                        asChild
                                        size="lg"
                                        variant="ghost"
                                        className="h-12 rounded-full px-6 text-base text-white/80 hover:text-white hover:bg-white/10 transition-all duration-300">
                                        <Link href="#features">
                                            <span className="text-nowrap">Learn More</span>
                                        </Link>
                                    </Button>
                                </motion.div>

                                {/* Stats bar */}
                                <motion.div
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: 0.5 }}
                                    className="mt-16 flex flex-wrap items-center gap-8 lg:gap-12">
                                    <div>
                                        <p className="text-3xl font-bold text-white">10K+</p>
                                        <p className="text-sm text-slate-400">Issues Resolved</p>
                                    </div>
                                    <div className="h-10 w-px bg-white/10" />
                                    <div>
                                        <p className="text-3xl font-bold text-white">50+</p>
                                        <p className="text-sm text-slate-400">Departments</p>
                                    </div>
                                    <div className="h-10 w-px bg-white/10" />
                                    <div>
                                        <p className="text-3xl font-bold text-white">98%</p>
                                        <p className="text-sm text-slate-400">Resolution Rate</p>
                                    </div>
                                </motion.div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Features Section */}
                <section id="features" className="bg-white dark:bg-[#0a0a0a] py-20 lg:py-28">
                    <div className="mx-auto max-w-7xl px-6 lg:px-12">
                        <div className="text-center mb-16">
                            <p className="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-3">Platform Features</p>
                            <h2 className="text-3xl font-bold text-gray-900 dark:text-white md:text-4xl">Everything you need for civic governance</h2>
                            <p className="mt-4 text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">A comprehensive toolkit designed for transparent administration and rapid issue resolution.</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {features.map((feature, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: idx * 0.1 }}
                                    className="group relative p-6 rounded-2xl border border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/50 hover:border-blue-200 dark:hover:border-blue-800/50 hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-300">
                                    <div className={cn("inline-flex p-3 rounded-xl mb-4", feature.bgColor)}>
                                        <feature.icon className={cn("h-6 w-6", feature.iconColor)} />
                                    </div>
                                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{feature.title}</h3>
                                    <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{feature.description}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Client Complaint Tracking Section */}
                <AboutUsFeatures />

                {/* AI-Powered Section */}
                <section className="bg-white dark:bg-[#0a0a0a] py-20 lg:py-28 border-t border-gray-100 dark:border-gray-800">
                    <div className="mx-auto max-w-7xl px-6 lg:px-12">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                            <div>
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5 }}>
                                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800/50 text-sm text-purple-600 dark:text-purple-400 mb-6">
                                        <Sparkles className="h-4 w-4" />
                                        <span>AI-Powered Intelligence</span>
                                    </div>
                                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white md:text-4xl mb-6">
                                        Intelligent automation that{' '}
                                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">works for you</span>
                                    </h2>
                                    <p className="text-lg text-gray-500 dark:text-gray-400 leading-relaxed mb-8">
                                        Our AI engine automatically categorizes complaints, predicts resolution times, and routes issues to the right department — reducing response times by up to 60%.
                                    </p>
                                </motion.div>
                                <div className="space-y-4">
                                    {aiFeatures.map((item, idx) => (
                                        <motion.div
                                            key={idx}
                                            initial={{ opacity: 0, x: -20 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.4, delay: idx * 0.15 }}
                                            className="flex items-start gap-4 p-4 rounded-xl border border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/30 hover:border-purple-200 dark:hover:border-purple-800/40 transition-colors">
                                            <div className="p-2.5 rounded-lg bg-purple-50 dark:bg-purple-950/30 shrink-0">
                                                <item.icon className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                                            </div>
                                            <div>
                                                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">{item.title}</h3>
                                                <p className="text-sm text-gray-500 dark:text-gray-400">{item.description}</p>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                                className="relative">
                                <div className="relative p-8 rounded-3xl bg-gradient-to-br from-purple-950 to-slate-900 border border-purple-500/20 shadow-2xl shadow-purple-500/10 overflow-hidden">
                                    <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600/20 rounded-full blur-[80px]" />
                                    <div className="absolute bottom-0 left-0 w-48 h-48 bg-pink-600/15 rounded-full blur-[60px]" />
                                    <div className="relative space-y-6">
                                        <div className="flex items-center gap-3 mb-8">
                                            <div className="p-2 bg-purple-500/20 rounded-lg">
                                                <Brain className="h-6 w-6 text-purple-400" />
                                            </div>
                                            <span className="text-lg font-semibold text-white">AI Analysis Engine</span>
                                        </div>
                                        {/* Simulated AI classification */}
                                        <div className="p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
                                            <p className="text-xs text-gray-400 mb-2">Incoming Complaint</p>
                                            <p className="text-sm text-white mb-3">&quot;Large pothole on MG Road near the bus stop causing traffic congestion&quot;</p>
                                            <div className="flex flex-wrap gap-2">
                                                <span className="px-2 py-1 rounded-md bg-blue-500/20 text-blue-300 text-xs">Roads &amp; Infrastructure</span>
                                                <span className="px-2 py-1 rounded-md bg-red-500/20 text-red-300 text-xs">Priority: High</span>
                                                <span className="px-2 py-1 rounded-md bg-emerald-500/20 text-emerald-300 text-xs">Auto-Assigned: PWD</span>
                                            </div>
                                        </div>
                                        <div className="p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
                                            <p className="text-xs text-gray-400 mb-2">AI Prediction</p>
                                            <div className="flex items-center justify-between">
                                                <span className="text-sm text-white">Estimated Resolution</span>
                                                <span className="text-sm font-semibold text-emerald-400">3-5 days</span>
                                            </div>
                                            <div className="mt-2 w-full bg-white/5 h-2 rounded-full overflow-hidden">
                                                <div className="h-full w-[75%] bg-gradient-to-r from-purple-500 to-pink-500 rounded-full" />
                                            </div>
                                            <p className="text-xs text-gray-500 mt-1">Confidence: 87%</p>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* Partners/Trusted By Section */}
                <section className="bg-gray-50 dark:bg-[#111] py-12 border-y border-gray-100 dark:border-gray-800">
                    <div className="group relative m-auto max-w-7xl px-6">
                        <div className="flex flex-col items-center md:flex-row">
                            <div className="md:max-w-44 md:border-r md:border-gray-200 dark:md:border-gray-700 md:pr-6">
                                <p className="text-end text-sm font-medium text-gray-500 dark:text-gray-400">Trusted by government agencies</p>
                            </div>
                            <div className="relative py-6 md:w-[calc(100%-11rem)]">
                                <InfiniteSlider
                                    speedOnHover={20}
                                    speed={40}
                                    gap={112}>
                                    <div className="flex">
                                        <img
                                            className="mx-auto h-5 w-fit dark:invert"
                                            src="https://html.tailus.io/blocks/customers/nvidia.svg"
                                            alt="Nvidia Logo"
                                            height="20"
                                            width="auto"
                                        />
                                    </div>
                                    <div className="flex">
                                        <img
                                            className="mx-auto h-4 w-fit dark:invert"
                                            src="https://html.tailus.io/blocks/customers/column.svg"
                                            alt="Column Logo"
                                            height="16"
                                            width="auto"
                                        />
                                    </div>
                                    <div className="flex">
                                        <img
                                            className="mx-auto h-4 w-fit dark:invert"
                                            src="https://html.tailus.io/blocks/customers/github.svg"
                                            alt="GitHub Logo"
                                            height="16"
                                            width="auto"
                                        />
                                    </div>
                                    <div className="flex">
                                        <img
                                            className="mx-auto h-5 w-fit dark:invert"
                                            src="https://html.tailus.io/blocks/customers/nike.svg"
                                            alt="Nike Logo"
                                            height="20"
                                            width="auto"
                                        />
                                    </div>
                                    <div className="flex">
                                        <img
                                            className="mx-auto h-5 w-fit dark:invert"
                                            src="https://html.tailus.io/blocks/customers/lemonsqueezy.svg"
                                            alt="Lemon Squeezy Logo"
                                            height="20"
                                            width="auto"
                                        />
                                    </div>
                                    <div className="flex">
                                        <img
                                            className="mx-auto h-4 w-fit dark:invert"
                                            src="https://html.tailus.io/blocks/customers/laravel.svg"
                                            alt="Laravel Logo"
                                            height="16"
                                            width="auto"
                                        />
                                    </div>
                                    <div className="flex">
                                        <img
                                            className="mx-auto h-7 w-fit dark:invert"
                                            src="https://html.tailus.io/blocks/customers/lilly.svg"
                                            alt="Lilly Logo"
                                            height="28"
                                            width="auto"
                                        />
                                    </div>
                                    <div className="flex">
                                        <img
                                            className="mx-auto h-6 w-fit dark:invert"
                                            src="https://html.tailus.io/blocks/customers/openai.svg"
                                            alt="OpenAI Logo"
                                            height="24"
                                            width="auto"
                                        />
                                    </div>
                                </InfiniteSlider>

                                <div className="bg-linear-to-r from-gray-50 dark:from-[#111] absolute inset-y-0 left-0 w-20"></div>
                                <div className="bg-linear-to-l from-gray-50 dark:from-[#111] absolute inset-y-0 right-0 w-20"></div>
                                <ProgressiveBlur
                                    className="pointer-events-none absolute left-0 top-0 h-full w-20"
                                    direction="left"
                                    blurIntensity={1}
                                />
                                <ProgressiveBlur
                                    className="pointer-events-none absolute right-0 top-0 h-full w-20"
                                    direction="right"
                                    blurIntensity={1}
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="bg-white dark:bg-[#0a0a0a] py-20 lg:py-28">
                    <div className="mx-auto max-w-4xl px-6 text-center">
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white md:text-4xl">Ready to transform your community?</h2>
                        <p className="mt-4 text-lg text-gray-500 dark:text-gray-400">Join the platform trusted by citizens and administrators alike. Start resolving civic issues faster today.</p>
                        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Button
                                asChild
                                size="lg"
                                className="h-12 rounded-full bg-gradient-to-r from-emerald-600 to-green-500 px-8 text-base text-white shadow-lg shadow-emerald-600/30 hover:shadow-emerald-600/50 transition-all duration-300 border-0">
                                <Link href="/report">
                                    <FileText className="mr-1.5 h-4 w-4" />
                                    <span>Report an Issue</span>
                                    <ChevronRight className="ml-1 h-5 w-5" />
                                </Link>
                            </Button>
                            <Button
                                asChild
                                size="lg"
                                className="h-12 rounded-full bg-gradient-to-r from-blue-600 to-blue-500 px-8 text-base text-white shadow-lg shadow-blue-600/30 hover:shadow-blue-600/50 transition-all duration-300 border-0">
                                <Link href="/login">
                                    <span>Access Dashboard</span>
                                    <ChevronRight className="ml-1 h-5 w-5" />
                                </Link>
                            </Button>
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="border-t border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-[#111] py-10">
                    <div className="mx-auto max-w-7xl px-6 flex flex-col md:flex-row items-center justify-between gap-4">
                        <div className="flex items-center gap-2">
                            <ShieldCheck className="h-5 w-5 text-blue-600" />
                            <span className="font-extrabold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-blue-600 dark:from-emerald-400 dark:to-blue-400">Swayam Seva</span>
                        </div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            &copy; {new Date().getFullYear()} Swayam Seva Unified Portal. All rights reserved.
                        </p>
                    </div>
                </footer>
            </main>
        </>
    )
}

const features = [
    {
        icon: FileText,
        title: 'Smart Report Filing',
        description: 'Citizens can file civic issues with photo evidence, GPS location, and auto-categorization for rapid dispatch.',
        bgColor: 'bg-blue-50 dark:bg-blue-950/30',
        iconColor: 'text-blue-600 dark:text-blue-400',
    },
    {
        icon: MapPin,
        title: 'Live Map Tracking',
        description: 'Real-time geo-visualization of all reported issues across the city with priority-based heat mapping.',
        bgColor: 'bg-emerald-50 dark:bg-emerald-950/30',
        iconColor: 'text-emerald-600 dark:text-emerald-400',
    },
    {
        icon: Building2,
        title: 'Department Routing',
        description: 'Automatic routing of complaints to the right department with smart priority assignment and escalation.',
        bgColor: 'bg-indigo-50 dark:bg-indigo-950/30',
        iconColor: 'text-indigo-600 dark:text-indigo-400',
    },
    {
        icon: BarChart3,
        title: 'Analytics Dashboard',
        description: 'Comprehensive analytics with trend analysis, department performance metrics, and resolution timelines.',
        bgColor: 'bg-amber-50 dark:bg-amber-950/30',
        iconColor: 'text-amber-600 dark:text-amber-400',
    },
    {
        icon: Users,
        title: 'Citizen Engagement',
        description: 'Transparent status updates and notifications keep citizens informed throughout the resolution process.',
        bgColor: 'bg-pink-50 dark:bg-pink-950/30',
        iconColor: 'text-pink-600 dark:text-pink-400',
    },
    {
        icon: ShieldCheck,
        title: 'Accountability & SLAs',
        description: 'Built-in service level tracking ensures every issue is resolved within defined timeframes with full audit trails.',
        bgColor: 'bg-purple-50 dark:bg-purple-950/30',
        iconColor: 'text-purple-600 dark:text-purple-400',
    },
]

const aiFeatures = [
    {
        icon: Bot,
        title: 'NLP-Based Classification',
        description: 'Natural language processing automatically categorizes complaints into the correct department and issue type.',
    },
    {
        icon: TrendingUp,
        title: 'Predictive Resolution',
        description: 'Machine learning models predict resolution timelines based on historical data and complaint complexity.',
    },
    {
        icon: Sparkles,
        title: 'Smart Department Routing',
        description: 'AI analyzes complaint text, location, and severity to auto-assign the most appropriate department and priority level.',
    },
]

const menuItems = [
    { name: 'Features', href: '#features' },
    { name: 'Report Issue', href: '/report' },
    { name: 'Dashboard', href: '/login' },
    { name: 'About', href: '#' },
]

const HeroHeader = () => {
    const [menuState, setMenuState] = React.useState(false)
    const [scrolled, setScrolled] = React.useState(false)
    const { scrollYProgress } = useScroll()

    React.useEffect(() => {
        const unsubscribe = scrollYProgress.on('change', (latest) => {
            setScrolled(latest > 0.05)
        })
        return () => unsubscribe()
    }, [scrollYProgress])

    return (
        <header>
            <nav
                data-state={menuState && 'active'}
                className="group fixed z-20 w-full pt-2">
                <div className={cn('mx-auto max-w-7xl rounded-3xl px-6 transition-all duration-300 lg:px-12', scrolled && 'bg-slate-900/80 backdrop-blur-2xl shadow-lg shadow-black/10')}>
                    <motion.div
                        key={1}
                        className={cn('relative flex flex-wrap items-center justify-between gap-6 py-3 duration-200 lg:gap-0 lg:py-6', scrolled && 'lg:py-4')}>
                        <div className="flex w-full items-center justify-between gap-12 lg:w-auto">
                            <Link
                                href="/landing"
                                aria-label="home"
                                className="flex items-center space-x-2">
                                <div className="flex items-center gap-2.5">
                                    <div className="p-1.5 bg-blue-600 rounded-lg">
                                        <ShieldCheck className="h-5 w-5 text-white" />
                                    </div>
                                    <span className="text-xl font-extrabold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-cyan-300 to-blue-500 drop-shadow-[0_0_10px_rgba(52,211,153,0.4)]">Swayam Seva</span>
                                </div>
                            </Link>

                            <button
                                onClick={() => setMenuState(!menuState)}
                                aria-label={menuState == true ? 'Close Menu' : 'Open Menu'}
                                className="relative z-20 -m-2.5 -mr-4 block cursor-pointer p-2.5 lg:hidden">
                                <Menu className="group-data-[state=active]:rotate-180 group-data-[state=active]:scale-0 group-data-[state=active]:opacity-0 m-auto size-6 text-white duration-200" />
                                <X className="group-data-[state=active]:rotate-0 group-data-[state=active]:scale-100 group-data-[state=active]:opacity-100 absolute inset-0 m-auto size-6 text-white -rotate-180 scale-0 opacity-0 duration-200" />
                            </button>

                            <div className="hidden lg:block">
                                <ul className="flex gap-8 text-sm">
                                    {menuItems.map((item, index) => (
                                        <li key={index}>
                                            <Link
                                                href={item.href}
                                                className="text-slate-300 hover:text-white block duration-150">
                                                <span>{item.name}</span>
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <div className="bg-slate-900 group-data-[state=active]:block lg:group-data-[state=active]:flex mb-6 hidden w-full flex-wrap items-center justify-end space-y-8 rounded-3xl border border-white/10 p-6 shadow-2xl md:flex-nowrap lg:m-0 lg:flex lg:w-fit lg:gap-6 lg:space-y-0 lg:border-transparent lg:bg-transparent lg:p-0 lg:shadow-none">
                            <div className="lg:hidden">
                                <ul className="space-y-6 text-base">
                                    {menuItems.map((item, index) => (
                                        <li key={index}>
                                            <Link
                                                href={item.href}
                                                className="text-slate-300 hover:text-white block duration-150">
                                                <span>{item.name}</span>
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="flex w-full flex-col space-y-3 sm:flex-row sm:gap-3 sm:space-y-0 md:w-fit">
                                <Button
                                    asChild
                                    variant="outline"
                                    size="sm"
                                    className="border-white/20 text-white hover:bg-white/10 hover:text-white">
                                    <Link href="/login">
                                        <span>Login</span>
                                    </Link>
                                </Button>
                                <Button
                                    asChild
                                    size="sm"
                                    className="bg-blue-600 text-white hover:bg-blue-500">
                                    <Link href="/login">
                                        <span>Sign Up</span>
                                    </Link>
                                </Button>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </nav>
        </header>
    )
}
