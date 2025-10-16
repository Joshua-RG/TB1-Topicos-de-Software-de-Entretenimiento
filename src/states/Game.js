import Phaser from "phaser";

export default class Game extends Phaser.Scene {
    constructor() {
        super({ key: 'Game' });
        this.score = 0;
        this.timeCreated = 0;
    }

    create() {
        this.physics.world.gravity.y = 200;

        const { width, height } = this.scale;

        this.add.image(0, 0, 'background').setOrigin(0, 0);

        this.floor = this.physics.add.staticImage(0, 0, 'floor').setOrigin(0, 0);
        this.floor.y = height - this.floor.height;
        this.floor.refreshBody();

        this.monster = this.add.sprite(width / 2, this.floor.y - 50, 'monster-idle').setOrigin(0.5, 1);
        
        this.candyGroup = this.physics.add.group();

        const fontStyle = { font: '40px Arial', fill: '#FFCC00', stroke: '#333', strokeThickness: 5 };
        this.textScore = this.add.text(10, 10, 'Score: 0', fontStyle);
        
        // --- LA LÍNEA MÁS IMPORTANTE ---
        // Ahora verificamos explícitamente cuál es el dulce antes de destruirlo.
        this.physics.add.collider(this.candyGroup, this.floor, (object1, object2) => {
            if (object1.texture.key === 'candy') {
                object1.destroy();
            } else if (object2.texture.key === 'candy') {
                object2.destroy();
            }
        });
    }

    update(time, delta) {
        this.timeCreated += delta;
        if (this.timeCreated > 1000) {
            this.timeCreated = 0;
            
            const candy = this.candyGroup.create(
                Phaser.Math.Between(82 / 2, this.scale.width - (82 / 2)),
                0,
                'candy'
            );

            candy.setFrame(Phaser.Math.Between(0, 4));
            candy.setBounce(0.2);
            candy.setCollideWorldBounds(true);
            
            candy.setInteractive();
            candy.on('pointerdown', () => this.collectCandy(candy));
        }
    }

    collectCandy(candy) {
        this.score++;
        this.textScore.setText('Score: ' + this.score);
        candy.destroy();
    }
}