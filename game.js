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

// Player (Pikachu)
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

// Draw Pikachu-style player
function drawPlayer() {
    // Body (yellow circle)
    ctx.fillStyle = '#FFD700';
    ctx.beginPath();
    ctx.arc(player.x + player.width / 2, player.y + player.height / 2, player.width / 2, 0, Math.PI * 2);
    ctx.fill();
    
    // Ears (triangles)
    ctx.fillStyle = '#FFD700';
    ctx.beginPath();
    ctx.moveTo(player.x + 10, player.y + 10);
    ctx.lineTo(player.x + 5, player.y - 10);
    ctx.lineTo(player.x + 15, player.y + 5);
    ctx.fill();
    
    ctx.beginPath();
    ctx.moveTo(player.x + player.width - 10, player.y + 10);
    ctx.lineTo(player.x + player.width - 5, player.y - 10);
    ctx.lineTo(player.x + player.width - 15, player.y + 5);
    ctx.fill();
    
    // Ear tips (black)
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.moveTo(player.x + 10, player.y);
    ctx.lineTo(player.x + 5, player.y - 10);
    ctx.lineTo(player.x + 12, player.y - 5);
    ctx.fill();
    
    ctx.beginPath();
    ctx.moveTo(player.x + player.width - 10, player.y);
    ctx.lineTo(player.x + player.width - 5, player.y - 10);
    ctx.lineTo(player.x + player.width - 12, player.y - 5);
    ctx.fill();
    
    // Eyes
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.arc(player.x + 15, player.y + 20, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(player.x + 35, player.y + 20, 3, 0, Math.PI * 2);
    ctx.fill();
    
    // Cheeks (red circles)
    ctx.fillStyle = '#FF6B6B';
    ctx.beginPath();
    ctx.arc(player.x + 8, player.y + 28, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(player.x + 42, player.y + 28, 5, 0, Math.PI * 2);
    ctx.fill();
    
    // Mouth
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(player.x + 25, player.y + 30, 8, 0, Math.PI);
    ctx.stroke();
}

// Draw enemy (alien-style)
function drawEnemy(enemy) {
    ctx.fillStyle = enemy.color;
    
    // Body
    ctx.beginPath();
    ctx.arc(enemy.x + enemyWidth / 2, enemy.y + enemyHeight / 2, enemyWidth / 2.5, 0, Math.PI * 2);
    ctx.fill();
    
    // Eyes
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(enemy.x + 12, enemy.y + 12, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(enemy.x + 28, enemy.y + 12, 5, 0, Math.PI * 2);
    ctx.fill();
    
    // Pupils
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.arc(enemy.x + 12, enemy.y + 12, 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(enemy.x + 28, enemy.y + 12, 2, 0, Math.PI * 2);
    ctx.fill();
    
    // Antennae
    ctx.strokeStyle = enemy.color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(enemy.x + 10, enemy.y);
    ctx.lineTo(enemy.x + 5, enemy.y - 8);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(enemy.x + 30, enemy.y);
    ctx.lineTo(enemy.x + 35, enemy.y - 8);
    ctx.stroke();
    
    // Antennae balls
    ctx.fillStyle = enemy.color;
    ctx.beginPath();
    ctx.arc(enemy.x + 5, enemy.y - 8, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(enemy.x + 35, enemy.y - 8, 3, 0, Math.PI * 2);
    ctx.fill();
}

// Initialize enemies
function createEnemies() {
    enemies = [];
    const colors = ['#FF6B9D', '#C44569', '#FFA502', '#FF6348'];
    
    for (let row = 0; row < enemyRows; row++) {
        for (let col = 0; col < enemyCols; col++) {
            enemies.push({
                x: enemyOffsetLeft + col * (enemyWidth + enemyPadding),
                y: enemyOffsetTop + row * (enemyHeight + enemyPadding),
                width: enemyWidth,
                height: enemyHeight,
                alive: true,
                color: colors[row % colors.length]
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

// Initial draw
draw();
