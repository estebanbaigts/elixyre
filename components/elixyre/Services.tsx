"use client";

import { motion } from "framer-motion";
import { Bot, Workflow, Plug, Wrench } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const services = [
  {
    icon: Bot,
    title: "Agents IA",
    description:
      "Création d'agents capables d'automatiser des tâches et d'assister vos équipes.",
  },
  {
    icon: Workflow,
    title: "Automatisation de processus",
    description:
      "Suppression des tâches répétitives grâce à des workflows intelligents.",
  },
  {
    icon: Plug,
    title: "Intégration d'API",
    description:
      "Connexion de vos outils pour éviter les ressaisies et automatiser les échanges de données.",
  },
  {
    icon: Wrench,
    title: "Solutions sur mesure",
    description:
      "Développement de solutions adaptées à vos besoins lorsqu'une automatisation standard ne suffit pas.",
  },
];

export function Services() {
  return (
    <section id="services" className="section-padding section-muted">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 lg:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Mes services
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Des solutions concrètes pour automatiser votre activité et vous
            faire gagner un temps précieux.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full bg-white border-0 shadow-soft hover:shadow-soft-md transition-all duration-300 hover:-translate-y-1 rounded-2xl overflow-hidden">
                <CardContent className="p-6 lg:p-8">
                  <div className="w-12 h-12 bg-elixyre/10 rounded-xl flex items-center justify-center mb-5">
                    <service.icon className="w-6 h-6 text-elixyre" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
