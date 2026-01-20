// Bundled Game Script

class Package {
    constructor(game, x, y, type = 'normal') {
        this.game = game;
        this.pos = { x: x, y: y };
        this.vel = { x: 0, y: 0 };
        this.size = { w: 20, h: 20 };
        this.type = type;
        this.isHeld = false;
        this.grounded = false;

        // Properties based on type
        this.weight = 1.0;
        this.bounciness = 0.2;
        this.color = '#8B4513'; // Brown box

        this.setupProperties();
    }

    setupProperties() {
        switch (this.type) {
            case 'heavy':
                this.weight = 2.0;
                this.color = '#333';
                break;
            case 'light':
                this.weight = 0.5;
                this.color = '#EEE';
                break;
            case 'sticky':
                this.bounciness = 0;
                this.color = '#00FF00';
                break;
            case 'bouncy':
                this.bounciness = 0.8;
                this.color = '#FF00FF';
                break;
        }
    }

    update(dt) {
        if (this.isHeld) {
            // Position is updated by player
            return;
        }
        // Physics is handled by Physics engine
    }

    draw(ctx) {
        ctx.fillStyle = this.color;
        ctx.fillRect(this.pos.x, this.pos.y, this.size.w, this.size.h);

        // Draw "tape"
        ctx.fillStyle = 'rgba(255,255,255,0.3)';
        ctx.fillRect(this.pos.x + 8, this.pos.y, 4, this.size.h);
        ctx.fillRect(this.pos.x, this.pos.y + 8, this.size.w, 4);
    }
}

class LevelManager {
    constructor(game) {
        this.game = game;
        this.currentLevelIndex = 0;
        this.currentLevel = null;
        this.levelsData = {
            1: {
                name: "Plain Biome (Tutorial)",
                bgColor: "#87CEEB",
                start: { x: 100, y: 500 },
                platforms: [
                    { x: 50, y: 600, w: 400, h: 50 }, // Start
                    { x: 500, y: 500, w: 200, h: 20 },
                    { x: 800, y: 400, w: 300, h: 50 }, // End
                ],
                gravityFields: [
                    { x: 600, y: -500, w: 100, h: 1100, type: 'purple' } // Lift - Extended up
                ],
                packagesData: [
                    { x: 200, y: 550, type: 'normal' }
                ],
                deliveryPoint: { x: 900, y: 350, w: 50, h: 50 },
                tutorial: "Arrows to Move. SPACE to Jump. Hold SHIFT to Fly! 'E' to grab package.",
                refuelStations: [
                    { x: 50, y: 590, w: 100, h: 10 }, // Start station
                    // Removed end station to force fuel management
                ]
            },
            2: {
                name: "Flowery Meadow",
                bgColor: "#98FB98",
                start: { x: 50, y: 500 },
                platforms: [
                    { x: 0, y: 600, w: 300, h: 50 },
                    { x: 400, y: 500, w: 100, h: 20 },
                    { x: 600, y: 400, w: 100, h: 20 },
                    { x: 800, y: 300, w: 400, h: 50 },
                ],
                gravityFields: [
                    { x: 350, y: -500, w: 400, h: 900, type: 'pink' } // Left push - Extended up
                ],
                packagesData: [
                    { x: 100, y: 550, type: 'light' }
                ],
                deliveryPoint: { x: 1000, y: 250, w: 50, h: 50 },
                tutorial: "Pink fields push you LEFT. Press E to grab the package!",
                refuelStations: [
                    { x: 0, y: 590, w: 100, h: 10 },
                    // Removed intermediate station
                ]
            },
            3: {
                name: "Spruce Forest",
                bgColor: "#2E8B57",
                start: { x: 50, y: 600 },
                platforms: [
                    { x: 0, y: 650, w: 200, h: 50 },
                    { x: 300, y: 500, w: 150, h: 20 },
                    { x: 600, y: 300, w: 150, h: 20 },
                    { x: 900, y: 200, w: 300, h: 50 },
                ],
                gravityFields: [
                    { x: 250, y: -500, w: 100, h: 1100, type: 'blue' }, // Right push - Extended
                    { x: 550, y: -500, w: 100, h: 1100, type: 'purple' } // Lift - Extended
                ],
                packagesData: [
                    { x: 100, y: 600, type: 'heavy' }
                ],
                deliveryPoint: { x: 1000, y: 150, w: 50, h: 50 },
                tutorial: "Blue fields push RIGHT. Heavy packages are harder to carry!",
                refuelStations: [
                    { x: 50, y: 640, w: 100, h: 10 },
                    { x: 360, y: 490, w: 50, h: 10 } // Moved to Platform 2, safe from blue field
                ]
            },
            4: {
                name: "Snowy Biome",
                bgColor: "#E0FFFF",
                start: { x: 50, y: 600 },
                platforms: [
                    { x: 0, y: 650, w: 200, h: 50 },
                    { x: 300, y: 650, w: 200, h: 50 },
                    { x: 600, y: 650, w: 200, h: 50 },
                    { x: 900, y: 650, w: 300, h: 50 },
                ],
                gravityFields: [
                    { x: 200, y: -500, w: 100, h: 1220, type: 'white' }, // Heavy Down - Extended
                    { x: 500, y: -500, w: 100, h: 1220, type: 'white' },
                    { x: 800, y: -500, w: 100, h: 1220, type: 'white' }
                ],
                packagesData: [
                    { x: 100, y: 600, type: 'sticky' }
                ],
                deliveryPoint: { x: 1000, y: 600, w: 50, h: 50 },
                tutorial: "White fields have STRONG gravity. Use your Jetpack (Shift)!",
                refuelStations: [
                    { x: 50, y: 640, w: 100, h: 10 },
                    // Removed middle station
                    { x: 650, y: 640, w: 100, h: 10 }
                ]
            },
            5: {
                name: "Mountain/Rocky",
                bgColor: "#808080",
                start: { x: 50, y: 600 },
                platforms: [
                    { x: 0, y: 650, w: 150, h: 50 },
                    { x: 200, y: 500, w: 100, h: 20 },
                    { x: 400, y: 350, w: 100, h: 20 },
                    { x: 600, y: 200, w: 100, h: 20 },
                    { x: 800, y: 100, w: 400, h: 50 },
                ],
                gravityFields: [
                    { x: 150, y: -500, w: 650, h: 1220, type: 'normal' } // Just normal, but tricky jumps
                ],
                packagesData: [
                    { x: 50, y: 600, type: 'bouncy' },
                    { x: 100, y: 600, type: 'heavy' } // Two packages!
                ],
                deliveryPoint: { x: 1000, y: 50, w: 50, h: 50 },
                tutorial: "Two packages! You need to deliver BOTH. Look for Green Pads to Refuel.",
                hazards: [],
                refuelStations: [
                    { x: 0, y: 640, w: 100, h: 10 },
                    // Removed some stations to make it harder
                    { x: 400, y: 340, w: 50, h: 10 },
                    { x: 800, y: 90, w: 100, h: 10 }
                ]
            },
            6: {
                name: "Crystal Cave",
                bgColor: "#4B0082",
                start: { x: 50, y: 550 }, // Moved start up slightly
                platforms: [
                    { x: 0, y: 600, w: 200, h: 50 },
                    { x: 250, y: 450, w: 100, h: 20 }, // Closer platform
                    { x: 500, y: 300, w: 100, h: 20 }, // Stepped up
                    { x: 800, y: 500, w: 300, h: 50 }, // End platform
                ],
                gravityFields: [
                    // Mixed fields - Extended
                    { x: 250, y: -500, w: 100, h: 1000, type: 'pink' },
                    { x: 500, y: -500, w: 100, h: 1000, type: 'blue' },
                    { x: 750, y: -500, w: 100, h: 1000, type: 'white' }
                ],
                packagesData: [
                    { x: 50, y: 550, type: 'normal' }
                ],
                deliveryPoint: { x: 900, y: 450, w: 50, h: 50 },
                tutorial: "Chaos! Navigate the mixed fields.",
                hazards: [
                    { x: 375, y: 0, w: 10, h: 720, type: 'laser' }, // Between platforms
                    { x: 625, y: 0, w: 10, h: 720, type: 'laser' }
                ],
                refuelStations: [
                    { x: 50, y: 590, w: 100, h: 10 },
                    { x: 500, y: 290, w: 50, h: 10 } // Only one mid-way refuel
                ]
            }
        };
    }

    hasLevel(index) {
        return !!this.levelsData[index];
    }

    loadLevel(index) {
        if (this.levelsData[index]) {
            this.currentLevelIndex = index;
            const data = this.levelsData[index];

            this.currentLevel = {
                ...data,
                packages: data.packagesData.map(p => new Package(this.game, p.x, p.y, p.type))
            };

            this.game.player.pos = { ...this.currentLevel.start };
            this.game.player.vel = { x: 0, y: 0 };
            this.game.player.holdingPackage = null;
            this.game.player.fuel = this.game.player.maxFuel;

            // Trigger tutorial
            if (data.tutorial) {
                this.game.showTutorial(data.tutorial);
            }
        }
    }

    update(dt) {
        if (!this.currentLevel) return;

        // Check win condition
        const d = this.currentLevel.deliveryPoint;

        // Iterate backwards to remove packages safely
        for (let i = this.currentLevel.packages.length - 1; i >= 0; i--) {
            const pkg = this.currentLevel.packages[i];

            // Check if package overlaps delivery point
            if (pkg.pos.x < d.x + d.w &&
                pkg.pos.x + pkg.size.w > d.x &&
                pkg.pos.y < d.y + d.h &&
                pkg.pos.y + pkg.size.h > d.y) {

                // Package delivered!
                // If held, release it first
                if (pkg.isHeld) {
                    this.game.player.holdingPackage = null;
                    pkg.isHeld = false;
                }

                // Remove from world
                this.currentLevel.packages.splice(i, 1);

                // Visual feedback (optional console log or sound later)
                // console.log("Package Delivered!");
            }
        }

        // Win if no packages left
        if (this.currentLevel.packages.length === 0) {
            this.game.levelComplete();
        }
    }

    draw(ctx) {
        if (!this.currentLevel) return;

        // Draw Platforms
        ctx.fillStyle = '#4CAF50'; // Grass green default
        // Could vary platform color by biome
        if (this.currentLevelIndex === 4) ctx.fillStyle = '#FFFFA5'; // Snow
        if (this.currentLevelIndex === 5) ctx.fillStyle = '#555'; // Rock

        for (const p of this.currentLevel.platforms) {
            ctx.fillRect(p.x, p.y, p.w, p.h);
        }

        // Draw Refuel Stations
        if (this.currentLevel.refuelStations) {
            ctx.fillStyle = '#00FF00'; // Green pads
            for (const s of this.currentLevel.refuelStations) {
                ctx.fillRect(s.x, s.y, s.w, s.h);
                // Glow effect?
                ctx.strokeStyle = '#AAFFAA';
                ctx.strokeRect(s.x, s.y, s.w, s.h);
            }
        }

        // Draw Gravity Fields
        for (const f of this.currentLevel.gravityFields) {
            ctx.globalAlpha = 0.3;
            switch (f.type) {
                case 'purple': ctx.fillStyle = 'purple'; break;
                case 'pink': ctx.fillStyle = 'pink'; break;
                case 'blue': ctx.fillStyle = 'blue'; break;
                case 'white': ctx.fillStyle = 'white'; break;
                default: ctx.fillStyle = 'gray';
            }
            ctx.fillRect(f.x, f.y, f.w, f.h);
            ctx.globalAlpha = 1.0;
        }

        // Draw Hazards
        if (this.currentLevel.hazards) {
            for (const h of this.currentLevel.hazards) {
                if (h.type === 'laser') {
                    ctx.fillStyle = 'red';
                    // Pulsing effect
                    ctx.globalAlpha = 0.5 + Math.sin(Date.now() / 100) * 0.2;
                    ctx.fillRect(h.x, h.y, h.w, h.h);
                    ctx.globalAlpha = 1.0;
                }
            }
        }

        // Draw Packages
        for (const pkg of this.currentLevel.packages) {
            pkg.draw(ctx);
        }

        // Draw Delivery Point
        const d = this.currentLevel.deliveryPoint;
        ctx.fillStyle = '#FFD700'; // Gold house
        ctx.fillRect(d.x, d.y, d.w, d.h);
        // Roof
        ctx.beginPath();
        ctx.moveTo(d.x - 10, d.y);
        ctx.lineTo(d.x + d.w / 2, d.y - 30);
        ctx.lineTo(d.x + d.w + 10, d.y);
        ctx.fillStyle = '#8B4513';
        ctx.fill();
    }
}

class Player {
    constructor(game) {
        this.game = game;
        this.reset();
    }

    reset() {
        this.pos = { x: 100, y: 100 };
        this.vel = { x: 0, y: 0 };
        this.size = { w: 30, h: 50 };
        this.speed = 200; // Move speed
        this.jumpForce = -300;
        this.jetpackForce = -15; // Per frame acceleration
        this.fuel = 100;
        this.maxFuel = 100;
        this.grounded = false;
        this.canRefuel = false; // New flag
        this.holdingPackage = null;
        this.facingRight = true;
    }

    update(dt) {
        // this.grounded = false; // Removed: Physics handles resetting this now

        // Movement
        if (this.game.keys['ArrowLeft'] || this.game.keys['KeyA']) {
            this.vel.x -= this.speed * dt * 5; // Acceleration
            this.facingRight = false;
        }
        if (this.game.keys['ArrowRight'] || this.game.keys['KeyD']) {
            this.vel.x += this.speed * dt * 5;
            this.facingRight = true;
        }

        // Jump
        if (this.game.keys['Space'] && this.grounded) {
            this.vel.y = this.jumpForce;
            this.grounded = false;
        }

        // Jetpack
        if (this.game.keys['ShiftLeft'] || this.game.keys['ShiftRight']) {
            if (this.fuel > 0) {
                this.vel.y += this.jetpackForce;
                this.fuel -= 70 * dt; // Consumption rate
                if (this.fuel < 0) this.fuel = 0;
            }
        } else {
            // Refuel when grounded AND on a station
            if (this.grounded && this.canRefuel && this.fuel < this.maxFuel) {
                this.fuel += 50 * dt;
            }
        }

        // Cap velocity
        const maxSpeed = 400;
        if (this.vel.x > maxSpeed) this.vel.x = maxSpeed;
        if (this.vel.x < -maxSpeed) this.vel.x = -maxSpeed;

        // Update held package position
        if (this.holdingPackage) {
            this.holdingPackage.pos.x = this.pos.x + (this.facingRight ? 20 : -10);
            this.holdingPackage.pos.y = this.pos.y + 10;
            this.holdingPackage.vel = { x: 0, y: 0 };
        }
    }

    tryInteract() {
        if (this.holdingPackage) {
            // Throw
            this.holdingPackage.isHeld = false;
            this.holdingPackage.vel.x = this.vel.x + (this.facingRight ? 400 : -400);
            this.holdingPackage.vel.y = this.vel.y - 200;
            this.holdingPackage = null;
        } else {
            // Pickup
            // Find nearest package
            if (this.game.levelManager.currentLevel && this.game.levelManager.currentLevel.packages) {
                const packages = this.game.levelManager.currentLevel.packages;
                for (const pkg of packages) {
                    const dist = Math.hypot(
                        (this.pos.x + this.size.w / 2) - (pkg.pos.x + pkg.size.w / 2),
                        (this.pos.y + this.size.h / 2) - (pkg.pos.y + pkg.size.h / 2)
                    );

                    if (dist < 50) { // Pickup range
                        this.holdingPackage = pkg;
                        pkg.isHeld = true;
                        break;
                    }
                }
            }
        }
    }

    draw(ctx) {
        ctx.fillStyle = '#FF6B6B'; // Player color
        ctx.fillRect(this.pos.x, this.pos.y, this.size.w, this.size.h);

        // Draw Jetpack flame if active
        if ((this.game.keys['ShiftLeft'] || this.game.keys['ShiftRight']) && this.fuel > 0) {
            ctx.fillStyle = 'orange';
            ctx.beginPath();
            ctx.moveTo(this.pos.x + 5, this.pos.y + this.size.h);
            ctx.lineTo(this.pos.x + 15, this.pos.y + this.size.h + 20);
            ctx.lineTo(this.pos.x + 25, this.pos.y + this.size.h);
            ctx.fill();
        }

        // Draw eyes to show direction
        ctx.fillStyle = 'white';
        const eyeX = this.facingRight ? this.pos.x + 20 : this.pos.x + 5;
        ctx.fillRect(eyeX, this.pos.y + 10, 5, 5);
    }
}

class Physics {
    constructor(game) {
        this.game = game;
        this.gravity = 500; // Default gravity pixels/s^2
    }

    update(dt) {
        // Apply physics to player
        this.applyPhysics(this.game.player, dt);

        // Apply physics to packages
        if (this.game.levelManager.currentLevel && this.game.levelManager.currentLevel.packages) {
            for (const pkg of this.game.levelManager.currentLevel.packages) {
                if (!pkg.isHeld) {
                    this.applyPhysics(pkg, dt);
                }
            }
        }
    }

    applyPhysics(entity, dt) {
        // Apply Gravity
        let gravityX = 0;
        let gravityY = this.gravity;

        // Check for gravity fields
        const field = this.getGravityFieldAt(entity.pos.x, entity.pos.y);
        if (field) {
            switch (field.type) {
                case 'purple': // Lift
                    gravityY = -300;
                    break;
                case 'pink': // Left
                    gravityX = -300;
                    gravityY = 100; // Slight down pull still? Or zero? Let's say weak gravity
                    break;
                case 'blue': // Right
                    gravityX = 300;
                    gravityY = 100;
                    break;
                case 'white': // Heavy Down
                    gravityY = 1000;
                    break;
                case 'normal':
                    gravityY = this.gravity;
                    break;
            }
        }

        entity.vel.x += gravityX * dt;
        entity.vel.y += gravityY * dt;

        // Apply Velocity
        entity.pos.x += entity.vel.x * dt;
        entity.pos.y += entity.vel.y * dt;

        // Friction / Air Resistance
        entity.vel.x *= 0.95;
        entity.vel.y *= 0.99; // Less vertical drag

        // Collision Detection with Platforms
        this.checkCollisions(entity);
    }

    getGravityFieldAt(x, y) {
        if (!this.game.levelManager.currentLevel) return null;
        for (const field of this.game.levelManager.currentLevel.gravityFields) {
            if (x >= field.x && x <= field.x + field.w &&
                y >= field.y && y <= field.y + field.h) {
                return field;
            }
        }
        return null;
    }

    checkCollisions(entity) {
        entity.grounded = false; // Reset grounded state before checking collisions
        if (entity === this.game.player) entity.canRefuel = false; // Reset refuel state

        if (!this.game.levelManager.currentLevel) return;

        for (const platform of this.game.levelManager.currentLevel.platforms) {
            // Simple AABB
            if (entity.pos.x < platform.x + platform.w &&
                entity.pos.x + entity.size.w > platform.x &&
                entity.pos.y < platform.y + platform.h &&
                entity.pos.y + entity.size.h > platform.y) {

                // Resolve collision
                // Determine direction of collision
                const dx = (entity.pos.x + entity.size.w / 2) - (platform.x + platform.w / 2);
                const dy = (entity.pos.y + entity.size.h / 2) - (platform.y + platform.h / 2);
                const width = (entity.size.w + platform.w) / 2;
                const height = (entity.size.h + platform.h) / 2;
                const crossWidth = width * dy;
                const crossHeight = height * dx;

                if (Math.abs(dx) <= width && Math.abs(dy) <= height) {
                    if (crossWidth > crossHeight) {
                        if (crossWidth > -crossHeight) {
                            // Bottom collision
                            entity.pos.y = platform.y + platform.h;
                            entity.vel.y = 0;
                        } else {
                            // Left collision
                            entity.pos.x = platform.x - entity.size.w;
                            entity.vel.x = 0;
                        }
                    } else {
                        if (crossWidth > -crossHeight) {
                            // Right collision
                            entity.pos.x = platform.x + platform.w;
                            entity.vel.x = 0;
                        } else {
                            // Top collision
                            entity.pos.y = platform.y - entity.size.h;
                            entity.vel.y = 0;
                            entity.grounded = true;
                        }
                    }
                }
            }
        }

        // Check Refuel Stations
        if (entity === this.game.player && this.game.levelManager.currentLevel.refuelStations) {
            for (const s of this.game.levelManager.currentLevel.refuelStations) {
                if (entity.pos.x < s.x + s.w &&
                    entity.pos.x + entity.size.w > s.x &&
                    entity.pos.y < s.y + s.h &&
                    entity.pos.y + entity.size.h > s.y) {
                    entity.canRefuel = true;
                }
            }
        }

        // World bounds (simple floor for testing if no platforms)
        if (entity.pos.y > 2000) { // Fallen off world
            this.game.gameOver("You fell into the void!");
        }

        // Check Hazards
        if (this.game.levelManager.currentLevel && this.game.levelManager.currentLevel.hazards) {
            for (const h of this.game.levelManager.currentLevel.hazards) {
                if (entity.pos.x < h.x + h.w &&
                    entity.pos.x + entity.size.w > h.x &&
                    entity.pos.y < h.y + h.h &&
                    entity.pos.y + entity.size.h > h.y) {

                    if (h.type === 'laser') {
                        if (entity === this.game.player) {
                            this.game.gameOver("Zap! You hit a laser.");
                        }
                    }
                }
            }
        }
    }
}

class Game {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');

        // Set canvas size
        this.width = 1280;
        this.height = 720;
        this.canvas.width = this.width;
        this.canvas.height = this.height;

        this.lastTime = 0;
        this.isPlaying = false;

        this.physics = new Physics(this);
        this.levelManager = new LevelManager(this);
        this.player = new Player(this);

        this.setupInputs();
        this.setupUI();

        // Start loop
        requestAnimationFrame(this.gameLoop.bind(this));
    }

    setupUI() {
        this.startBtn = document.getElementById('start-btn');
        this.menuOverlay = document.getElementById('menu-overlay');
        this.gameOverOverlay = document.getElementById('game-over-overlay');
        this.restartBtn = document.getElementById('restart-btn');
        this.fuelDisplay = document.getElementById('fuel-display');
        this.packageDisplay = document.getElementById('package-display');

        this.startBtn.addEventListener('click', () => this.startGame());
        this.restartBtn.addEventListener('click', () => this.retryLevel());
    }

    setupInputs() {
        this.keys = {};
        window.addEventListener('keydown', (e) => {
            this.keys[e.code] = true;
            if (e.code === 'KeyE') this.player.tryInteract();
        });
        window.addEventListener('keyup', (e) => {
            this.keys[e.code] = false;
        });
    }

    startGame() {
        this.menuOverlay.classList.add('hidden');
        this.gameOverOverlay.classList.add('hidden');
        this.isPlaying = true;
        this.levelManager.loadLevel(1);
        this.player.reset();
    }

    retryLevel() {
        this.gameOverOverlay.classList.add('hidden');
        this.isPlaying = true;
        // Reload current level
        this.levelManager.loadLevel(this.levelManager.currentLevelIndex);
        this.player.reset();
    }

    gameOver(message) {
        this.isPlaying = false;
        document.getElementById('game-over-message').innerText = message;
        this.gameOverOverlay.classList.remove('hidden');
    }

    levelComplete() {
        // Logic for next level
        const nextLevel = this.levelManager.currentLevelIndex + 1;
        if (this.levelManager.hasLevel(nextLevel)) {
            this.levelManager.loadLevel(nextLevel);
            this.player.reset(); // Or keep position? Usually reset for new level
        } else {
            this.gameOver("You delivered all packages! You Win!");
        }
    }

    showTutorial(message) {
        const hud = document.getElementById('hud');
        let tut = document.getElementById('tutorial-msg');
        if (!tut) {
            tut = document.createElement('div');
            tut.id = 'tutorial-msg';
            tut.className = 'hud-item';
            tut.style.backgroundColor = '#FFD700';
            tut.style.color = '#000';
            hud.appendChild(tut);
        }
        tut.innerText = message;

        // Auto hide after 5 seconds
        setTimeout(() => {
            if (tut) tut.remove();
        }, 5000);
    }

    update(deltaTime) {
        if (!this.isPlaying) return;

        this.player.update(deltaTime);
        this.physics.update(deltaTime);
        this.levelManager.update(deltaTime);

        // Update HUD
        this.fuelDisplay.innerText = Math.floor(this.player.fuel) + '%';
        this.packageDisplay.innerText = this.player.holdingPackage ? 'Holding' : 'None';
    }

    draw() {
        // Clear screen with level bg color
        this.ctx.fillStyle = this.levelManager.currentLevel ? this.levelManager.currentLevel.bgColor : '#87CEEB';
        this.ctx.fillRect(0, 0, this.width, this.height);

        this.ctx.save();

        // Camera follow (simple)
        // Center player
        const camX = -this.player.pos.x + this.width / 2;
        const camY = -this.player.pos.y + this.height / 2;

        // Clamp camera to world bounds (optional, but good)
        // For now just free cam

        this.ctx.translate(camX, camY);

        this.levelManager.draw(this.ctx);
        this.player.draw(this.ctx);

        this.ctx.restore();
    }

    gameLoop(timestamp) {
        const deltaTime = timestamp - this.lastTime;
        this.lastTime = timestamp;

        this.update(deltaTime / 1000); // Pass seconds
        this.draw();

        requestAnimationFrame(this.gameLoop.bind(this));
    }
}

window.onload = () => {
    new Game();
};
