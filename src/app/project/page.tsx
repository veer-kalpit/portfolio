"use client";

import React from "react";
// import {AnimatePresence, motion} from "framer-motion";
// import Image, {StaticImageData} from "next/image";
import Title from "../components/Title";


// type Item = {
//  id: string;
//  imgSrc: StaticImageData;
//  title: string;
//  icon: React.ComponentType;
// };

// const items: Item[] = [

// ];

function FramerCarousel() {

 return (
  <div className="flex flex-col items-center justify-center min-h-screen">
   <Title
    text="Projects"
    className="flex flex-col items-center text-white mb-10"
   />

  </div>
 );
}

export default FramerCarousel;
