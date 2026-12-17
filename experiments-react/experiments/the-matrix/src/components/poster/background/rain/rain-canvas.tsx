import { useEffect, useRef } from "react";

// scripts
import RainEngine from "./rain-engine";

const RainCanvas = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas || !canvas.parentElement) return;

        const observer = new ResizeObserver((entries) => {
            const { width, height } = entries[0].contentRect;
            engine.resize(width, height, window.devicePixelRatio || 1);
        });
        observer.observe(canvas.parentElement);

        const engine = new RainEngine(canvas);
        engine.start();

        return () => {
            observer.disconnect();
            engine.stop();
        };
    }, []);

    return <canvas ref={canvasRef} className="rain-canvas" aria-hidden="true" />;
};

export default RainCanvas;
