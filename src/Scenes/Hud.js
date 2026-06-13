class Hud extends Phaser.Scene {
    constructor() {
        super("Hud");
    }

    create() {
        this.timerText = this.add.text(16, 16, "Time: 0.000", {
            fontSize: '32px',
            fill: '#ffffff',
            stroke: '#000000',
            strokeThickness: 4
        });

        // Listen for timer updates from the Platformer scene
        this.scene.get("Platformer").events.on("updateTimer", (timeString) => {
            this.timerText.setText(timeString);
        });
    }
}