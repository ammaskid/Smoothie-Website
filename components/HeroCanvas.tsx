"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll } from "framer-motion";

export default function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  // Store previous width to prevent mobile address bar glitches
  const prevWidthRef = useRef<number>(0);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: false }); // Optimization
    if (!ctx) return;

    prevWidthRef.current = window.innerWidth;

    const frameCount = 84;
    const images: HTMLImageElement[] = [];
    let loadedImages = 0;
    
    // Asynchronous and non-blocking image loading
    const loadImages = async () => {
      for (let i = 1; i <= frameCount; i++) {
        const img = new Image();
        const frameNum = i.toString().padStart(3, "0");
        img.decoding = "async"; // Crucial for mobile performance! Prevents main thread blocking
        img.src = `/images/prime/ezgif-frame-${frameNum}.jpg`;
        
        img.onload = () => {
          loadedImages++;
          if (loadedImages === 1) {
            // Draw first frame immediately
            renderFrame(0);
          }
        };
        images.push(img);
        
        // Yield to main thread every 10 frames to keep mobile scroll completely fluid
        if (i % 10 === 0) {
          await new Promise(resolve => setTimeout(resolve, 0));
        }
      }
    };
    
    loadImages();

    const renderFrame = (index: number) => {
      if (!images[index] || !ctx || !canvas) return;
      const img = images[index];
      
      // Black background
      ctx.fillStyle = "#000000";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const canvasRatio = window.innerWidth / window.innerHeight;
      const imgRatio = img.width / img.height;
      const isMobile = window.innerWidth <= 768;
      
      let drawWidth, drawHeight;
      let x = 0;
      let y = 0;

      // If mobile, force CONTAIN logic but with a 30% zoom factor to fill height gaps
      if (isMobile) {
        const zoom = 1.3;
        if (canvasRatio > imgRatio) {
          // Fit to height
          drawHeight = window.innerHeight * zoom;
          drawWidth = img.width * (drawHeight / img.height);
          x = (window.innerWidth - drawWidth) / 2;
          y = (window.innerHeight - drawHeight) / 2;
        } else {
          // Fit to width
          drawWidth = window.innerWidth * zoom;
          drawHeight = img.height * (drawWidth / img.width);
          x = (window.innerWidth - drawWidth) / 2;
          y = (window.innerHeight - drawHeight) / 2;
        }
      } else {
        // Desktop: COVER logic
        if (canvasRatio > imgRatio) {
          drawWidth = window.innerWidth;
          drawHeight = img.height * (window.innerWidth / img.width);
          x = 0;
          y = (window.innerHeight - drawHeight) / 2;
        } else {
          drawHeight = window.innerHeight;
          drawWidth = img.width * (window.innerHeight / img.height);
          x = (window.innerWidth - drawWidth) / 2;
          y = 0;
        }
      }

      ctx.drawImage(img, x, y, drawWidth, drawHeight);
    };

    const setCanvasSize = () => {
      if (!canvas) return;
      
      // On mobile, scrolling hides/shows the address bar, firing resize events.
      // This causes massive glitching. We MUST only resize if WIDTH changes!
      if (window.innerWidth === prevWidthRef.current && prevWidthRef.current !== 0) {
        return; // Ignore height-only changes
      }
      prevWidthRef.current = window.innerWidth;

      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.scale(dpr, dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      
      const frameIndex = Math.min(
        frameCount - 1,
        Math.max(0, Math.floor(scrollYProgress.get() * (frameCount - 1)))
      );
      renderFrame(frameIndex);
    };

    // Initial setup
    const initialSetup = () => {
      if (!canvas) return;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.scale(dpr, dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
    };
    initialSetup();

    window.addEventListener("resize", setCanvasSize);

    const unsubscribe = scrollYProgress.on("change", (latest) => {
      const frameIndex = Math.min(
        frameCount - 1,
        Math.max(0, Math.floor(latest * (frameCount - 1)))
      );
      requestAnimationFrame(() => renderFrame(frameIndex));
    });

    return () => {
      window.removeEventListener("resize", setCanvasSize);
      unsubscribe();
    };
  }, [scrollYProgress]);

  return (
    <div ref={containerRef} className="relative h-[200vh] bg-black">
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden bg-black flex items-center justify-center">
        <canvas ref={canvasRef} className="w-full h-full" />
      </div>
    </div>
  );
}
