import Phaser from "phaser";

export default class Menu extends Phaser.Scene {
    constructor() {
        super({ key: 'Menu' });
    }

    create() {
        const { width, height } = this.scale;

        this.add.image(0, 0, 'background').setOrigin(0, 0);

        this.add.image(0, 0, 'title').setOrigin(0, 0);

        const cover = this.add.image(0, 0, 'monster-cover').setOrigin(0, 0);
        cover.y = height - cover.height;

        const btnStart = this.add.sprite(0, 0, 'button-start').setOrigin(0, 0);
        btnStart.x = width - btnStart.width;
        btnStart.y = height - btnStart.height;
        
        btnStart.setInteractive();
        btnStart.on('pointerdown', () => this.startGame());
    }

    startGame() {
        this.scene.start('Game');
    }
}