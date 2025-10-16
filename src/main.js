import Preload from './states/Preload.js';
import Menu from './states/Menu.js';
import Game from './states/Game.js';

const config = {
    type: Phaser.AUTO,
    width: 640,
    height: 960,
    scene: [Preload, Menu, Game],
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    physics: {
        default: 'arcade'
    }
};

const game = new Phaser.Game(config);