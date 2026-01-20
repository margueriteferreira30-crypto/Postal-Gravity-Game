export class Player {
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
        this.holdingPackage = null;
        this.facingRight = true;
    }

    update(dt) {
        this.grounded = false; // Physics will set true if colliding with top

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
        if ((this.game.keys['ArrowUp'] || this.game.keys['KeyW'] || this.game.keys['Space']) && this.grounded) {
            this.vel.y = this.jumpForce;
            this.grounded = false;
        }

        // Jetpack
        if (this.game.keys['ShiftLeft'] || this.game.keys['ShiftRight']) {
            if (this.fuel > 0) {
                this.vel.y += this.jetpackForce;
                this.fuel -= 30 * dt; // Consumption rate
                if (this.fuel < 0) this.fuel = 0;
            }
        } else {
            // Refuel when grounded
            if (this.grounded && this.fuel < this.maxFuel) {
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
