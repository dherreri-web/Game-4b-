class Load extends Phaser.Scene {
    constructor() {
        super("loadScene");
    }

    preload() {
        this.load.setPath("./assets/");

        // Load tilemap information
        this.load.image("tilemap_tilesA", "tilemap_packed.png");    
        this.load.image("tilemap_tilesB", "tilemap_packed2.png");   
        this.load.image("tilemap_tilesC", "tilemap_packed3.png");  

        //load audio
        this.load.audio('jump',"jump.ogg");
        this.load.audio('coin', "coin.ogg");
        
        //Load background images
        this.load.image("sky", "background1.png");
        this.load.image("clouds", "background2.png");
        this.load.image("trees", "background3.png");
        this.load.image("hills", "background4.png");
                         
        //this.load.tilemapTiledJSON("platformer_level", "Main_Map.tmj");
        this.load.tilemapTiledJSON("level_1", "level1.tmj");
        this.load.tilemapTiledJSON("level_2", "level2.tmj");
        this.load.tilemapTiledJSON("level_3", "level3.tmj");
        this.load.tilemapTiledJSON("level_4", "level4.tmj");

        //load level images
        this.load.image("level1_image", "level-1.png");
        this.load.image("level2_image", "level-2.png");
        this.load.image("level3_image", "level-3.png");
        this.load.image("level4_image", "level-4.png");

        // Load the tilemap as a spritesheet
        this.load.spritesheet("tilemap_sheet", "tilemap_packed.png", {
            frameWidth: 18,
            frameHeight: 18
        });

        //load particle multiatlas
        this.load.multiatlas("kenny-particles", "kenny-particles.json");

        //load character atlas
        this.load.atlasXML("character", "alienPink.png", "alienPink.xml");
    }

    create() {
        this.anims.create({
            key: 'idle',
            frames: [
                { key: 'character', frame: "alienPink_stand.png"}
            ],
            repeat: -1
        });

        this.anims.create({
            key: 'walk',
            frames: [
                {key: 'character', frame:'alienPink_walk1.png', duration: 120},
                {key: 'character', frame:'alienPink_walk2.png', duration: 120}
            ],
            frameRate: 8,
            repeat: -1
        });

        this.anims.create({
            key: 'jump',
            frames: [
                {key: 'character', frame:'alienPink_jump.png'}
            ],
            repeat: -1
        });


        //create sounds
        this.scene.start("LevelSelect");
    }

    // Never get here since a new scene is started in create()
    update() {
    }
}