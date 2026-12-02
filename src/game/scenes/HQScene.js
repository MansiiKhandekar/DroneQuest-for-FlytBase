import Phaser from 'phaser';
import { generateAllPixelAssets } from '../systems/pixelSprites';
import { buildHQTileGrid, HQ_STATIONS, HQ_ZONES, TILE_SIZE, MAP_COLS, MAP_ROWS } from '../maps/hqMap';
import { gameBridge } from '../systems/gameBridge';

export default class HQScene extends Phaser.Scene {
  constructor() {
    super('HQScene');
    this.player = null;
    this.cursors = null;
    this.wasd = null;
    this.keyE = null;
    this.keyEsc = null;
    this.stationSprites = [];
    this.nearestStation = null;
    this.promptText = null;
    this.patrolDrone = null;
    this.patrolTime = 0;
  }

  create() {
    generateAllPixelAssets(this);

    const worldW = MAP_COLS * TILE_SIZE;
    const worldH = MAP_ROWS * TILE_SIZE;
    this.physics.world.setBounds(0, 0, worldW, worldH);

    // Build tile floor & collision wall group
    const grid = buildHQTileGrid();
    const walls = this.physics.add.staticGroup();

    const tileTextureMap = {
      0: 'tile-floor',
      1: 'tile-wall',
      2: 'tile-floor-lab',
      3: 'tile-floor-hazard',
      4: 'tile-outdoor',
    };

    for (let r = 0; r < MAP_ROWS; r++) {
      for (let c = 0; c < MAP_COLS; c++) {
        const val = grid[r][c];
        const x = c * TILE_SIZE + TILE_SIZE / 2;
        const y = r * TILE_SIZE + TILE_SIZE / 2;
        if (val === 1) {
          const wall = walls.create(x, y, 'tile-wall');
          wall.refreshBody();
        } else {
          this.add.image(x, y, tileTextureMap[val] || 'tile-floor');
        }
      }
    }

    // Zone floor labels
    HQ_ZONES.forEach((z) => {
      this.add
        .text(z.x, z.y, z.label, {
          fontFamily: 'Geist Mono, monospace',
          fontSize: '10px',
          color: '#D95B28',
          backgroundColor: 'rgba(26,26,26,0.85)',
          padding: { x: 6, y: 3 },
        })
        .setOrigin(0.5, 0.5)
        .setDepth(2);
    });

    // Place interactive stations & NPCs
    const stationColliders = this.physics.add.staticGroup();
    this.stationSprites = HQ_STATIONS.map((st) => {
      const x = st.tx * TILE_SIZE + TILE_SIZE / 2;
      const y = st.ty * TILE_SIZE + TILE_SIZE / 2;

      const sprite = stationColliders.create(x, y, st.texture);
      sprite.setDepth(4);
      sprite.setImmovable(true);
      if (st.kind === 'station') {
        sprite.setSize(38, 36);
      } else {
        sprite.setSize(22, 22);
      }

      const label = this.add
        .text(x, y - 28, st.name, {
          fontFamily: 'Geist, sans-serif',
          fontSize: '10px',
          color: '#F0F0F0',
          backgroundColor: 'rgba(20,20,20,0.82)',
          padding: { x: 4, y: 2 },
        })
        .setOrigin(0.5, 1)
        .setDepth(6);

      return { data: st, sprite, label };
    });

    // Create animations for Player
    const dirNames = ['down', 'up', 'left', 'right'];
    dirNames.forEach((dir, idx) => {
      if (!this.anims.exists(`walk-${dir}`)) {
        this.anims.create({
          key: `walk-${dir}`,
          frames: [
            { key: 'player-sheet', frame: idx * 3 + 0 },
            { key: 'player-sheet', frame: idx * 3 + 1 },
            { key: 'player-sheet', frame: idx * 3 + 0 },
            { key: 'player-sheet', frame: idx * 3 + 2 },
          ],
          frameRate: 8,
          repeat: -1,
        });
      }
    });

    // Player spawn in Ops Lobby
    this.player = this.physics.add.sprite(12 * TILE_SIZE, 6 * TILE_SIZE, 'player-sheet', 0);
    this.player.setDepth(5);
    this.player.setCollideWorldBounds(true);
    this.player.setSize(18, 16);
    this.player.setOffset(7, 14);
    this.playerFacing = 'down';

    this.physics.add.collider(this.player, walls);
    this.physics.add.collider(this.player, stationColliders);

    // Autonomous Patrol Drone flying between Dock A-01 & Solar Array
    this.patrolDrone = this.add.image(8 * TILE_SIZE, 4 * TILE_SIZE, 'patrol-drone').setDepth(9);

    // Camera follow
    this.cameras.main.setBounds(0, 0, worldW, worldH);
    this.cameras.main.startFollow(this.player, true, 0.12, 0.12);
    this.cameras.main.setZoom(1.25);

    // Floating interaction prompt
    this.promptText = this.add
      .text(0, 0, '', {
        fontFamily: 'Geist Mono, monospace',
        fontSize: '11px',
        color: '#FFFFFF',
        backgroundColor: '#D95B28',
        padding: { x: 8, y: 4 },
      })
      .setOrigin(0.5, 1)
      .setDepth(20)
      .setVisible(false);

    // Keyboard controls
    this.cursors = this.input.keyboard.createCursorKeys();
    this.wasd = this.input.keyboard.addKeys('W,A,S,D');
    this.keyE = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E);
    this.keyEsc = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.ESCAPE);

    // Listen to remote interact requests from React HUD button
    this._unsubRemoteInteract = gameBridge.on('trigger-interact', () => {
      if (this.nearestStation && !gameBridge.modalOpen) {
        gameBridge.emit('interact-station', this.nearestStation.data);
      }
    });

    this._unsubTeleport = gameBridge.on('teleport-station', (stationId) => {
      const target = this.stationSprites.find((s) => s.data.id === stationId);
      if (target && this.player) {
        this.player.setPosition(target.sprite.x, target.sprite.y + 40);
      }
    });

    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      if (this._unsubRemoteInteract) this._unsubRemoteInteract();
      if (this._unsubTeleport) this._unsubTeleport();
    });
  }

  update(_time, delta) {
    if (!this.player) return;

    // Animate autonomous drone patrol
    this.patrolTime += delta * 0.001;
    const t = (Math.sin(this.patrolTime * 0.65) + 1) / 2;
    const dx = Phaser.Math.Linear(8.5 * TILE_SIZE, 26.5 * TILE_SIZE, t);
    const dy = 4 * TILE_SIZE + Math.sin(this.patrolTime * 2.2) * 14;
    if (this.patrolDrone) {
      this.patrolDrone.setPosition(dx, dy);
    }

    if (Phaser.Input.Keyboard.JustDown(this.keyEsc)) {
      gameBridge.emit('close-modal');
    }

    // Pause movement while React modal is open
    if (gameBridge.modalOpen) {
      this.player.setVelocity(0, 0);
      this.player.anims.stop();
      return;
    }

    const speed = 175;
    let vx = 0;
    let vy = 0;

    if (this.cursors.left.isDown || this.wasd.A.isDown) vx = -1;
    else if (this.cursors.right.isDown || this.wasd.D.isDown) vx = 1;

    if (this.cursors.up.isDown || this.wasd.W.isDown) vy = -1;
    else if (this.cursors.down.isDown || this.wasd.S.isDown) vy = 1;

    if (vx !== 0 && vy !== 0) {
      const norm = Math.SQRT1_2;
      vx *= norm;
      vy *= norm;
    }

    this.player.setVelocity(vx * speed, vy * speed);

    if (vx !== 0 || vy !== 0) {
      if (Math.abs(vx) > Math.abs(vy)) {
        this.playerFacing = vx < 0 ? 'left' : 'right';
      } else {
        this.playerFacing = vy < 0 ? 'up' : 'down';
      }
      this.player.anims.play(`walk-${this.playerFacing}`, true);
    } else {
      this.player.anims.stop();
      const idleFrameMap = { down: 0, up: 3, left: 6, right: 9 };
      this.player.setFrame(idleFrameMap[this.playerFacing] || 0);
    }

    // Find nearest interactive station within 58px
    let closest = null;
    let closestDist = 58;
    for (const st of this.stationSprites) {
      const dist = Phaser.Math.Distance.Between(
        this.player.x,
        this.player.y,
        st.sprite.x,
        st.sprite.y
      );
      if (dist < closestDist) {
        closestDist = dist;
        closest = st;
      }
    }

    this.nearestStation = closest;
    gameBridge.emit('nearest-station', closest ? closest.data : null);

    if (closest) {
      this.promptText.setText(`[E] ${closest.data.name}`);
      this.promptText.setPosition(closest.sprite.x, closest.sprite.y - 44);
      this.promptText.setVisible(true);

      if (Phaser.Input.Keyboard.JustDown(this.keyE)) {
        gameBridge.emit('interact-station', closest.data);
      }
    } else {
      this.promptText.setVisible(false);
    }
  }
}
