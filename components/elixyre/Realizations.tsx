"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const projects = [
  {
    title: "Automatisation CRM",
    problem:
      "Saisie manuelle des contacts et opportunités, perte de temps importante.",
    solution:
      "Création d'un workflow automatisé de capture et qualification des leads.",
    result: "+15h économisées/semaine, taux de conversion +40%",
    tags: ["n8n", "HubSpot", "IA"],
  },
  {
    title: "Assistant client IA",
    problem:
      "Questions clients récurrentes, surcharge de l'équipe support.",
    solution:
      "Déploiement d'un chatbot IA capable de répondre aux questions fréquentes.",
    result: "70% des questions traitées automatiquement",
    tags: ["Chatbot", "OpenAI", "Intégration"],
  },
  {
    title: "Reporting automatisé",
    problem:
      "Rapportshebdomadaires construits manuellement à partir de 5 sources.",
    solution:
      "Pipeline automatisé de collecte, traitement et envoi des KPIs.",
    result: "4h/semaine récupérées, délais diviser par 3",
    tags: ["Python", "API", "Reporting"],
  },
];

export function Realizations() {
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
            Réalisations
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Quelques exemples de projets menés pour mes clients.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full bg-gray-50 border-0 hover:shadow-soft-md transition-all duration-300 hover:-translate-y-1 rounded-2xl overflow-hidden">
                <CardContent className="p-6 lg:p-8">
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-medium text-elixyre/80 bg-elixyre/10 px-2 py-1 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-semibold text-gray-900 mb-6">
                    {project.title}
                  </h3>

                  {/* Problem */}
                  <div className="mb-4">
                    <span className="text-xs font-semibold text-red-600 uppercase tracking-wider">
                      Problème
                    </span>
                    <p className="text-sm text-gray-600 mt-1">
                      {project.problem}
                    </p>
                  </div>

                  {/* Solution */}
                  <div className="mb-4">
                    <span className="text-xs font-semibold text-elixyre uppercase tracking-wider">
                      Solution
                    </span>
                    <p className="text-sm text-gray-600 mt-1">
                      {project.solution}
                    </p>
                  </div>

                  {/* Result */}
                  <div className="mt-6 pt-4 border-t border-gray-200">
                    <span className="text-xs font-semibold text-green-600 uppercase tracking-wider">
                      Résultat
                    </span>
                    <p className="text-sm font-medium text-gray-900 mt-1">
                      {project.result}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-12"
        >
          <Button
            variant="outline"
            className="border-2 border-elixyre text-elixyre hover:bg-elixyre hover:text-white px-8 py-6 rounded-xl text-base font-medium transition-all group"
          >
            Discuter de votre projet
            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
