import React, { useState, useEffect, useRef } from 'react';
import { Vehicle } from '../../types/vehicle';
import { Play, RotateCcw, Zap, Gauge } from 'lucide-react';

interface AnimatedTachometerProps {
  vehicle: Vehicle;
}

export const AnimatedTachometer: React.FC<AnimatedTachometerProps> = ({ vehicle }) => {
  const [rpm, setRpm] = useState(850); // idle 850 RPM
  const [speed, setSpeed] = useState(0);
  const [gear, setGear] = useState<'P' | '1' | '2' | '3' | '4' | 'D'>('P');
  const [isLaunching, setIsLaunching] = useState(false);
  const [launchTimer, setLaunchTimer] = useState(0);
  const animationFrameRef = useRef<number | null>(null);

  // Tachometer geometry
  // Arc spans from 135 deg to 405 deg (270 deg sweep)
  const minRpm = 0;
  const maxRpm = 9000;
  const redlineRpm = 7500;
  
  // Calculate needle angle
  const rpmRatio = Math.min(Math.max((rpm - minRpm) / (maxRpm - minRpm), 0), 1);
  const needleAngle = 135 + rpmRatio * 270;

  // Launch simulation (0-100 km/h sprint test)
  const triggerLaunchControl = () => {
    if (isLaunching) return;
    setIsLaunching(true);
    setGear('1');
    setSpeed(0);
    setRpm(4200); // launch control pre-rev

    const startTime = performance.now();
    const targetTimeSec = vehicle.acceleration; // e.g. 3.4 seconds

    const animate = (time: number) => {
      const elapsed = (time - startTime) / 1000;
      setLaunchTimer(parseFloat(elapsed.toFixed(2)));

      if (elapsed < targetTimeSec) {
        const progress = elapsed / targetTimeSec;
        const currentSpeed = Math.round(progress * 100);
        setSpeed(currentSpeed);

        // Simulate gearbox shift cycles
        if (progress < 0.35) {
          setGear('1');
          setRpm(4000 + Math.round((progress / 0.35) * 4200));
        } else if (progress < 0.75) {
          setGear('2');
          setRpm(5200 + Math.round(((progress - 0.35) / 0.4) * 3200));
        } else {
          setGear('3');
          setRpm(5500 + Math.round(((progress - 0.75) / 0.25) * 2700));
        }

        animationFrameRef.current = requestAnimationFrame(animate);
      } else {
        // Finished 0-100 sprint
        setSpeed(100);
        setRpm(6800);
        setGear('D');
        setLaunchTimer(targetTimeSec);
        setTimeout(() => {
          setIsLaunching(false);
          setRpm(900);
          setSpeed(0);
          setGear('P');
        }, 2500);
      }
    };

    animationFrameRef.current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  // Quick blip
  const handleRevOnce = () => {
    if (isLaunching) return;
    setRpm(6200);
    setTimeout(() => {
      setRpm(900);
    }, 600);
  };

  return (
    <div className="flex flex-col items-center justify-center p-8 bg-[#111111]/90 border border-white/[0.08] rounded-sm relative overflow-hidden">
      {/* Background gauge glow */}
      <div className="absolute inset-0 bg-radial from-[#B49A75]/10 via-transparent to-transparent pointer-events-none" />

      {/* SVG Tachometer Dial */}
      <div className="relative w-72 h-72 sm:w-80 sm:h-80 flex items-center justify-center">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 300 300">
          {/* Track Arc Background */}
          <circle
            cx="150"
            cy="150"
            r="120"
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="12"
            strokeDasharray="565"
            strokeDashoffset="141"
            strokeLinecap="round"
          />

          {/* Active RPM Track */}
          <circle
            cx="150"
            cy="150"
            r="120"
            fill="none"
            stroke={rpm > redlineRpm ? '#ef4444' : '#B49A75'}
            strokeWidth="12"
            strokeDasharray="565"
            strokeDashoffset={565 - (rpm / maxRpm) * 424}
            strokeLinecap="round"
            className="transition-all duration-150"
          />

          {/* Redline Zone Accent Arc */}
          <circle
            cx="150"
            cy="150"
            r="120"
            fill="none"
            stroke="rgba(239, 68, 68, 0.35)"
            strokeWidth="12"
            strokeDasharray="80 485"
            strokeDashoffset="-344"
            strokeLinecap="butt"
          />
        </svg>

        {/* Tachometer Tick Numbers */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none font-mono text-[10px] text-[#929292]">
          <span className="absolute bottom-10 left-16">0</span>
          <span className="absolute top-28 left-8">2</span>
          <span className="absolute top-12 left-24">4</span>
          <span className="absolute top-12 right-24">6</span>
          <span className="absolute top-28 right-8 text-red-400">8</span>
          <span className="absolute bottom-10 right-16 text-red-500">9</span>
          <span className="absolute top-20 text-[9px] uppercase tracking-widest text-[#707070]">
            x1000 RPM
          </span>
        </div>

        {/* Needle */}
        <div
          className="absolute w-full h-full flex items-center justify-center pointer-events-none transition-transform duration-100 ease-out"
          style={{ transform: `rotate(${needleAngle}deg)` }}
        >
          <div className="w-1 h-28 bg-gradient-to-t from-transparent via-[#B49A75] to-[#F5F3EF] -translate-y-12 rounded-full shadow-[0_0_12px_#B49A75]" />
        </div>

        {/* Center Hub & Digital Display */}
        <div className="absolute w-32 h-32 rounded-full bg-[#090909] border border-white/[0.12] flex flex-col items-center justify-center z-10 shadow-xl">
          <div className="text-[10px] font-mono text-[#929292] uppercase tracking-wider">
            Gear
          </div>
          <div className="text-3xl font-serif font-bold text-[#F5F3EF] leading-none my-0.5">
            {gear}
          </div>
          <div className="font-mono text-sm text-[#B49A75] tabular-nums">
            {speed} <span className="text-[10px] text-[#929292]">KM/H</span>
          </div>
        </div>
      </div>

      {/* Live Telemetry Info */}
      <div className="w-full flex items-center justify-between text-xs font-mono text-[#929292] pt-4 border-t border-white/[0.08] mt-2">
        <div>
          RPM: <span className="text-[#F5F3EF] tabular-nums font-bold">{rpm}</span>
        </div>
        <div>
          Sprint Timer:{' '}
          <span className="text-[#B49A75] tabular-nums font-bold">{launchTimer}s</span>
        </div>
      </div>

      {/* Interactive Controls */}
      <div className="flex flex-wrap items-center justify-center gap-3 mt-6 w-full">
        <button
          onClick={handleRevOnce}
          disabled={isLaunching}
          className="px-4 py-2 text-xs font-mono uppercase tracking-wider bg-white/[0.06] hover:bg-white/[0.12] text-[#F5F3EF] border border-white/[0.1] rounded-sm transition-all cursor-pointer disabled:opacity-50"
        >
          Rev Engine
        </button>

        <button
          onClick={triggerLaunchControl}
          disabled={isLaunching}
          className="px-4 py-2 text-xs font-mono uppercase tracking-wider bg-[#B49A75] hover:bg-[#c5ad8b] text-[#090909] font-bold rounded-sm transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50 shadow-sm"
        >
          <Zap className="w-3.5 h-3.5" />
          {isLaunching ? 'Launching...' : '0–100 Sprint Test'}
        </button>
      </div>
    </div>
  );
};
