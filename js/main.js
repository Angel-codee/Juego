var juego = new Phaser.Game(1280, 720, Phaser.CANVAS, 'canvas');
var fondo, music;
var t1, t2, t3, t4, t5, t6, t7, t8, t9;
var personaje1, personaje2, personaje3, personaje4;

var PrimerEdo = {
    preload: function () {
        juego.load.image('fondo', 'img/fondo.jpeg');
        juego.load.spritesheet('boton', 'img/botones.png', 193, 71);
        juego.load.audio('rola', 'audio/audio.mp3');
        juego.load.spritesheet('monito', 'img/personajess.png', 133, 150);
    },

    create: function () {
        // Fondo y Música
        fondo = juego.add.tileSprite(0, 0, 1280, 720, 'fondo');
        music = juego.add.audio('rola');
        music.addMarker('Intro', 0, 3.7, 1, true);
        music.play('Intro');

        // --- POSICIONES PEGADAS A LOS BORDES (PERSONAJES) ---
        // 1. Monito que va a la IZQUIERDA (Arriba)
        personaje1 = juego.add.sprite(1280, 10, 'monito'); 
        personaje1.animations.add('izq', [3, 4, 5], 10, true);
        personaje1.animations.play('izq');

        // 2. Monito que SUBE (Derecha)
        personaje2 = juego.add.sprite(1140, 720, 'monito'); 
        personaje2.animations.add('sube', [3, 4, 5], 10, true);
        personaje2.animations.play('sube');

        // 3. Monito que va a la DERECHA (Abajo)
        personaje3 = juego.add.sprite(-133, 560, 'monito'); 
        personaje3.animations.add('der', [0, 1, 2], 10, true);
        personaje3.animations.play('der');

        // 4. Monito que BAJA (Izquierda)
        personaje4 = juego.add.sprite(10, -150, 'monito'); 
        personaje4.animations.add('baja', [0, 1, 2], 10, true);
        personaje4.animations.play('baja');

        // --- ESTILOS DE TEXTO ---
        var estilo1 = { font: "bold 40px Arial", fill: "#fada23", boundsAlignH: "center", boundsAlignV: "middle" };
        var estilo2 = { font: "bold 40px Arial", fill: "#3300ff", boundsAlignH: "center", boundsAlignV: "middle" };
        var estilo3 = { font: "bold 40px Arial", fill: "#4adf0fd5", boundsAlignH: "center", boundsAlignV: "middle" };
        var estilo4 = { font: "bold 40px Arial", fill: "#ff00a6", boundsAlignH: "center", boundsAlignV: "middle" };
        var estilo5 = { font: "bold 40px Arial", fill: "#ff0000", boundsAlignH: "center", boundsAlignV: "middle" };
        var estilo6 = { font: "bold 40px Arial", fill: "#a60bd5", boundsAlignH: "center", boundsAlignV: "middle" };
        var estilo7 = { font: "bold 40px Arial", fill: "#000000", boundsAlignH: "center", boundsAlignV: "middle" };
        var estilo8 = { font: "bold 40px Arial", fill: "#ffa310", boundsAlignH: "center", boundsAlignV: "middle" };
        var estilo9 = { font: "bold 40px Arial", fill: "#00c3ff", boundsAlignH: "center", boundsAlignV: "middle" };

        // --- CREACIÓN DE TEXTOS EN CUADRÍCULA ---
        var w = 426; 
        var h = 240;
        t1 = juego.add.text(0, 0, "Texto 1", estilo1).setTextBounds(0, 0, w, h);
        t4 = juego.add.text(0, 0, "Texto 4", estilo4).setTextBounds(0, h, w, h);
        t7 = juego.add.text(0, 0, "Texto 7", estilo7).setTextBounds(0, h * 2, w, h);
        t2 = juego.add.text(0, 0, "Texto 2", estilo2).setTextBounds(w, 0, w, h);
        t5 = juego.add.text(0, 0, "Miguel Joany", estilo5).setTextBounds(w, h, w, h);
        t8 = juego.add.text(0, 0, "Texto 8", estilo8).setTextBounds(w, h * 2, w, h);
        t3 = juego.add.text(0, 0, "Texto 3", estilo3).setTextBounds(w * 2, 0, w, h);
        t6 = juego.add.text(0, 0, "Texto 6", estilo6).setTextBounds(w * 2, h, w, h);
        t9 = juego.add.text(0, 0, "Texto 9", estilo9).setTextBounds(w * 2, h * 2, w, h);

        // Botón central
        juego.add.button(550, 330, 'boton', Myfunction, this, 0, 1, 2);
    },

    update: function () {
        // Movimientos
        personaje1.x -= 5; 
        personaje2.y -= 5; 
        personaje3.x += 5; 
        personaje4.y += 5; 

        // Reseteo de posiciones (usando el nuevo ancho 133 y alto 150)
        if (personaje1.x < -133) personaje1.x = 1280;
        if (personaje2.y < -150) personaje2.y = 720;
        if (personaje3.x > 1280) personaje3.x = -133;
        if (personaje4.y > 720)  personaje4.y = -150;
    }
};

function Myfunction() {
    juego.state.add('edodos', SegEdo);
    juego.state.start('edodos');
}

var SegEdo = {
    preload: function () { juego.load.image('fondo2', 'img/fondo.png'); },
    create: function () { juego.add.tileSprite(0, 0, 1280, 720, 'fondo2'); },
    update: function () {}
};

juego.state.add('edouno', PrimerEdo);
juego.state.start('edouno');