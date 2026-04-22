'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Clock, CheckCircle, ArrowRight } from 'lucide-react';
import Link from 'next/link';

// Framer motion variants for the left column text stagger
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

export default function AboutUsFeatures() {
  // We'll run a sequenced animation for the "ticket" status on the right side
  const [ticketState, setTicketState] = useState(0); // 0 = Pending, 1 = In Progress, 2 = Resolved

  useEffect(() => {
    const interval = setInterval(() => {
      setTicketState((prev) => (prev + 1) % 3);
    }, 3000); // Change state every 3 seconds
    return () => clearInterval(interval);
  }, []);

  const getStatusContent = () => {
    switch (ticketState) {
      case 0:
        return { label: 'Pending', color: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50', icon: <FileText size={14} className="mr-1.5" /> };
      case 1:
        return { label: 'In Progress', color: 'bg-blue-500/20 text-blue-400 border-blue-500/50', icon: <Clock size={14} className="mr-1.5" /> };
      case 2:
        return { label: 'Resolved', color: 'bg-green-500/20 text-green-400 border-green-500/50', icon: <CheckCircle size={14} className="mr-1.5" /> };
      default:
        return { label: 'Pending', color: 'bg-yellow-500/20', icon: <FileText size={14} /> };
    }
  };

  const status = getStatusContent();

  return (
    <section className="relative w-full min-h-screen bg-[#050505] overflow-hidden flex items-center py-24">
      {/* Subtle Background Glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] opacity-50 mix-blend-screen pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-emerald-600/10 rounded-full blur-[150px] opacity-50 mix-blend-screen pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8 items-center">
          
          {/* Left Column: Text & CTA */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="flex flex-col space-y-8"
          >
            <motion.div variants={itemVariants}>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300 backdrop-blur-md mb-4">
                <span className="flex h-2 w-2 rounded-full bg-blue-500 animate-pulse"></span>
                100% Transparent Tracking
              </div>
              <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-white leading-[1.1] font-sans">
                See It. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Report It.</span> <br />
                Track It.
              </h1>
            </motion.div>

            <motion.p variants={itemVariants} className="text-lg lg:text-xl text-gray-400 max-w-lg leading-relaxed font-sans">
              Tired of your complaints going unheard? With Swayam Seva, you get complete transparency. 
              Submit an issue with a photo and location, and watch as it moves from <span className="text-white font-medium">Pending</span> to <span className="text-white font-medium">Resolved</span>. 
              We connect you directly to the departments that get things done.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-4">
              <Link href="/report">
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 rounded-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-semibold text-lg shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-all flex items-center gap-2 group"
                >
                  Start Reporting
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </Link>
              <Link href="/track">
                <motion.button 
                  whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.05)" }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 rounded-full bg-transparent border border-white/20 text-white font-semibold text-lg backdrop-blur-sm transition-all flex items-center justify-center"
                >
                  Track a Report
                </motion.button>
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Column: Visual Transparency Representation */}
          <div className="relative h-[500px] w-full flex justify-center items-center perspective-1000">
            {/* Glass Container for the Timeline */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, rotateY: 10 }}
              whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              viewport={{ once: true }}
              className="relative w-full max-w-md h-[400px] bg-white/[0.03] backdrop-blur-2xl border border-white/10 rounded-3xl p-8 shadow-2xl flex"
            >
              
              {/* Vertical Timeline Line */}
              <div className="absolute left-10 top-12 bottom-12 w-0.5 bg-gray-800 rounded-full">
                 {/* Active Line Fill Indicator */}
                <motion.div 
                  className="w-full bg-gradient-to-b from-blue-500 to-emerald-500 rounded-full"
                  animate={{ height: ticketState === 0 ? '0%' : ticketState === 1 ? '50%' : '100%' }}
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                />
              </div>

              {/* Timeline Nodes */}
              <div className="absolute left-[31px] top-12 w-5 h-5 rounded-full bg-[#050505] border-2 border-yellow-500 flex items-center justify-center z-10">
                <div className="w-2 h-2 rounded-full bg-yellow-500" />
              </div>
              <div className="absolute left-[31px] top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-[#050505] border-2 border-gray-700 flex items-center justify-center z-10 transition-colors duration-500" style={{ borderColor: ticketState >= 1 ? '#3b82f6' : '#374151' }}>
                <div className={`w-2 h-2 rounded-full transition-colors duration-500 ${ticketState >= 1 ? 'bg-blue-500' : 'bg-transparent'}`} />
              </div>
              <div className="absolute left-[31px] bottom-12 w-5 h-5 rounded-full bg-[#050505] border-2 border-gray-700 flex items-center justify-center z-10 transition-colors duration-500" style={{ borderColor: ticketState === 2 ? '#10b981' : '#374151' }}>
                <div className={`w-2 h-2 rounded-full transition-colors duration-500 ${ticketState === 2 ? 'bg-emerald-500' : 'bg-transparent'}`} />
              </div>

              {/* Moving Ticket Card */}
              <motion.div 
                className="absolute left-16 right-8 p-5 bg-black/60 backdrop-blur-lg border border-white/10 rounded-2xl shadow-xl flex flex-col gap-3"
                animate={{ 
                  y: ticketState === 0 ? 0 : ticketState === 1 ? 130 : 258 
                }}
                transition={{ type: "spring", stiffness: 100, damping: 20 }}
                style={{ top: '2.5rem' }}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-white font-semibold text-base mb-1">Pothole on Main St.</h3>
                    <p className="text-gray-400 text-xs">ID: RPT-2049</p>
                  </div>
                  {/* Dynamic Status Badge */}
                  <AnimatePresence mode="popLayout">
                    <motion.span 
                      key={ticketState}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className={`inline-flex items-center px-2.5 py-1 rounded-full border text-xs font-medium ${status.color}`}
                    >
                      {status.icon}
                      {status.label}
                    </motion.span>
                  </AnimatePresence>
                </div>

                <div className="w-full bg-white/5 h-2 rounded-full mt-2 overflow-hidden">
                   <motion.div 
                      className="h-full bg-white/20"
                      initial={{ width: "30%" }}
                      animate={{ width: ticketState === 0 ? "30%" : ticketState === 1 ? "70%" : "100%" }}
                      transition={{ duration: 0.8, ease: "easeInOut" }}
                   />
                </div>
              </motion.div>

            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
