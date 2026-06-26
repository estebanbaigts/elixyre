"use client";

import { motion } from "framer-motion";
import { Lightbulb, Target, Zap, Users, Wrench } from "lucide-react";

const reasons = [
  {
    icon: Lightbulb,
    title: "Expertise technique",
    description: "Maîtrise des dernières technologies d'automatisation et d'IA.",
  },
  {
    icon: Target,
    title: "Solutions adaptées",
    description: "Chaque projet est conçu spécifiquement pour vos besoins.",
  },
  {
    icon: Zap,
    title: "Déploiement rapide",
    description: "Des solutions opérationnelles en quelques semaines.",
  },
  {
    icon: Users,
    title: "Accompagnement personnalisé",
    description: "Un interlocuteur unique du début à la fin du projet.",
  },
  {
    icon: Wrench,
    title: "Maintenance",
    description: "Suivi et ajustements pour garantir la pérennité de vos solutions.",
  },
];

export function WhyElixyre() {
  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 lg:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Pourquoi travailler avec Elixyre ?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Un accompagnement direct, sans intermédiaire, pour des résultats concrets.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex gap-4 p-6 rounded-2xl bg-gray-50 hover:bg-gray-100 transition-colors"
            >
              <div className="flex-shrink-0 w-12 h-12 bg-elixyre/10 rounded-xl flex items-center justify-center">
                <reason.icon className="w-6 h-6 text-elixyre" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {reason.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {reason.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
