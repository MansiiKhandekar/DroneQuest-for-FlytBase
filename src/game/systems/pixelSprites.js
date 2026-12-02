// Procedural 16-bit pixel-art sprite & tile generator for Phaser 3
// Draws crisp pixel grids onto offscreen canvases (zero emojis, industrial robotics aesthetic)

function makeCanvasTexture(scene, key, width, height, drawFn) {
  if (scene.textures.exists(key)) return;
  const tex = scene.textures.createCanvas(key, width, height);
  const ctx = tex.getContext();
  ctx.imageSmoothingEnabled = false;
  drawFn(ctx, width, height);
  tex.refresh();
}

function px(ctx, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

function drawCharacterFrame(ctx, ox, oy, dir, step, jacketColor, helmetColor) {
  // 32x32 frame
  // Shadow
  px(ctx, ox + 9, oy + 27, 14, 3, 'rgba(0,0,0,0.45)');

  // Legs (animated walk offset)
  const leftLegY = step === 1 ? 22 : 23;
  const rightLegY = step === 2 ? 22 : 23;
  px(ctx, ox + 11, oy + leftLegY, 4, 6, '#23262B');
  px(ctx, ox + 17, oy + rightLegY, 4, 6, '#23262B');
  // Boots
  px(ctx, ox + 11, oy + leftLegY + 4, 4, 2, '#121212');
  px(ctx, ox + 17, oy + rightLegY + 4, 4, 2, '#121212');

  // Torso / Jacket
  px(ctx, ox + 9, oy + 14, 14, 10, jacketColor);
  px(ctx, ox + 14, oy + 14, 4, 10, '#2B2F36'); // Vest stripe
  px(ctx, ox + 10, oy + 16, 2, 2, '#D95B28'); // Badge

  // Arms
  const armSwing = step === 1 ? 1 : step === 2 ? -1 : 0;
  px(ctx, ox + 6, oy + 15 + armSwing, 3, 7, jacketColor);
  px(ctx, ox + 23, oy + 15 - armSwing, 3, 7, jacketColor);
  px(ctx, ox + 6, oy + 21 + armSwing, 3, 2, '#E8C4A0');
  px(ctx, ox + 23, oy + 21 - armSwing, 3, 2, '#E8C4A0');

  // Head
  px(ctx, ox + 10, oy + 6, 12, 8, '#E8C4A0');
  // Eyes based on direction (0=down,1=up,2=left,3=right)
  if (dir === 0) {
    px(ctx, ox + 12, oy + 10, 2, 2, '#1A1A1A');
    px(ctx, ox + 18, oy + 10, 2, 2, '#1A1A1A');
  } else if (dir === 2) {
    px(ctx, ox + 11, oy + 10, 2, 2, '#1A1A1A');
  } else if (dir === 3) {
    px(ctx, ox + 19, oy + 10, 2, 2, '#1A1A1A');
  }

  // Industrial Hard Hat / Visor Cap
  px(ctx, ox + 9, oy + 3, 14, 5, helmetColor);
  px(ctx, ox + 8, oy + 7, 16, 2, '#F0F0F0');
}

export function generateAllPixelAssets(scene) {
  // 1. Floor Tiles (32x32)
  makeCanvasTexture(scene, 'tile-floor', 32, 32, (ctx) => {
    px(ctx, 0, 0, 32, 32, '#222428');
    px(ctx, 0, 0, 32, 1, '#2B2E33');
    px(ctx, 0, 0, 1, 32, '#2B2E33');
    px(ctx, 15, 15, 2, 2, '#2A2D32');
  });

  makeCanvasTexture(scene, 'tile-floor-lab', 32, 32, (ctx) => {
    px(ctx, 0, 0, 32, 32, '#1E252D');
    px(ctx, 0, 0, 32, 1, '#28333E');
    px(ctx, 0, 0, 1, 32, '#28333E');
  });

  makeCanvasTexture(scene, 'tile-floor-hazard', 32, 32, (ctx) => {
    px(ctx, 0, 0, 32, 32, '#272422');
    for (let i = 0; i < 32; i += 8) {
      px(ctx, i, 0, 4, 3, '#D95B28');
      px(ctx, i, 29, 4, 3, '#D95B28');
    }
  });

  makeCanvasTexture(scene, 'tile-outdoor', 32, 32, (ctx) => {
    px(ctx, 0, 0, 32, 32, '#1B201D');
    px(ctx, 6, 8, 2, 2, '#252E28');
    px(ctx, 22, 20, 2, 2, '#252E28');
  });

  makeCanvasTexture(scene, 'tile-wall', 32, 32, (ctx) => {
    px(ctx, 0, 0, 32, 32, '#34373D');
    px(ctx, 0, 0, 32, 6, '#454952');
    px(ctx, 0, 26, 32, 6, '#1E2024');
    px(ctx, 2, 12, 28, 2, '#2A2C30');
  });

  // 2. Player Spritesheet (4 cols x 3 walk frames? Let's make 128x128 sheet: 4 rows (down,up,left,right) x 3 frames)
  if (!scene.textures.exists('player-sheet')) {
    const tex = scene.textures.createCanvas('player-sheet', 96, 128);
    const ctx = tex.getContext();
    ctx.imageSmoothingEnabled = false;
    for (let dir = 0; dir < 4; dir++) {
      for (let step = 0; step < 3; step++) {
        drawCharacterFrame(ctx, step * 32, dir * 32, dir, step, '#3E6F9E', '#D95B28');
      }
    }
    tex.refresh();
    const t = scene.textures.get('player-sheet');
    for (let dir = 0; dir < 4; dir++) {
      for (let step = 0; step < 3; step++) {
        t.add(dir * 3 + step, 0, step * 32, dir * 32, 32, 32);
      }
    }
  }

  // 3. NPCs (32x32)
  makeCanvasTexture(scene, 'npc-aria', 32, 32, (ctx) => {
    drawCharacterFrame(ctx, 0, 0, 0, 0, '#D95B28', '#2A2D32');
  });
  makeCanvasTexture(scene, 'npc-marcus', 32, 32, (ctx) => {
    drawCharacterFrame(ctx, 0, 0, 0, 0, '#3E6F9E', '#3E6F9E');
  });
  makeCanvasTexture(scene, 'npc-priya', 32, 32, (ctx) => {
    drawCharacterFrame(ctx, 0, 0, 0, 0, '#D9A441', '#2E2E2E');
  });
  makeCanvasTexture(scene, 'npc-kenji', 32, 32, (ctx) => {
    drawCharacterFrame(ctx, 0, 0, 0, 0, '#3A7A65', '#3A7A65');
  });

  // 4. Facility Interactive Stations (48x48)
  // Drone Bay
  makeCanvasTexture(scene, 'station-drone', 48, 48, (ctx) => {
    px(ctx, 4, 8, 40, 32, '#2B2F36');
    px(ctx, 6, 10, 36, 28, '#1B1D21');
    // Quadrotor drone on bench
    px(ctx, 18, 18, 12, 10, '#F0F0F0');
    px(ctx, 21, 21, 6, 4, '#D95B28');
    // Arms & rotors
    px(ctx, 11, 13, 6, 6, '#5C5C5C');
    px(ctx, 31, 13, 6, 6, '#5C5C5C');
    px(ctx, 11, 29, 6, 6, '#5C5C5C');
    px(ctx, 31, 29, 6, 6, '#5C5C5C');
    px(ctx, 13, 15, 2, 2, '#3A7A65');
    px(ctx, 33, 15, 2, 2, '#3A7A65');
  });

  // Docking Station
  makeCanvasTexture(scene, 'station-dock', 48, 48, (ctx) => {
    px(ctx, 4, 4, 40, 40, '#35383E');
    px(ctx, 8, 8, 32, 32, '#1D2024');
    // H Landing Pad
    px(ctx, 14, 14, 4, 20, '#D95B28');
    px(ctx, 30, 14, 4, 20, '#D95B28');
    px(ctx, 14, 22, 20, 4, '#D95B28');
    // Status LEDs
    px(ctx, 6, 6, 4, 4, '#3A7A65');
    px(ctx, 38, 6, 4, 4, '#3E6F9E');
  });

  // Payload Rack
  makeCanvasTexture(scene, 'station-payload', 48, 48, (ctx) => {
    px(ctx, 6, 8, 36, 32, '#2D3138');
    px(ctx, 10, 12, 12, 12, '#1A1A1A');
    px(ctx, 13, 15, 6, 6, '#D95B28'); // Thermal lens
    px(ctx, 26, 12, 12, 12, '#1A1A1A');
    px(ctx, 29, 15, 6, 6, '#3E6F9E'); // Optical lens
    px(ctx, 10, 28, 28, 6, '#3A7A65'); // Calibration bar
  });

  // Control Console & Telemetry Wall
  makeCanvasTexture(scene, 'station-console', 48, 48, (ctx) => {
    px(ctx, 4, 10, 40, 28, '#262D38');
    px(ctx, 7, 13, 16, 12, '#16283B');
    px(ctx, 25, 13, 16, 12, '#16283B');
    px(ctx, 9, 16, 10, 2, '#3E6F9E');
    px(ctx, 9, 20, 12, 2, '#D95B28');
    px(ctx, 27, 16, 10, 6, '#3A7A65');
    px(ctx, 10, 29, 28, 5, '#454A54');
  });

  // Flinks Terminal
  makeCanvasTexture(scene, 'station-flinks', 48, 48, (ctx) => {
    px(ctx, 8, 6, 32, 36, '#2A2926');
    px(ctx, 12, 10, 24, 14, '#181818');
    px(ctx, 14, 14, 6, 6, '#D9A441');
    px(ctx, 28, 14, 6, 6, '#3E6F9E');
    px(ctx, 20, 16, 8, 2, '#D95B28');
    px(ctx, 12, 28, 24, 10, '#363636');
  });

  // AI Terminal (Verkos)
  makeCanvasTexture(scene, 'station-ai', 48, 48, (ctx) => {
    px(ctx, 8, 6, 32, 36, '#1E2C28');
    px(ctx, 12, 10, 24, 18, '#121D1A');
    px(ctx, 18, 14, 12, 10, '#3A7A65');
    px(ctx, 21, 17, 6, 4, '#7CE0BE');
    px(ctx, 12, 32, 24, 4, '#D95B28');
  });

  // Mission Board & Industry Map
  makeCanvasTexture(scene, 'station-board', 48, 48, (ctx) => {
    px(ctx, 4, 8, 40, 32, '#2B2B2E');
    px(ctx, 8, 12, 14, 10, '#D95B28');
    px(ctx, 26, 12, 14, 10, '#3E6F9E');
    px(ctx, 8, 26, 32, 10, '#3A7A65');
  });

  // Solar Array Field Tile (48x48)
  makeCanvasTexture(scene, 'station-solar', 48, 48, (ctx) => {
    px(ctx, 4, 6, 40, 36, '#1B2D40');
    px(ctx, 6, 8, 16, 14, '#2A4E73');
    px(ctx, 26, 8, 16, 14, '#2A4E73');
    px(ctx, 6, 26, 16, 14, '#2A4E73');
    px(ctx, 26, 26, 16, 14, '#D95B28'); // Simulated thermal hotspot panel!
  });

  // Flying Pixel Patrol Drone (24x24)
  makeCanvasTexture(scene, 'patrol-drone', 24, 24, (ctx) => {
    px(ctx, 8, 8, 8, 8, '#F0F0F0');
    px(ctx, 10, 10, 4, 4, '#D95B28');
    px(ctx, 2, 2, 6, 6, '#999999');
    px(ctx, 16, 2, 6, 6, '#999999');
    px(ctx, 2, 16, 6, 6, '#999999');
    px(ctx, 16, 16, 6, 6, '#999999');
  });
}
