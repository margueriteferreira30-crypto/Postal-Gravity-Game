export class Physics {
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
