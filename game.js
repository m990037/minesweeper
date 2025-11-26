// Canvas setup
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Set canvas size
canvas.width = 800;
canvas.height = 600;

// Game state
let gameRunning = false;
let score = 0;
let lives = 3;
let level = 1;
let animationId;

// Player (Female Character)
const player = {
    x: canvas.width / 2 - 25,
    y: canvas.height - 80,
    width: 50,
    height: 50,
    speed: 5,
    moveLeft: false,
    moveRight: false
};

// Bullets
let bullets = [];
const bulletSpeed = 7;
const bulletWidth = 4;
const bulletHeight = 15;

// Enemies
let enemies = [];
const enemyRows = 4;
const enemyCols = 8;
const enemyWidth = 40;
const enemyHeight = 35;
const enemyPadding = 15;
const enemyOffsetTop = 50;
const enemyOffsetLeft = 60;
let enemySpeed = 1;
let enemyDirection = 1;
let enemyDropDistance = 30;

// Enemy bullets
let enemyBullets = [];
const enemyBulletSpeed = 3;
const enemyShootChance = 0.001;

// Draw pixel-art female player character
function drawPlayer() {
    const px = player.x;
    const py = player.y;
    const pixelSize = 2;

    // Helper function to draw a pixel
    function drawPixel(x, y, color) {
        ctx.fillStyle = color;
        ctx.fillRect(px + x * pixelSize, py + y * pixelSize, pixelSize, pixelSize);
    }

    // Colors
    const skin = '#FDBCB4';
    const darkSkin = '#F4A79D';
    const hair = '#5C4033';
    const darkHair = '#3E2723';
    const black = '#000000';
    const white = '#FFFFFF';
    const dress = '#FF69B4';
    const darkDress = '#FF1493';

    // Female character pixel art (25x25 grid)
    // Hair bun (top)
    drawPixel(10, 0, darkHair); drawPixel(11, 0, darkHair); drawPixel(12, 0, darkHair); drawPixel(13, 0, darkHair); drawPixel(14, 0, darkHair);
    drawPixel(9, 1, darkHair); drawPixel(10, 1, hair); drawPixel(11, 1, hair); drawPixel(12, 1, hair); drawPixel(13, 1, hair); drawPixel(14, 1, hair); drawPixel(15, 1, darkHair);
    drawPixel(9, 2, darkHair); drawPixel(10, 2, hair); drawPixel(11, 2, hair); drawPixel(12, 2, hair); drawPixel(13, 2, hair); drawPixel(14, 2, hair); drawPixel(15, 2, darkHair);
    drawPixel(10, 3, darkHair); drawPixel(11, 3, darkHair); drawPixel(12, 3, darkHair); drawPixel(13, 3, darkHair); drawPixel(14, 3, darkHair);

    // Hair sides
    drawPixel(7, 4, darkHair); drawPixel(8, 4, darkHair); drawPixel(9, 4, darkHair);
    drawPixel(15, 4, darkHair); drawPixel(16, 4, darkHair); drawPixel(17, 4, darkHair);
    drawPixel(6, 5, darkHair); drawPixel(7, 5, hair); drawPixel(8, 5, hair);
    drawPixel(16, 5, hair); drawPixel(17, 5, hair); drawPixel(18, 5, darkHair);
    drawPixel(6, 6, darkHair); drawPixel(7, 6, hair);
    drawPixel(17, 6, hair); drawPixel(18, 6, darkHair);

    // Face outline and skin
    for (let x = 9; x <= 15; x++) {
        drawPixel(x, 4, skin);
    }
    for (let x = 9; x <= 16; x++) {
        drawPixel(x, 5, skin);
    }
    for (let x = 8; x <= 16; x++) {
        drawPixel(x, 6, skin);
    }
    for (let y = 7; y <= 10; y++) {
        for (let x = 7; x <= 17; x++) {
            drawPixel(x, y, skin);
        }
    }

    // Eyes
    drawPixel(9, 7, black); drawPixel(10, 7, black);
    drawPixel(14, 7, black); drawPixel(15, 7, black);
    drawPixel(9, 8, black); drawPixel(10, 8, white);
    drawPixel(14, 8, white); drawPixel(15, 8, black);

    // Nose
    drawPixel(12, 9, darkSkin);

    // Mouth (smile)
    drawPixel(10, 10, black); drawPixel(11, 10, black); drawPixel(12, 10, black); drawPixel(13, 10, black); drawPixel(14, 10, black);

    // Neck
    drawPixel(10, 11, skin); drawPixel(11, 11, skin); drawPixel(12, 11, skin); drawPixel(13, 11, skin); drawPixel(14, 11, skin);

    // Dress/Body
    for (let x = 8; x <= 16; x++) {
        drawPixel(x, 12, darkDress);
    }
    for (let y = 13; y <= 18; y++) {
        for (let x = 7; x <= 17; x++) {
            drawPixel(x, y, dress);
        }
    }
    // Dress outline
    drawPixel(6, 13, darkDress); drawPixel(18, 13, darkDress);
    drawPixel(6, 14, darkDress); drawPixel(18, 14, darkDress);
    drawPixel(5, 15, darkDress); drawPixel(19, 15, darkDress);
    drawPixel(5, 16, darkDress); drawPixel(19, 16, darkDress);
    drawPixel(6, 17, darkDress); drawPixel(18, 17, darkDress);
    drawPixel(7, 18, darkDress); drawPixel(17, 18, darkDress);

    // Arms
    drawPixel(5, 13, skin); drawPixel(5, 14, skin);
    drawPixel(19, 13, skin); drawPixel(19, 14, skin);
    drawPixel(4, 14, skin); drawPixel(4, 15, skin);
    drawPixel(20, 14, skin); drawPixel(20, 15, skin);

    // Dress bottom
    for (let x = 8; x <= 16; x++) {
        drawPixel(x, 19, darkDress);
    }

    // Legs/Feet
    drawPixel(9, 20, skin); drawPixel(10, 20, skin);
    drawPixel(14, 20, skin); drawPixel(15, 20, skin);
    drawPixel(9, 21, black); drawPixel(10, 21, black);
    drawPixel(14, 21, black); drawPixel(15, 21, black);
}

// Draw enemy (5 different female characters)
function drawEnemy(enemy) {
    const ex = enemy.x;
    const ey = enemy.y;
    const pixelSize = 2;

    // Helper function to draw a pixel
    function drawPixel(x, y, color) {
        ctx.fillStyle = color;
        ctx.fillRect(ex + x * pixelSize, ey + y * pixelSize, pixelSize, pixelSize);
    }

    // 5 different female character types
    const type = enemy.type || 0;

    // Common colors
    const black = '#000000';
    const white = '#FFFFFF';
    const skin = '#FDBCB4';

    // Type-specific colors (hair and dress)
    const characterColors = [
        { hair: '#8B4513', hairDark: '#654321', dress: '#FF1493', dressDark: '#C71585' },  // Brown hair, pink dress
        { hair: '#FFD700', hairDark: '#DAA520', dress: '#9370DB', dressDark: '#7B68EE' },  // Blonde hair, purple dress
        { hair: '#FF6347', hairDark: '#DC143C', dress: '#00CED1', dressDark: '#008B8B' },  // Red hair, cyan dress
        { hair: '#000000', hairDark: '#000000', dress: '#32CD32', dressDark: '#228B22' },  // Black hair, green dress
        { hair: '#DDA0DD', hairDark: '#BA55D3', dress: '#FFA500', dressDark: '#FF8C00' }   // Purple hair, orange dress
    ];

    const colors = characterColors[type % 5];

    // Female character pixel art (20x17 grid)
    // Hair (top)
    for (let x = 7; x <= 12; x++) {
        drawPixel(x, 0, colors.hairDark);
    }
    for (let x = 6; x <= 13; x++) {
        drawPixel(x, 1, colors.hair);
    }
    drawPixel(5, 2, colors.hairDark); drawPixel(6, 2, colors.hair); drawPixel(7, 2, colors.hair);
    drawPixel(12, 2, colors.hair); drawPixel(13, 2, colors.hair); drawPixel(14, 2, colors.hairDark);

    // Face
    for (let x = 8; x <= 11; x++) {
        drawPixel(x, 2, skin);
    }
    drawPixel(5, 3, colors.hairDark); drawPixel(6, 3, colors.hair);
    drawPixel(13, 3, colors.hair); drawPixel(14, 3, colors.hairDark);
    for (let x = 7; x <= 12; x++) {
        drawPixel(x, 3, skin);
    }

    for (let y = 4; y <= 7; y++) {
        drawPixel(5, y, colors.hairDark);
        drawPixel(14, y, colors.hairDark);
        for (let x = 6; x <= 13; x++) {
            drawPixel(x, y, skin);
        }
    }

    // Eyes
    drawPixel(7, 5, black); drawPixel(8, 5, black);
    drawPixel(11, 5, black); drawPixel(12, 5, black);
    drawPixel(7, 6, black); drawPixel(8, 6, white);
    drawPixel(11, 6, white); drawPixel(12, 6, black);

    // Mouth
    drawPixel(8, 7, black); drawPixel(9, 7, black); drawPixel(10, 7, black); drawPixel(11, 7, black);

    // Neck
    for (let x = 8; x <= 11; x++) {
        drawPixel(x, 8, skin);
    }

    // Dress
    for (let x = 7; x <= 12; x++) {
        drawPixel(x, 9, colors.dressDark);
    }
    for (let y = 10; y <= 14; y++) {
        for (let x = 6; x <= 13; x++) {
            drawPixel(x, y, colors.dress);
        }
    }
    // Dress outline
    drawPixel(5, 10, colors.dressDark); drawPixel(14, 10, colors.dressDark);
    drawPixel(5, 11, colors.dressDark); drawPixel(14, 11, colors.dressDark);
    drawPixel(4, 12, colors.dressDark); drawPixel(15, 12, colors.dressDark);
    drawPixel(4, 13, colors.dressDark); drawPixel(15, 13, colors.dressDark);
    drawPixel(5, 14, colors.dressDark); drawPixel(14, 14, colors.dressDark);

    // Arms
    drawPixel(4, 10, skin); drawPixel(4, 11, skin);
    drawPixel(15, 10, skin); drawPixel(15, 11, skin);
    drawPixel(3, 11, skin); drawPixel(3, 12, skin);
    drawPixel(16, 11, skin); drawPixel(16, 12, skin);

    // Dress bottom
    for (let x = 6; x <= 13; x++) {
        drawPixel(x, 15, colors.dressDark);
    }

    // Legs
    drawPixel(7, 16, skin); drawPixel(8, 16, skin);
    drawPixel(11, 16, skin); drawPixel(12, 16, skin);
}

// Initialize enemies (5 different female characters)
function createEnemies() {
    enemies = [];

    for (let row = 0; row < enemyRows; row++) {
        for (let col = 0; col < enemyCols; col++) {
            enemies.push({
                x: enemyOffsetLeft + col * (enemyWidth + enemyPadding),
                y: enemyOffsetTop + row * (enemyHeight + enemyPadding),
                width: enemyWidth,
                height: enemyHeight,
                alive: true,
                type: (row * enemyCols + col) % 5  // 5 different character types
            });
        }
    }
}

// Draw bullet
function drawBullet(bullet) {
    ctx.fillStyle = '#FFD700';
    ctx.shadowBlur = 10;
    ctx.shadowColor = '#FFD700';
    ctx.fillRect(bullet.x, bullet.y, bulletWidth, bulletHeight);
    ctx.shadowBlur = 0;
}

// Draw enemy bullet
function drawEnemyBullet(bullet) {
    ctx.fillStyle = '#FF6B6B';
    ctx.shadowBlur = 10;
    ctx.shadowColor = '#FF6B6B';
    ctx.fillRect(bullet.x, bullet.y, bulletWidth, bulletHeight);
    ctx.shadowBlur = 0;
}

// Update player position
function updatePlayer() {
    if (player.moveLeft && player.x > 0) {
        player.x -= player.speed;
    }
    if (player.moveRight && player.x < canvas.width - player.width) {
        player.x += player.speed;
    }
}

// Update bullets
function updateBullets() {
    bullets = bullets.filter(bullet => {
        bullet.y -= bulletSpeed;
        return bullet.y > 0;
    });

    enemyBullets = enemyBullets.filter(bullet => {
        bullet.y += enemyBulletSpeed;
        return bullet.y < canvas.height;
    });
}

// Update enemies
function updateEnemies() {
    let hitEdge = false;

    enemies.forEach(enemy => {
        if (!enemy.alive) return;

        enemy.x += enemySpeed * enemyDirection;

        if (enemy.x <= 0 || enemy.x + enemy.width >= canvas.width) {
            hitEdge = true;
        }

        // Random shooting
        if (Math.random() < enemyShootChance) {
            enemyBullets.push({
                x: enemy.x + enemy.width / 2 - bulletWidth / 2,
                y: enemy.y + enemy.height
            });
        }
    });

    if (hitEdge) {
        enemyDirection *= -1;
        enemies.forEach(enemy => {
            enemy.y += enemyDropDistance;
        });
    }
}

// Check collisions
function checkCollisions() {
    // Player bullets hitting enemies
    bullets.forEach((bullet, bulletIndex) => {
        enemies.forEach(enemy => {
            if (enemy.alive &&
                bullet.x < enemy.x + enemy.width &&
                bullet.x + bulletWidth > enemy.x &&
                bullet.y < enemy.y + enemy.height &&
                bullet.y + bulletHeight > enemy.y) {

                enemy.alive = false;
                bullets.splice(bulletIndex, 1);
                score += 10;
                updateScore();
            }
        });
    });

    // Enemy bullets hitting player
    enemyBullets.forEach((bullet, bulletIndex) => {
        if (bullet.x < player.x + player.width &&
            bullet.x + bulletWidth > player.x &&
            bullet.y < player.y + player.height &&
            bullet.y + bulletHeight > player.y) {

            enemyBullets.splice(bulletIndex, 1);
            lives--;
            updateLives();

            if (lives <= 0) {
                gameOver();
            }
        }
    });

    // Check if all enemies are destroyed
    if (enemies.every(enemy => !enemy.alive)) {
        nextLevel();
    }

    // Check if enemies reached player
    enemies.forEach(enemy => {
        if (enemy.alive && enemy.y + enemy.height >= player.y) {
            gameOver();
        }
    });
}

// Draw everything
function draw() {
    // Clear canvas
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw stars background
    ctx.fillStyle = '#fff';
    for (let i = 0; i < 50; i++) {
        const x = (i * 137.5) % canvas.width;
        const y = (i * 197.3) % canvas.height;
        ctx.fillRect(x, y, 2, 2);
    }

    // Draw player
    drawPlayer();

    // Draw enemies
    enemies.forEach(enemy => {
        if (enemy.alive) {
            drawEnemy(enemy);
        }
    });

    // Draw bullets
    bullets.forEach(drawBullet);
    enemyBullets.forEach(drawEnemyBullet);
}

// Game loop
function gameLoop() {
    if (!gameRunning) return;

    updatePlayer();
    updateBullets();
    updateEnemies();
    checkCollisions();
    draw();

    animationId = requestAnimationFrame(gameLoop);
}

// Start game
function startGame() {
    gameRunning = true;
    score = 0;
    lives = 3;
    level = 1;
    bullets = [];
    enemyBullets = [];
    enemySpeed = 1;

    updateScore();
    updateLives();
    updateLevel();

    createEnemies();

    document.getElementById('startBtn').style.display = 'none';
    document.getElementById('restartBtn').style.display = 'inline-block';
    document.getElementById('gameOver').style.display = 'none';

    gameLoop();
}

// Next level
function nextLevel() {
    level++;
    enemySpeed += 0.5;
    updateLevel();
    createEnemies();
    bullets = [];
    enemyBullets = [];
}

// Game over
function gameOver() {
    gameRunning = false;
    cancelAnimationFrame(animationId);

    document.getElementById('finalScore').textContent = score;
    document.getElementById('gameOver').style.display = 'flex';
}

// Update UI
function updateScore() {
    document.getElementById('score').textContent = score;
}

function updateLives() {
    document.getElementById('lives').textContent = lives;
}

function updateLevel() {
    document.getElementById('level').textContent = level;
}

// Keyboard controls
document.addEventListener('keydown', (e) => {
    if (!gameRunning) return;

    if (e.key === 'ArrowLeft') {
        player.moveLeft = true;
    }
    if (e.key === 'ArrowRight') {
        player.moveRight = true;
    }
    if (e.key === ' ') {
        e.preventDefault();
        bullets.push({
            x: player.x + player.width / 2 - bulletWidth / 2,
            y: player.y
        });
    }
});

document.addEventListener('keyup', (e) => {
    if (e.key === 'ArrowLeft') {
        player.moveLeft = false;
    }
    if (e.key === 'ArrowRight') {
        player.moveRight = false;
    }
});

// Button events
document.getElementById('startBtn').addEventListener('click', startGame);
document.getElementById('restartBtn').addEventListener('click', () => {
    cancelAnimationFrame(animationId);
    startGame();
});
document.getElementById('playAgainBtn').addEventListener('click', () => {
    cancelAnimationFrame(animationId);
    startGame();
});

// Mobile touch controls
const leftBtn = document.getElementById('leftBtn');
const rightBtn = document.getElementById('rightBtn');
const shootBtn = document.getElementById('shootBtn');

// Left button
leftBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    if (!gameRunning) return;
    player.moveLeft = true;
});
leftBtn.addEventListener('touchend', (e) => {
    e.preventDefault();
    player.moveLeft = false;
});
leftBtn.addEventListener('mousedown', (e) => {
    e.preventDefault();
    if (!gameRunning) return;
    player.moveLeft = true;
});
leftBtn.addEventListener('mouseup', (e) => {
    e.preventDefault();
    player.moveLeft = false;
});
leftBtn.addEventListener('mouseleave', () => {
    player.moveLeft = false;
});

// Right button
rightBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    if (!gameRunning) return;
    player.moveRight = true;
});
rightBtn.addEventListener('touchend', (e) => {
    e.preventDefault();
    player.moveRight = false;
});
rightBtn.addEventListener('mousedown', (e) => {
    e.preventDefault();
    if (!gameRunning) return;
    player.moveRight = true;
});
rightBtn.addEventListener('mouseup', (e) => {
    e.preventDefault();
    player.moveRight = false;
});
rightBtn.addEventListener('mouseleave', () => {
    player.moveRight = false;
});

// Shoot button
shootBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    if (!gameRunning) return;
    bullets.push({
        x: player.x + player.width / 2 - bulletWidth / 2,
        y: player.y
    });
});
shootBtn.addEventListener('click', (e) => {
    e.preventDefault();
    if (!gameRunning) return;
    bullets.push({
        x: player.x + player.width / 2 - bulletWidth / 2,
        y: player.y
    });
});

// Initial draw
draw();
