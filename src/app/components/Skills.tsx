"use client";
import React from "react";
import Title from "./Title";
import { HoverEffect } from "@/components/ui/card-hover-effect";
import {
 SiCss3,
 SiGit,
 SiHtml5,
 SiJavascript,
 SiNextdotjs,
 SiReact,
 SiTailwindcss,
 SiExpress,
 SiTypescript,
 SiMongodb,
} from "react-icons/si";
import {FaFigma, FaNode } from "react-icons/fa";


export default function Skills() {
  const skills = [
   {
    text: "React",
    Icon: SiReact,
   },
   {
    text: "Node.js",
    Icon: FaNode,
   },
   {
    text: "Next.js",
    Icon: SiNextdotjs,
   },
   {
    text: "Express.js",
    Icon: SiExpress,
   },
   {
    text: "MongoDB",
    Icon: SiMongodb,
   },
   {
    text: "Tailwind",
    Icon: SiTailwindcss,
   },
   {
    text: "Git",
    Icon: SiGit,
   },
   {
    text: "HTML",
    Icon: SiHtml5,
   },
   {
    text: "CSS",
    Icon: SiCss3,
   },
   {
    text: "JavaScript",
    Icon: SiJavascript,
   },
   {
    text: "TypeScript",
    Icon: SiTypescript,
   },
   {
    text: "Figma",
    Icon: FaFigma,
   },
  ];

  return (
    <div className="max-w-5xl mx-auto px-8">
      <Title
        text="Skills "
        className="flex flex-col items-center text-white"
      />
      <HoverEffect items={skills} />
    </div>
  );
}
