"use client";

import { motion } from "framer-motion";
import { Search, BarChart3, PenTool, Code, Rocket, LineChart } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Découverte",
    description:
      "Échange pour comprendre vos besoins, vos processus actuels et vos objectifs.",
  },
  {
    icon: BarChart3,
    title: "Analyse",
    description:
      "Identification des opportunités d'automatisation et des leviers d'efficacité.",
  },
  {
    icon: PenTool,
    title: "Conception",
    description:
      "Design de la solution avec validation à chaque étape clé.",
  },
  {
    icon: Code,
    title: "Développement",
    description:
      "Construction de votre automatisation avec tests et ajustements réguliers.",
  },
  {
    icon: Rocket,
    title: "Déploiement",
    description:
      "Mise en production progressive avec formation de votre équipe.",
  },
  {
    icon: LineChart,
    title: "Suivi",
    description:
      "Monitoring, optimisation continue et support pour garantir les résultats.",
  },
];

export function Method() {
  return (
    <section className="section-padding section-muted">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 lg:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Ma méthode
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Un processus structuré pour transformer vos idées en solutions concrètes.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line - hidden on mobile */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 -translate-x-1/2" />

          <div className="space-y-8 lg:space-y-0">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative flex items-center ${
                  index % 2 === 0
                    ? "lg:flex-row"
                    : "lg:flex-row-reverse"
                }`}
              >
                {/* Content */}
                <div
                  className={`flex-1 ${
                    index % 2 === 0 ? "lg:pr-12 lg:text-right" : "lg:pl-12"
                  }`}
                >
                  <div
                    className={`bg-white p-6 rounded-2xl shadow-soft hover:shadow-soft-md transition-shadow ${
                      index % 2 === 0 ? "lg:ml-auto" : "lg:mr-auto"
                    } max-w-md`}
                  >
                    <div
                      className={`flex items-center gap-3 mb-3 ${
                        index % 2 === 0 ? "lg:flex-row-reverse" : ""
                      }`}
                    >
                      <div className="w-10 h-10 bg-elixyre/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <step.icon className="w-5 h-5 text-elixyre" />
                      </div>
                      <span className="text-xs font-medium text-elixyre bg-elixyre/10 px-2 py-1 rounded-full">
                        Étape {index + 1}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Center node - hidden on mobile */}
                <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-elixyre border-4 border-white shadow-soft" />

                {/* Mobile left line */}
                <div className="lg:hidden absolute left-4 top-8 w-0.5 h-full bg-gray-200" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
