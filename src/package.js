export class Package {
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
