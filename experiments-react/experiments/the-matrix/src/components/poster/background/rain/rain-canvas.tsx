import { useEffect, useRef } from "react";

// scripts
import RainEngine from "./rain-engine";

const RainCanvas = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas || !canvas.parentElement) return;

        const observer = new ResizeObserver((entries) => {
            const entry = entries[0];
            if (!entry) return;

            const { width, height } = entry.contentRect;
            engine.resize(width, height, window.devicePixelRatio || 1);
        });

        const engine = new RainEngine(canvas);
        observer.observe(canvas.parentElement);
        engine.start();

        return () => {
            observer.disconnect();
            engine.stop();
        };
    }, []);

    return <canvas ref={canvasRef} className="rain-canvas" aria-hidden="true" />;
};

export default RainCanvas;
