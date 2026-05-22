class LevelComplete extends Phaser.Scene {
    constructor() {
        super("LevelComplete");
    }

    init() {

    }
    create() {
        this.add.rectangle(0, 0, this.scale.width, this.scale.height, 0x000000, 0.7).setOrigin(0);

        // title text
        this.add.text(this.scale.width / 2, this.scale.height / 2 - 60, "LEVEL COMPLETE",
            {
                fontFamily: 'Arial',
                fontSize: '48px',
                color: '#ffffff',
                stroke: '#000000',
                strokeThickness: 6
            }).setOrigin(0.5);

        // restart option
        this.add.text(this.scale.width / 2, this.scale.height / 2 + 50, "Press R to restart",
            {
                fontFamily: 'Arial',
                fontSize: '20px',
                color: '#cccccc'
            }).setOrigin(0.5);

        this.cameras.main.fadeIn(500, 0, 0, 0);

        this.restartKey = this.input.keyboard.addKey(
            Phaser.Input.Keyboard.KeyCodes.R
        );
    }

    update() {
        if (Phaser.Input.Keyboard.JustDown(this.restartKey)) {
            this.scene.restart("Platformer");
            this.scene.start("Platformer");
        }
    }
}