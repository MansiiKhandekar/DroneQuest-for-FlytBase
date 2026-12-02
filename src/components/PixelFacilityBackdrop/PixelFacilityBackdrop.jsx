import React, { useEffect, useRef } from 'react';

/**
 * Custom 16-bit style pixel-art industrial drone facility backdrop rendered to a crisp offscreen-scaled canvas.
 * Depicts automated docking pads, hangar bays, control tower radar, solar test array, and an autonomous drone patrol.
 */
export default function PixelFacilityBackdrop() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const W = 320;
    const H = 180;
    canvas.width = W;
    canvas.height = H;

    let animId;
    let tick = 0;

    const drawPixelRect = (x, y, w, h, color) => {
      ctx.fillStyle = color;
      ctx.fillRect(Math.floor(x), Math.floor(y), Math.floor(w), Math.floor(h));
    };

    const render = () => {
      tick += 1;

      // Industrial Charcoal Night Sky & Horizon
      drawPixelRect(0, 0, W, H, '#161616');
      drawPixelRect(0, 0, W, 96, '#1B1D21');

      // Distant industrial skyline silhouettes
      const buildings = [
        [8, 62, 22, 34],
        [34, 54, 18, 42],
        [58, 68, 28, 28],
        [232, 50, 26, 46],
        [264, 60, 24, 36],
        [292, 66, 22, 30],
      ];
      buildings.forEach(([bx, by, bw, bh]) => {
        drawPixelRect(bx, by, bw, bh, '#23252A');
        drawPixelRect(bx + 2, by + 4, 3, 2, '#3E6F9E');
        drawPixelRect(bx + bw - 6, by + 10, 3, 2, '#2E2E2E');
      });

      // Horizon Beacon Strip
      drawPixelRect(0, 95, W, 2, '#2E2E2E');

      // Asphalt Compound Apron
      drawPixelRect(0, 97, W, 83, '#202022');
      // Apron grid lines
      for (let gx = 0; gx < W; gx += 32) {
        drawPixelRect(gx, 97, 1, 83, '#272729');
      }
      for (let gy = 97; gy < H; gy += 20) {
        drawPixelRect(0, gy, W, 1, '#272729');
      }

      // Left: Solar Test Array
      for (let row = 0; row < 3; row++) {
        for (let col = 0; col < 4; col++) {
          const sx = 12 + col * 18;
          const sy = 112 + row * 16;
          drawPixelRect(sx, sy, 15, 11, '#2B3E56');
          drawPixelRect(sx + 1, sy + 1, 13, 9, '#3E6F9E');
          drawPixelRect(sx + 7, sy + 1, 1, 9, '#233347');
          drawPixelRect(sx + 1, sy + 5, 13, 1, '#233347');
        }
      }
      // Subtle simulated thermal hotspot blink on one panel
      if (Math.floor(tick / 25) % 2 === 0) {
        drawPixelRect(12 + 2 * 18 + 3, 112 + 16 + 3, 6, 4, '#D95B28');
      }

      // Center: Main Drone Operations Hangar & Control Tower
      drawPixelRect(98, 44, 116, 54, '#2A2A2D');
      drawPixelRect(98, 44, 116, 4, '#3D3D3D');
      // Signal Orange industrial accent stripe
      drawPixelRect(98, 52, 116, 3, '#D95B28');
      // Hangar Bay Doors
      drawPixelRect(108, 62, 40, 36, '#1A1A1C');
      drawPixelRect(110, 64, 36, 34, '#212428');
      drawPixelRect(156, 62, 46, 20, '#1D2C3A'); // Control room glass
      drawPixelRect(158, 64, 42, 16, '#27425B');
      // Control screen glow bars inside glass
      drawPixelRect(162, 68, 12, 7, '#3A7A65');
      drawPixelRect(178, 68, 16, 7, '#D95B28');

      // Comms Mast & Radar on Tower Roof
      drawPixelRect(184, 24, 3, 20, '#5C5C5C');
      const radarBlink = Math.floor(tick / 18) % 2 === 0;
      drawPixelRect(184, 22, 3, 2, radarBlink ? '#D95B28' : '#7A3316');
      drawPixelRect(179, 30, 13, 2, '#999999');

      // Right: Automated Docking Stations (Pad A-01 & Pad A-02)
      [226, 270].forEach((dx, idx) => {
        const dy = 118;
        drawPixelRect(dx, dy, 34, 26, '#2E2E32');
        drawPixelRect(dx + 2, dy + 2, 30, 22, '#1E1E21');
        // Landing H / Pad markings
        drawPixelRect(dx + 8, dy + 6, 2, 14, '#D95B28');
        drawPixelRect(dx + 24, dy + 6, 2, 14, '#D95B28');
        drawPixelRect(dx + 8, dy + 12, 18, 2, '#D95B28');
        // Dock status LED
        drawPixelRect(dx + 3, dy + 3, 3, 3, idx === 0 ? '#3A7A65' : '#3E6F9E');
      });

      // Docked Drone on Pad A-02
      drawPixelRect(281, 126, 12, 8, '#D6D6D6');
      drawPixelRect(278, 124, 4, 2, '#999999');
      drawPixelRect(292, 124, 4, 2, '#999999');
      drawPixelRect(278, 134, 4, 2, '#999999');
      drawPixelRect(292, 134, 4, 2, '#999999');

      // Animated Patrol Drone flying above Solar Array -> Dock Pad A-01
      const phase = (tick * 0.6) % 260;
      const droneX = phase < 130 ? 45 + phase * 1.4 : 227 - (phase - 130) * 1.4;
      const droneY = 76 + Math.sin(tick * 0.08) * 6;

      // Ground scan beam cone
      ctx.fillStyle = 'rgba(217, 91, 40, 0.14)';
      ctx.beginPath();
      ctx.moveTo(droneX + 5, droneY + 6);
      ctx.lineTo(droneX - 10, droneY + 38);
      ctx.lineTo(droneX + 20, droneY + 38);
      ctx.closePath();
      ctx.fill();

      // Drone shadow
      drawPixelRect(droneX, droneY + 38, 12, 3, 'rgba(0,0,0,0.45)');
      // Drone chassis
      drawPixelRect(droneX, droneY, 12, 5, '#F0F0F0');
      drawPixelRect(droneX + 4, droneY + 4, 4, 3, '#D95B28');
      // Rotors
      const rotorW = tick % 4 < 2 ? 6 : 3;
      drawPixelRect(droneX - 4, droneY - 2, rotorW, 1, '#999999');
      drawPixelRect(droneX + 10, droneY - 2, rotorW, 1, '#999999');
      // Navigation LED
      drawPixelRect(droneX + 1, droneY + 1, 2, 2, tick % 20 < 10 ? '#3A7A65' : '#3E6F9E');

      // Pixel Engineer Character standing near Hangar
      const px = 122;
      const py = 92;
      drawPixelRect(px, py, 6, 4, '#D95B28'); // Helmet
      drawPixelRect(px + 1, py + 4, 4, 3, '#E8C4A0'); // Face
      drawPixelRect(px, py + 7, 6, 6, '#3E6F9E'); // Jacket
      drawPixelRect(px + 1, py + 13, 2, 4, '#242424'); // Legs
      drawPixelRect(px + 3, py + 13, 2, 4, '#242424');

      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pixelated"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        opacity: 0.48,
        pointerEvents: 'none',
      }}
    />
  );
}
