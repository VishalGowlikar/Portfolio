"use client";

import { motion } from "motion/react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ExperiencePage() {
  const experiences = [
    
    {
        role: "Frontend Developer (Volunteer)",
        company: "Community Dreams Foundation (NGO)",
        duration: "Present",
        description:
          "Working with React.js and CSS Modules to build responsive, modern UI for social impact projects.",
    },
    {
        role: "Full Stack Developer",
        company: "Futbol Connect (Remote, USA)",
        duration: "May 2025 – Aug 2025",
        description:
          "Developed web & mobile apps with React, React Native, and Flutter.Integrated Google Cloud Platform and built features like private pitch rentals, player tracking, and health monitoring.",
    },
    
    {
      role: "Software Developer",
      company: "Error Technology, Hyderabad",
      duration: "Aug 2020 – Jul 2023",
      description:
        "Built scalable web apps using React.js, Redux, lazy loading, and micro-frontend architecture.",
    },
    
    {
        role: "Frontend Web Developer",
        company: "IIT(Indian Institute Of Technology, Guhawati) (APPRENTICESHIP)",
        duration: " Jun 2022 – Sep 2022",
        description:
          "Working with React.js and CSS Modules to build responsive, modern UI for social impact projects.",
      },
    
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="space-y-8"
    >
      <h1 className="text-9xl font-bold mt-20 text-center">Experience</h1>
      <div className="grid gap-5">
        {experiences.map((exp, idx) => (
          <Card key={idx} className="border-border/40 text-center shadow-md">
            <CardHeader>
              <CardTitle className="text-xl">
                {exp.role} @ {exp.company}
              </CardTitle>
              <p className="text-sm text-muted-foreground">{exp.duration}</p>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{exp.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </motion.div>
  );
}
