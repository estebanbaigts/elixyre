"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar } from "lucide-react";

export function Hero() {
  return (
    <section
      id="accueil"
      className="min-h-screen flex items-center pt-20 lg:pt-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="space-y-8"
          >
            <div className="space-y-6">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight"
              >
                Automatisez les tâches répétitives de votre entreprise grâce à{" "}
                <span className="text-elixyre">l&apos;IA</span>.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-lg sm:text-xl text-gray-600 max-w-2xl leading-relaxed"
              >
                J&apos;aide les indépendants, TPE et PME à gagner du temps grâce
                à des agents IA, des automatisations et des workflows sur mesure.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button
                size="lg"
                className="bg-elixyre hover:bg-elixyre-dark text-white px-8 py-6 rounded-xl text-base font-medium transition-all shadow-soft hover:shadow-soft-md hover:-translate-y-0.5 group"
              >
                Découvrir mes services
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="border-2 border-gray-200 hover:border-elixyre hover:text-elixyre px-8 py-6 rounded-xl text-base font-medium transition-all"
              >
                <Calendar className="mr-2 h-4 w-4" />
                Réserver un appel
              </Button>
            </motion.div>
          </motion.div>

          {/* Right Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <WorkflowIllustration />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function WorkflowIllustration() {
  return (
    <div className="relative w-full aspect-square max-w-lg mx-auto">
      {/* Background shapes */}
      <div className="absolute inset-0 bg-gradient-to-br from-elixyre-50 to-white rounded-3xl" />

      {/* Main content */}
      <div className="relative p-8 h-full">
        {/* Central hub */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-elixyre rounded-2xl shadow-soft-md flex items-center justify-center"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="w-10 h-10 text-white"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
        </motion.div>

        {/* Connected nodes */}
        {[
          { x: "10%", y: "15%", delay: 0.6, icon: "bot" },
          { x: "80%", y: "15%", delay: 0.7, icon: "workflow" },
          { x: "10%", y: "75%", delay: 0.8, icon: "database" },
          { x: "80%", y: "75%", delay: 0.9, icon: "mail" },
        ].map((node, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: node.delay, duration: 0.4 }}
            className="absolute"
            style={{ left: node.x, top: node.y }}
          >
            <div className="w-14 h-14 sm:w-16 sm:h-16 bg-white rounded-xl shadow-soft flex items-center justify-center border border-gray-100">
              {node.icon === "bot" && (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="w-7 h-7 text-elixyre"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="3" y="11" width="18" height="10" rx="2" />
                  <circle cx="12" cy="5" r="2" />
                  <path d="M12 7v4" />
                  <circle cx="9" cy="16" r="1" />
                  <circle cx="15" cy="16" r="1" />
                </svg>
              )}
              {node.icon === "workflow" && (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="w-7 h-7 text-elixyre"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="4" y="4" width="6" height="6" rx="1" />
                  <rect x="14" y="4" width="6" height="6" rx="1" />
                  <rect x="4" y="14" width="6" height="6" rx="1" />
                  <rect x="14" y="14" width="6" height="6" rx="1" />
                  <path d="M10 7h4M7 10v4M17 10v4M10 17h4" />
                </svg>
              )}
              {node.icon === "database" && (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="w-7 h-7 text-elixyre"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <ellipse cx="12" cy="5" rx="9" ry="3" />
                  <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
                  <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
                </svg>
              )}
              {node.icon === "mail" && (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="w-7 h-7 text-elixyre"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="M22 6l-10 7L2 6" />
                </svg>
              )}
            </div>
          </motion.div>
        ))}

        {/* Connection lines */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          style={{ zIndex: -1 }}
        >
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#2563eb" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          {/* Lines from center to each node */}
          <line
            x1="50%"
            y1="50%"
            x2="15%"
            y2="20%"
            stroke="url(#lineGradient)"
            strokeWidth="2"
            strokeDasharray="4 4"
          />
          <line
            x1="50%"
            y1="50%"
            x2="85%"
            y2="20%"
            stroke="url(#lineGradient)"
            strokeWidth="2"
            strokeDasharray="4 4"
          />
          <line
            x1="50%"
            y1="50%"
            x2="15%"
            y2="80%"
            stroke="url(#lineGradient)"
            strokeWidth="2"
            strokeDasharray="4 4"
          />
          <line
            x1="50%"
            y1="50%"
            x2="85%"
            y2="80%"
            stroke="url(#lineGradient)"
            strokeWidth="2"
            strokeDasharray="4 4"
          />
        </svg>

        {/* Floating particles */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0, 1, 0],
              y: [-10, -30],
              x: [-5, 5],
            }}
            transition={{
              duration: 3,
              delay: 1 + i * 0.3,
              repeat: Infinity,
              repeatType: "loop",
            }}
            className="absolute w-2 h-2 bg-elixyre/20 rounded-full"
            style={{
              left: `${20 + Math.random() * 60}%`,
              top: `${20 + Math.random() * 60}%`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
