class Platformer extends Phaser.Scene {
    constructor() {
        super("Platformer");
    }

    init(){
        this.ACCELERATION = 500;
        this.DRAG = 1500;
        this.physics.world.gravity.y = 3000;
        this.JUMP_VELOCITY = -900;

        this.player_respawn_x = 10;
        this.player_respawn_y = 400;

        this.checkpointcounter = 0;
    }
    preload(){
        this.load.scenePlugin('AnimatedTiles', './lib/AnimatedTiles.js', 'animatedTiles', 'animatedTiles');

    }

    create() {
        //create map
        this.map = this.add.tilemap("platformer_level", 18, 18, 45, 25);

        //create audio
        this.jumpsound = this.sound.add('jump', {volume: 0.5});
        this.coinsound = this.sound.add('coin', {volume: 0.5});

        //create tile bias to prevent jumping through map
        this.physics.world.TILE_BIAS = 36;


        //create tilesets
        this.tilesetA = this.map.addTilesetImage("main_tileset", "tilemap_tilesA");
        this.tilesetB = this.map.addTilesetImage("city_tileset", "tilemap_tilesB");
        this.tilesetC = this.map.addTilesetImage("farm_tileset", "tilemap_tilesC");

        //create visual layer
        this.visualLayer = this.map.createLayer("Visuals", [this.tilesetA, this.tilesetB, this.tilesetC], 0, 0);
        this.visualLayer.setScale(2.0);

        //create background
        this.backgroundsky = this.add.image(0, 0, "sky").setOrigin(0, 0).setScrollFactor(0).setDepth(-10);
        this.backgroundclouds = this.add.image(0, 0, "clouds").setOrigin(0, 0).setScrollFactor(0).setDepth(-5);
        this.backgroundtrees = this.add.image(0, 0, "trees").setOrigin(0, 0).setScrollFactor(0.5).setDepth(-4);
        this.backgroundhills = this.add.image(0, 0, "hills").setOrigin(0, 0).setScrollFactor(0.8).setDepth(-2);

        this.backgroundsky.setDisplaySize(
            this.cameras.main.width,
            this.cameras.main.height
        );
        this.backgroundclouds.setDisplaySize(
            this.cameras.main.width,
            this.cameras.main.height
        );
        this.backgroundtrees.setDisplaySize(
            this.cameras.main.width * 2,
            this.cameras.main.height
        );
        this.backgroundhills.setDisplaySize(
            this.cameras.main.width * 2,
            this.cameras.main.height
        );

        //create collideable groundlayer
        this.groundLayer = this.map.createLayer("Ground_Platforms", [this.tilesetA, this.tilesetB, this.tilesetC], 0, 0);
        this.groundLayer.setScale(2.0);
        this.groundLayer.setCollisionByExclusion(-1, true);

        //create coins
        this.coins = this.map.createFromObjects("Objects", {
            name: "coins",
            key: "tilemap_sheet",
            frame: 151
        });

        //adjust coin location to match for increased tile size
        this.coins.forEach(coin => {
            coin.x *= 2;
            coin.y *= 2;
            coin.setScale(2);
        });

        //create coin animation
        this.anims.create({
            key: 'coinAnim',
            frames: this.anims.generateFrameNumbers('tilemap_sheet', 
                {start: 151, end: 152}
            ),
            frameRate: 6,  
            repeat: -1      
        });

        //apply animiation to coins
        this.anims.play('coinAnim', this.coins);

        //allow character to interact with coins
        this.physics.world.enable(this.coins, Phaser.Physics.Arcade.STATIC_BODY);
        this.coinGroup = this.add.group(this.coins);

        //create checkpoint flags
        this.checkpointflags = this.map.createFromObjects("Objects", {
            name: "checkpoint",
            key: "tilemap_sheet",
            frame: 111
        });

        //create checkpoint flag poles
        this.checkpointflagpoles = this.map.createFromObjects("Objects", {
            name: "checkpointpole",
            key: "tilemap_sheet",
            frame: 131
        });

        //adjust checkpoint location to match for increased tile size
        this.checkpointflags.forEach(flag => {
            flag.x *= 2;
            flag.y *= 2;
            flag.setScale(2);
        });

        this.checkpointflagpoles.forEach(pole => {
            pole.x *= 2;
            pole.y *= 2;
            pole.setScale(2);
        });

        //create flag animation
        this.anims.create({
            key: 'flagAnim',
            frames: this.anims.generateFrameNumbers('tilemap_sheet', 
                {start: 111, end: 112}
            ),
            frameRate: 6,  
            repeat: -1      
        });

        //apply animiation to flags
        this.anims.play('flagAnim', this.checkpointflags);

        //allow player to interact with checkpoints
        this.physics.world.enable(this.checkpointflags, Phaser.Physics.Arcade.STATIC_BODY);
        this.flagGroup = this.add.group(this.checkpointflags);
        this.physics.world.enable(this.checkpointflagpoles, Phaser.Physics.Arcade.STATIC_BODY);
        this.poleGroup = this.add.group(this.checkpointflagpoles);

        //create main character sprite
        my.sprite.player = this.physics.add.sprite(this.player_respawn_x, this.player_respawn_y, "character", "alienPink_stand.png").setScale(.5);

        //create camera to follow player
        this.cameras.main.setBounds(0, 0, this.map.widthInPixels * 2, this.map.heightInPixels * 2, true, true, true, true);

        this.physics.world.setBounds(0, 0, this.map.widthInPixels * 2, this.map.heightInPixels * 2);

        my.sprite.player.setCollideWorldBounds(true);

        this.cameras.main.startFollow(my.sprite.player, true, 0.1, 0.1);

        this.cameras.main.setZoom(2);
        
        //coin collision handler
        this.physics.add.overlap(my.sprite.player, this.coinGroup, (obj1, obj2) => {
            this.coinsound.play();
            obj2.destroy();
            this.add.particles(obj2.x, obj2.y, "kenny-particles", {
                frame: 'star_01.png',
                tint: 0xFFFF00,
                speed: {min: 100, max: 300},
                lifespan: 200,
                scale: {start:0.05, end: 0},
                blendMode: "ADD",
                quantity: 5,
                duration: 200,
                emitting: true
            });
        });

        //flag collission handler
        this.physics.add.overlap(my.sprite.player, this.flagGroup, (obj1, obj2) => {

            //set player respawn point to flag cordinates
            this.player_respawn_x = obj2.x;
            this.player_respawn_y = obj2.y;

            //flash screen
            this.cameras.main.flash(100, 180, 220, 255);
            obj2.destroy();
            this.add.particles(obj2.x, obj2.y, "kenny-particles", {
                frame: 'star_07.png',
                tint: 0xEE4B2B,
                speed: {min: 100, max: 300},
                scale: {start: 0.05, end: 0},
                blendMode: "ADD",
                quantity: 5,
                duration: 300,
                emitting: true
            });
            this.checkpointcounter++;
        });    

        //make it so the player collides with the ground
        this.physics.add.collider(my.sprite.player, this.groundLayer);

        //add keyboard inputs
        cursors = this.input.keyboard.createCursorKeys();

        //start tile animations
        this.animatedTiles.init(this.map);

        //create holder for player vfx
        my.vfx = {};
        //add particles for walking and jumping
        my.vfx.walking = this.add.particles(0, 0, "kenny-particles", {
            frame: ['smoke_03.png', 'smoke_09.png'],
            scale: { start: 0.05, end: 0.1 },
            lifespan: 350,
            alpha: { start: 10, end: 0.1 },
            speed: { min: 10, max: 30 },
            quantity: 1,
            frequency: 50
        });
        my.vfx.walking.stop();

        my.vfx.jumping = this.add.particles(0, 0, "kenny-particles", {
            frame: ['spark_01.png', 'spark_02.png', 'spark_03.png','trace_01.png','trace_02.png','light_01.png'],
            lifespan: 250,
            speed: { min: 80, max: 200 },
            angle: { min: 200, max: 340 },
            scale: { start: 0.08, end: 0 },
            alpha: { start: 1, end: 0 },
            rotate: { min: 0, max: 360 },
            quantity: 15,
            gravityY: 300,
            blendMode: 'ADD'
        });
        my.vfx.jumping.stop();

    }


    update(time, delta) {
        //player movement left and right
        if(cursors.left.isDown) {
            my.sprite.player.body.setAccelerationX(-this.ACCELERATION);
            my.sprite.player.setFlip(true, false);
            
            if (my.sprite.player.anims.currentAnim?.key !== 'walk') {
                my.sprite.player.anims.play('walk');
            }

            //add particles to follow player
            my.vfx.walking.startFollow(my.sprite.player, my.sprite.player.displayWidth/2-10, my.sprite.player.displayHeight/2-5, false);
            my.vfx.walking.setParticleSpeed(this.PARTICLE_VELOCITY, 0);

            // Only play smoke effect if touching the ground
            if (my.sprite.player.body.blocked.down) {
                my.vfx.walking.start();
            }

        } else if(cursors.right.isDown) {
            my.sprite.player.body.setAccelerationX(this.ACCELERATION);
            my.sprite.player.resetFlip();

            if (my.sprite.player.anims.currentAnim?.key !== 'walk') {
                my.sprite.player.anims.play('walk');
            }

            //add particles to follow player
            my.vfx.walking.startFollow(my.sprite.player, my.sprite.player.displayWidth/2-20, my.sprite.player.displayHeight/2-5, false);
            my.vfx.walking.setParticleSpeed(this.PARTICLE_VELOCITY, 0);

            // Only play smoke effect if touching the ground
            if (my.sprite.player.body.blocked.down) {
                my.vfx.walking.start();
            }

        } else {
            my.sprite.player.body.setAccelerationX(0);
            my.sprite.player.body.setDragX(this.DRAG);
            my.sprite.player.anims.play('idle');
            my.vfx.walking.stop();
        }

   
        //jumping
        if(!my.sprite.player.body.blocked.down) {
            my.sprite.player.anims.play('jump');
            
        }
        if(my.sprite.player.body.blocked.down && Phaser.Input.Keyboard.JustDown(cursors.up)) {
            my.sprite.player.body.setVelocityY(this.JUMP_VELOCITY);
            this.jumpsound.play();
            my.vfx.jumping.startFollow(my.sprite.player, my.sprite.player.displayWidth/2-20, my.sprite.player.displayHeight/2-5, false);
            my.vfx.jumping.setParticleSpeed(this.PARTICLE_VELOCITY, 0);
            my.vfx.jumping.explode(30);
        }
        //player falling dection
        if(my.sprite.player.body.y >= 670){
            my.sprite.player.x = this.player_respawn_x;
            my.sprite.player.y = this.player_respawn_y;

            my.sprite.player.body.stop();
        }

        //check if player finished the game
        if(this.checkpointcounter > 2){
            this.scene.start("LevelComplete");
        }
    }
}