"use client";

import { motion } from "framer-motion";
import { Sparkles, Heart, Target, MessageCircle } from "lucide-react";

const values = [
  {
    icon: Sparkles,
    description:
      "Passionné par l'automatisation et les nouvelles technologies depuis plus de 5 ans.",
  },
  {
    icon: Heart,
    description:
      "Je priorise la qualité à la quantité. Chaque projet reçoit toute mon attention.",
  },
  {
    icon: Target,
    description:
      "Des solutions sur mesure, jamais de solutions génériques qui ne collent pas.",
  },
  {
    icon: MessageCircle,
    description:
      "Communication transparente et directe. Pas d'intermédiaires, pas de surprises.",
  },
];

export function About() {
  return (
    <section id="apropos" className="section-padding section-muted">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-elixyre font-medium text-sm uppercase tracking-wider">
              À propos
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mt-3 mb-6">
              Un expert dédié à votre réussite
            </h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                Je suis un indépendant passionné par l'automatisation et
                l'intelligence artificielle. Mon objectif est d'aider les
                entrepreneurs et les équipes à se concentrer sur ce qui compte
                vraiment en éliminant les tâches répétitives.
              </p>
              <p>
                En travaillant avec moi, vous avez la garantie d'un
                accompagnement direct et personnalisé. Pas d'équipe, pas de
                sous-traitance - juste un partenaire unique qui comprend vos
                enjeux et s'engage sur les résultats.
              </p>
              <p>
                Chaque projet est une opportunité de créer quelque chose de
                vraiment utile. Je préfère quelques projets bien réalisés à une
                multitude de solutions génériques.
              </p>
            </div>
          </motion.div>

          {/* Right Content - Values */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="flex items-start gap-4 p-5 bg-white rounded-xl shadow-soft"
              >
                <div className="flex-shrink-0 w-10 h-10 bg-elixyre/10 rounded-lg flex items-center justify-center">
                  <value.icon className="w-5 h-5 text-elixyre" />
                </div>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
