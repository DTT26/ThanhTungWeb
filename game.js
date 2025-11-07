// ============================================
// TOWER DEFENSE GAME - Main Game Logic
// ============================================

// Game Configuration
const CONFIG = {
    ROWS: 5,
    COLS: 9,
    PLANT_COST: 50,
    SUN_INCOME: 25,
    SUN_INTERVAL: 5000, // 5 seconds in milliseconds
    PLANT_SHOOT_INTERVAL: 1000, // 1 second in milliseconds
    ZOMBIE_SPAWN_INTERVAL: 3000, // Spawn zombie every 3 seconds
    ZOMBIE_SPEED: 0.5, // pixels per frame
    BULLET_SPEED: 5, // pixels per frame
    BULLET_DAMAGE: 1
};

// Game State
const gameState = {
    sun: 50, // Starting sun
    selectedPlant: null,
    plants: [], // Array of {row, col, element, lastShot}
    zombies: [], // Array of {row, col, element, health, x}
    bullets: [], // Array of {row, col, element, x}
    gameOver: false,
    lastSunTime: Date.now(),
    lastZombieSpawn: Date.now(),
    animationId: null
};

// ============================================
// INITIALIZATION
// ============================================

/**
 * Initialize the game when page loads
 */
function initGame() {
    console.log('Initializing game...');
    
    // Wait a bit for CSS to apply and layout to settle
    setTimeout(() => {
        createGrid();
        setupPlantButtons();
        setupRestartButton();
        updateSunDisplay();
        startGameLoop();
        console.log('Game initialized successfully!');
    }, 100);
}

/**
 * Create the game grid (5 rows x 9 columns)
 */
function createGrid() {
    const gameBoard = document.getElementById('game-board');
    gameBoard.innerHTML = ''; // Clear existing grid
    
    for (let row = 0; row < CONFIG.ROWS; row++) {
        for (let col = 0; col < CONFIG.COLS; col++) {
            const cell = document.createElement('div');
            cell.className = 'grid-cell';
            cell.dataset.row = row;
            cell.dataset.col = col;
            cell.addEventListener('click', () => handleCellClick(row, col));
            gameBoard.appendChild(cell);
        }
    }
}

/**
 * Setup plant selection buttons
 */
function setupPlantButtons() {
    const plantButtons = document.querySelectorAll('.plant-btn');
    plantButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove previous selection
            plantButtons.forEach(b => b.classList.remove('selected'));
            
            // Select this button
            btn.classList.add('selected');
            gameState.selectedPlant = btn.dataset.plant;
            updatePlantButtonStates();
        });
    });
}

/**
 * Setup restart button
 */
function setupRestartButton() {
    const restartBtn = document.getElementById('restart-btn');
    restartBtn.addEventListener('click', restartGame);
}

// ============================================
// GAME LOOP
// ============================================

/**
 * Main game loop using requestAnimationFrame
 */
function startGameLoop() {
    function gameLoop() {
        if (!gameState.gameOver) {
            updateGame();
            renderGame();
            gameState.animationId = requestAnimationFrame(gameLoop);
        }
    }
    gameLoop();
}

/**
 * Update game state (called every frame)
 */
function updateGame() {
    const now = Date.now();
    
    // Generate sun every 5 seconds
    if (now - gameState.lastSunTime >= CONFIG.SUN_INTERVAL) {
        gameState.sun += CONFIG.SUN_INCOME;
        gameState.lastSunTime = now;
        updateSunDisplay();
    }
    
    // Spawn zombies periodically
    if (now - gameState.lastZombieSpawn >= CONFIG.ZOMBIE_SPAWN_INTERVAL) {
        spawnZombie();
        gameState.lastZombieSpawn = now;
    }
    
    // Update plants (shoot bullets)
    updatePlants();
    
    // Update bullets
    updateBullets();
    
    // Update zombies
    updateZombies();
    
    // Check for collisions
    checkCollisions();
    
    // Check game over condition
    checkGameOver();
    
    // Update plant button states (enable/disable based on sun)
    updatePlantButtonStates();
}

/**
 * Render game visuals
 */
function renderGame() {
    // Most rendering is handled by CSS and DOM updates
    // This function can be extended for additional visual effects
}

// ============================================
// PLANT SYSTEM
// ============================================

/**
 * Handle cell click for plant placement
 */
function handleCellClick(row, col) {
    // Check if plant is selected
    if (!gameState.selectedPlant) {
        return;
    }
    
    // Check if cell is already occupied
    if (isCellOccupied(row, col)) {
        return;
    }
    
    // Check if player has enough sun
    if (gameState.sun < CONFIG.PLANT_COST) {
        alert('Not enough sun!');
        return;
    }
    
    // Place plant
    placePlant(row, col);
    
    // Deduct sun cost
    gameState.sun -= CONFIG.PLANT_COST;
    updateSunDisplay();
}

/**
 * Check if a cell is occupied by a plant
 */
function isCellOccupied(row, col) {
    return gameState.plants.some(p => p.row === row && p.col === col);
}

/**
 * Place a plant on the grid
 */
function placePlant(row, col) {
    const cell = getCellElement(row, col);
    if (!cell) return;
    
    // Create plant element
    const plantElement = document.createElement('div');
    plantElement.className = 'plant';
    plantElement.textContent = '🌱'; // Plant emoji
    cell.appendChild(plantElement);
    cell.classList.add('occupied');
    
    // Store plant data
    const plant = {
        row: row,
        col: col,
        element: plantElement,
        lastShot: Date.now()
    };
    
    gameState.plants.push(plant);
}

/**
 * Update all plants (make them shoot)
 */
function updatePlants() {
    const now = Date.now();
    
    gameState.plants.forEach(plant => {
        // Check if it's time to shoot (every 1 second)
        if (now - plant.lastShot >= CONFIG.PLANT_SHOOT_INTERVAL) {
            shootBullet(plant.row, plant.col);
            plant.lastShot = now;
        }
    });
}

/**
 * Shoot a bullet from a plant
 */
function shootBullet(row, col) {
    const gameBoard = document.getElementById('game-board');
    if (!gameBoard) return;
    
    const boardRect = gameBoard.getBoundingClientRect();
    if (boardRect.width === 0 || boardRect.height === 0) return; // Board not ready
    
    const cellWidth = boardRect.width / CONFIG.COLS;
    const cellHeight = boardRect.height / CONFIG.ROWS;
    
    // Create bullet element
    const bulletElement = document.createElement('div');
    bulletElement.className = 'bullet';
    
    // Calculate position: right edge of the cell
    const cellX = (col + 1) * cellWidth;
    const cellY = (row + 0.5) * cellHeight;
    
    bulletElement.style.left = cellX + 'px';
    bulletElement.style.top = cellY + 'px';
    bulletElement.style.transform = 'translate(-50%, -50%)';
    
    // Add bullet to game board
    gameBoard.appendChild(bulletElement);
    
    // Store bullet data
    const bullet = {
        row: row,
        col: col,
        element: bulletElement,
        x: cellX
    };
    
    gameState.bullets.push(bullet);
}

// ============================================
// ZOMBIE SYSTEM
// ============================================

/**
 * Spawn a zombie at a random row from the right side
 */
function spawnZombie() {
    const gameBoard = document.getElementById('game-board');
    if (!gameBoard) return;
    
    const boardRect = gameBoard.getBoundingClientRect();
    if (boardRect.width === 0 || boardRect.height === 0) return; // Board not ready
    
    const row = Math.floor(Math.random() * CONFIG.ROWS);
    const col = CONFIG.COLS - 1; // Rightmost column
    
    const cellWidth = boardRect.width / CONFIG.COLS;
    const cellHeight = boardRect.height / CONFIG.ROWS;
    
    // Create zombie element
    const zombieElement = document.createElement('div');
    zombieElement.className = 'zombie';
    zombieElement.textContent = '🧟'; // Zombie emoji
    
    // Calculate position: right edge of the rightmost cell
    const zombieX = (col + 1) * cellWidth;
    const zombieY = (row + 0.5) * cellHeight;
    
    zombieElement.style.left = zombieX + 'px';
    zombieElement.style.top = zombieY + 'px';
    zombieElement.style.transform = 'translate(-50%, -50%)';
    
    // Add zombie to game board
    gameBoard.appendChild(zombieElement);
    
    // Store zombie data
    const zombie = {
        row: row,
        col: col,
        element: zombieElement,
        health: 2, // Zombies take 2 hits to kill
        x: zombieX
    };
    
    gameState.zombies.push(zombie);
}

/**
 * Update all zombies (move them left)
 */
function updateZombies() {
    const gameBoard = document.getElementById('game-board');
    if (!gameBoard) return;
    
    const boardRect = gameBoard.getBoundingClientRect();
    if (boardRect.width === 0 || boardRect.height === 0) return; // Board not ready
    
    const cellWidth = boardRect.width / CONFIG.COLS;
    const cellHeight = boardRect.height / CONFIG.ROWS;
    
    gameState.zombies.forEach(zombie => {
        // Move zombie left
        zombie.x -= CONFIG.ZOMBIE_SPEED;
        zombie.element.style.left = zombie.x + 'px';
        
        // Keep zombie centered vertically in its row
        const zombieY = (zombie.row + 0.5) * cellHeight;
        zombie.element.style.top = zombieY + 'px';
        
        // Update zombie's column based on position
        zombie.col = Math.floor(zombie.x / cellWidth);
    });
}

// ============================================
// BULLET SYSTEM
// ============================================

/**
 * Update all bullets (move them right)
 */
function updateBullets() {
    const gameBoard = document.getElementById('game-board');
    if (!gameBoard) return;
    
    const boardRect = gameBoard.getBoundingClientRect();
    if (boardRect.width === 0) return; // Board not ready
    
    // Create a copy of bullets array to avoid modification during iteration
    const bulletsToUpdate = [...gameState.bullets];
    
    bulletsToUpdate.forEach(bullet => {
        // Move bullet right
        bullet.x += CONFIG.BULLET_SPEED;
        bullet.element.style.left = bullet.x + 'px';
        
        // Remove bullet if it goes off screen
        if (bullet.x > boardRect.width) {
            removeBullet(bullet);
        }
    });
}

/**
 * Remove a bullet from the game
 */
function removeBullet(bullet) {
    bullet.element.remove();
    const index = gameState.bullets.indexOf(bullet);
    if (index > -1) {
        gameState.bullets.splice(index, 1);
    }
}

// ============================================
// COLLISION DETECTION
// ============================================

/**
 * Check for collisions between bullets and zombies
 */
function checkCollisions() {
    const gameBoard = document.getElementById('game-board');
    if (!gameBoard) return;
    
    const boardRect = gameBoard.getBoundingClientRect();
    if (boardRect.width === 0) return; // Board not ready
    
    const cellWidth = boardRect.width / CONFIG.COLS;
    
    // Create copies to avoid modification during iteration
    const bulletsToCheck = [...gameState.bullets];
    const zombiesToCheck = [...gameState.zombies];
    
    // Check each bullet against each zombie
    bulletsToCheck.forEach(bullet => {
        zombiesToCheck.forEach(zombie => {
            // Check if bullet and zombie are in the same row
            if (bullet.row === zombie.row) {
                // Check if bullet is close to zombie (collision detection)
                const distance = Math.abs(bullet.x - zombie.x);
                
                // Collision threshold (based on cell width)
                if (distance < cellWidth * 0.4) {
                    // Hit! Damage zombie
                    zombie.health -= CONFIG.BULLET_DAMAGE;
                    removeBullet(bullet);
                    
                    // Remove zombie if health reaches 0
                    if (zombie.health <= 0) {
                        removeZombie(zombie);
                    }
                }
            }
        });
    });
}

/**
 * Remove a zombie from the game
 */
function removeZombie(zombie) {
    zombie.element.remove();
    const index = gameState.zombies.indexOf(zombie);
    if (index > -1) {
        gameState.zombies.splice(index, 1);
    }
}

// ============================================
// GAME OVER & RESTART
// ============================================

/**
 * Check if game over condition is met
 */
function checkGameOver() {
    // Check if any zombie has reached the left side (x < 0 or col < 0)
    const gameOver = gameState.zombies.some(zombie => zombie.x < 0 || zombie.col < 0);
    
    if (gameOver && !gameState.gameOver) {
        endGame();
    }
}

/**
 * End the game
 */
function endGame() {
    gameState.gameOver = true;
    if (gameState.animationId) {
        cancelAnimationFrame(gameState.animationId);
    }
    
    const overlay = document.getElementById('game-over-overlay');
    overlay.style.display = 'flex';
    
    const status = document.getElementById('game-status');
    status.textContent = 'Game Over';
}

/**
 * Restart the game
 */
function restartGame() {
    // Reset game state
    gameState.sun = 50;
    gameState.selectedPlant = null;
    gameState.plants = [];
    gameState.zombies = [];
    gameState.bullets = [];
    gameState.gameOver = false;
    gameState.lastSunTime = Date.now();
    gameState.lastZombieSpawn = Date.now();
    
    // Clear grid
    createGrid();
    
    // Clear UI
    document.querySelectorAll('.plant-btn').forEach(btn => {
        btn.classList.remove('selected');
    });
    
    // Hide overlay
    document.getElementById('game-over-overlay').style.display = 'none';
    
    // Update displays
    updateSunDisplay();
    const status = document.getElementById('game-status');
    status.textContent = 'Ready';
    
    // Restart game loop
    startGameLoop();
}

// ============================================
// UI UPDATES
// ============================================

/**
 * Update sun counter display
 */
function updateSunDisplay() {
    const sunCount = document.getElementById('sun-count');
    sunCount.textContent = gameState.sun;
}

/**
 * Update plant button states (enable/disable based on sun)
 */
function updatePlantButtonStates() {
    const plantButtons = document.querySelectorAll('.plant-btn');
    plantButtons.forEach(btn => {
        const cost = parseInt(btn.dataset.cost);
        if (gameState.sun < cost) {
            btn.classList.add('disabled');
        } else {
            btn.classList.remove('disabled');
        }
    });
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Get cell element by row and column
 */
function getCellElement(row, col) {
    return document.querySelector(`.grid-cell[data-row="${row}"][data-col="${col}"]`);
}

// ============================================
// START GAME
// ============================================

// Initialize game when DOM is fully loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGame);
} else {
    // DOM is already loaded
    initGame();
}

