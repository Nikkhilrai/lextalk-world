"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Restrained, gold-toned fireworks drawn on a canvas that fills its parent
 * (the parent must be `position: relative`). An opening salvo, then a few
 * gentle bursts, then it stops. Nothing is drawn for reduced-motion users.
 */

const PALETTE = ["#f59e0b", "#fbbf24", "#fde68a", "#fff7e0", "#d4a853"];

type Spark = { x: number; y: number; vx: number; vy: number; life: number; decay: number; size: number; color: string };
type Rocket = { x: number; y: number; vy: number; targetY: number; color: string; trail: { x: number; y: number }[] };

export function CelebrationFireworks({
    duration = 12000,
    salvo = 4,
    intensity = 1,
    sides = false,
}: {
    /** How long new bursts keep appearing, in ms. */
    duration?: number;
    /** Rockets in the opening salvo. */
    salvo?: number;
    /** Scales spark count, for small areas like a popup header. */
    intensity?: number;
    /** Keep bursts to the left and right edges, e.g. around a centred card. */
    sides?: boolean;
}) {
    const reduce = useReducedMotion();
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        if (reduce) return;
        const canvas = canvasRef.current;
        const parent = canvas?.parentElement;
        const ctx = canvas?.getContext("2d");
        if (!canvas || !parent || !ctx) return;

        let w = 0, h = 0;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const resize = () => {
            w = parent.clientWidth;
            h = parent.clientHeight;
            canvas.width = w * dpr;
            canvas.height = h * dpr;
            canvas.style.width = `${w}px`;
            canvas.style.height = `${h}px`;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };
        resize();
        const ro = new ResizeObserver(resize);
        ro.observe(parent);

        const rockets: Rocket[] = [];
        const sparks: Spark[] = [];
        const pick = () => PALETTE[Math.floor(Math.random() * PALETTE.length)];

        const randomX = () => sides
            ? (Math.random() < 0.5 ? 0.05 + Math.random() * 0.2 : 0.75 + Math.random() * 0.2)
            : 0.12 + Math.random() * 0.76;
        const launch = (xFrac?: number) => {
            const x = w * (xFrac ?? randomX());
            rockets.push({
                x,
                y: h + 4,
                vy: -(h / 70) - Math.random() * (h / 160),
                targetY: h * (0.12 + Math.random() * 0.3),
                color: pick(),
                trail: [],
            });
        };

        const explode = (r: Rocket) => {
            const count = Math.round((46 + Math.random() * 24) * intensity);
            const base = 1.6 + Math.random() * 1.4;
            for (let i = 0; i < count; i++) {
                const angle = (Math.PI * 2 * i) / count + Math.random() * 0.08;
                const speed = base * (0.55 + Math.random() * 0.45);
                sparks.push({
                    x: r.x, y: r.y,
                    vx: Math.cos(angle) * speed,
                    vy: Math.sin(angle) * speed,
                    life: 1,
                    decay: 0.006 + Math.random() * 0.006,
                    size: 1 + Math.random() * 1.2,
                    color: Math.random() < 0.25 ? "#fff7e0" : r.color,
                });
            }
        };

        // Opening salvo, spread across the width, then occasional bursts.
        const timers: number[] = [];
        for (let i = 0; i < salvo; i++) {
            const xFrac = sides ? undefined : (i + 0.5) / salvo + (Math.random() - 0.5) * 0.12;
            timers.push(window.setTimeout(() => launch(xFrac), 250 + i * 320));
        }
        const interval = window.setInterval(() => launch(), 1700);
        timers.push(window.setTimeout(() => window.clearInterval(interval), duration));

        let frame = 0;
        const start = performance.now();
        const tick = (now: number) => {
            ctx.clearRect(0, 0, w, h);
            ctx.globalCompositeOperation = "lighter";

            for (let i = rockets.length - 1; i >= 0; i--) {
                const r = rockets[i];
                r.trail.push({ x: r.x, y: r.y });
                if (r.trail.length > 8) r.trail.shift();
                r.y += r.vy;
                r.vy *= 0.985;
                r.trail.forEach((p, j) => {
                    ctx.globalAlpha = (j / r.trail.length) * 0.5;
                    ctx.fillStyle = "#fbbf24";
                    ctx.fillRect(p.x - 0.75, p.y, 1.5, 2);
                });
                if (r.y <= r.targetY || r.vy > -1) {
                    explode(r);
                    rockets.splice(i, 1);
                }
            }

            for (let i = sparks.length - 1; i >= 0; i--) {
                const s = sparks[i];
                s.x += s.vx;
                s.y += s.vy;
                s.vx *= 0.985;
                s.vy = s.vy * 0.985 + 0.022; // gentle gravity
                s.life -= s.decay;
                if (s.life <= 0) { sparks.splice(i, 1); continue; }
                ctx.globalAlpha = s.life * 0.9;
                ctx.beginPath();
                ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
                ctx.fillStyle = s.color;
                ctx.fill();
            }
            ctx.globalAlpha = 1;
            ctx.globalCompositeOperation = "source-over";

            const running = now - start < duration || rockets.length > 0 || sparks.length > 0;
            if (running) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);

        return () => {
            cancelAnimationFrame(frame);
            timers.forEach(t => window.clearTimeout(t));
            window.clearInterval(interval);
            ro.disconnect();
        };
    }, [reduce, duration, salvo, intensity, sides]);

    if (reduce) return null;
    return <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 pointer-events-none" />;
}
