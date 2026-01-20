import { Package } from './package.js';

export class LevelManager {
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
                    { x: 600, y: 300, w: 100, h: 300, type: 'purple' } // Lift
                ],
                packagesData: [
                    { x: 200, y: 550, type: 'normal' }
                ],
                deliveryPoint: { x: 900, y: 350, w: 50, h: 50 },
                tutorial: "Welcome! Use Arrow Keys to move. Press UP to jump. Deliver the package to the house!"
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
                    { x: 350, y: 200, w: 400, h: 200, type: 'pink' } // Left push
                ],
                packagesData: [
                    { x: 100, y: 550, type: 'light' }
                ],
                deliveryPoint: { x: 1000, y: 250, w: 50, h: 50 },
                tutorial: "Pink fields push you LEFT. Watch out!"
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
                    { x: 250, y: 100, w: 100, h: 500, type: 'blue' }, // Right push
                    { x: 550, y: 100, w: 100, h: 500, type: 'purple' } // Lift
                ],
                packagesData: [
                    { x: 100, y: 600, type: 'heavy' }
                ],
                deliveryPoint: { x: 1000, y: 150, w: 50, h: 50 },
                tutorial: "Blue fields push RIGHT. Heavy packages are harder to carry!"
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
                    { x: 200, y: 0, w: 100, h: 720, type: 'white' }, // Heavy Down
                    { x: 500, y: 0, w: 100, h: 720, type: 'white' },
                    { x: 800, y: 0, w: 100, h: 720, type: 'white' }
                ],
                packagesData: [
                    { x: 100, y: 600, type: 'sticky' }
                ],
                deliveryPoint: { x: 1000, y: 600, w: 50, h: 50 },
                tutorial: "White fields have STRONG gravity. Use your Jetpack (Shift)!"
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
                    { x: 150, y: 0, w: 650, h: 720, type: 'normal' } // Just normal, but tricky jumps
                ],
                packagesData: [
                    { x: 50, y: 600, type: 'bouncy' },
                    { x: 100, y: 600, type: 'heavy' } // Two packages!
                ],
                deliveryPoint: { x: 1000, y: 50, w: 50, h: 50 },
                tutorial: "Two packages! You need to deliver BOTH.",
                hazards: []
            },
            6: {
                name: "Crystal Cave",
                bgColor: "#4B0082",
                start: { x: 50, y: 600 },
                platforms: [
                    { x: 0, y: 650, w: 200, h: 50 },
                    { x: 300, y: 400, w: 100, h: 20 },
                    { x: 600, y: 200, w: 100, h: 20 },
                    { x: 900, y: 600, w: 300, h: 50 },
                ],
                gravityFields: [
                    { x: 200, y: 0, w: 800, h: 720, type: 'purple' }, // Whole area is lift? No that's too easy.
                    // Mixed fields
                    { x: 250, y: 100, w: 100, h: 400, type: 'pink' },
                    { x: 550, y: 100, w: 100, h: 400, type: 'blue' },
                    { x: 850, y: 100, w: 100, h: 400, type: 'white' }
                ],
                packagesData: [
                    { x: 100, y: 600, type: 'normal' }
                ],
                deliveryPoint: { x: 1000, y: 550, w: 50, h: 50 },
                tutorial: "Chaos! Navigate the mixed fields.",
                hazards: [
                    { x: 400, y: 0, w: 10, h: 720, type: 'laser' }, // Vertical laser
                    { x: 700, y: 0, w: 10, h: 720, type: 'laser' }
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
        // Need to check if ALL packages are at delivery point
        let allDelivered = true;
        const d = this.currentLevel.deliveryPoint;

        for (const pkg of this.currentLevel.packages) {
            // Check if package overlaps delivery point
            if (pkg.pos.x < d.x + d.w &&
                pkg.pos.x + pkg.size.w > d.x &&
                pkg.pos.y < d.y + d.h &&
                pkg.pos.y + pkg.size.h > d.y) {
                // Delivered
            } else {
                allDelivered = false;
            }
        }

        if (allDelivered) {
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
