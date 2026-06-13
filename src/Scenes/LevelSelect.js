class LevelSelect extends Phaser.Scene {
    constructor() {
        super("LevelSelect");
    }

    init() {

    }
    create() {


    this.scene.stop("Hud");


        const center = this.cameras.main.width / 2;

        this.add.text(center, 50, "The Adventures of Meep Meep",
            {
                fontSize: "48px",
                color: "#ffffff"
            }).setOrigin(0.5);
    
        const levels = [
            {title: "Level 1", image: "level1_image", levelKey: "level_1"},
            {title: "Level 2", image: "level2_image", levelKey: "level_2"},
            {title: "Level 3", image: "level3_image", levelKey: "level_3"},
            {title: "Level 4", image: "level4_image", levelKey: "level_4"},
        ];

        const centerX = this.cameras.main.width / 2;
        const positions = [
            { x: center - 175, y: 220 }, // top left
            { x: center + 175, y: 220 }, // top right
            { x: center - 175, y: 470 }, // bottom left
            { x: center + 175, y: 470 }  // bottom right
        ];

        levels.forEach((level, index) => {
            const x = positions[index].x;
            const y = positions[index].y;

            const image = this.add.image(x, y, level.image);

            image.setDisplaySize(200, 120);
            image.setInteractive({useHandCursor: true});

            //expand image when hovered over
            image.on("pointerover", () => {
                image.setScale(0.2);
            });

            //undo expansion when un-hovered over
            image.on("pointerout", () => {
                console.log("pointer out");
                image.setScale(0.1);
            });

            image.on("pointerdown", () => {
                this.scene.start("Platformer", {
                    levelKey: level.levelKey
                });
            });

            this.add.text(x, y + 80, level.title, {
                fontSize: "24px",
                color: "#ffffff"
            }).setOrigin(0.5);

            const savedBest = localStorage.getItem('bestTime_' + level.levelKey);
            const bestLabel = savedBest ? this.formatTime(parseFloat(savedBest)) : "--:--";
            this.add.text(x, y + 110, "Best: " + bestLabel, {
                fontSize: "16px",
                color: "#ffff00"
            }).setOrigin(0.5);
        });
    }

    formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        const ms = Math.floor((seconds % 1) * 1000);
        if (mins > 0) {
            return `${mins}:${String(secs).padStart(2, '0')}.${String(ms).padStart(3, '0')}`;
        }
        return `${secs}.${String(ms).padStart(3, '0')}`;
    }

    update() {
    
    }
}