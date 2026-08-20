import React, { useEffect, useRef } from 'react';

export const ScrollAnimation: React.FC = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const context = canvas.getContext("2d");
        if (!context) return;

        const frameCount = 300;
        const cacheBuster = Date.now();
        const currentFrame = (index: number) => (
            `/frames/ezgif-frame-${index.toString().padStart(3, '0')}.jpg?v=${cacheBuster}`
        );

        const images: HTMLImageElement[] = [];
        
        const preloadImages = () => {
            for (let i = 1; i <= frameCount; i++) {
                images[i] = new Image();
                images[i].src = currentFrame(i);
                if (i === 1) {
                    images[i].onload = function() {
                        canvas.width = images[1].width;
                        canvas.height = images[1].height;
                        context.drawImage(images[1], 0, 0);
                    }
                }
            }
        };

        preloadImages();

        const handleScroll = () => {
            const scrollTop = document.documentElement.scrollTop;
            const maxScrollTop = document.documentElement.scrollHeight - window.innerHeight;
            const scrollFraction = scrollTop / maxScrollTop;
            const frameIndex = Math.min(
                frameCount - 1,
                Math.floor(scrollFraction * frameCount)
            );
            
            requestAnimationFrame(() => {
                if(images[frameIndex + 1] && images[frameIndex + 1].complete) {
                    context.drawImage(images[frameIndex + 1], 0, 0);
                }
            });
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <canvas 
            ref={canvasRef} 
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100vw] h-[100vh] object-cover pointer-events-none"
        />
    );
};
