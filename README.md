# Tower Defense Game

A simple Plants vs Zombies-style tower defense game built with vanilla HTML, CSS, and JavaScript.

## Game Features

- **5x9 Grid Game Board**: Strategic plant placement on a grid
- **Plant System**: Place peashooter plants that shoot bullets every 1 second
- **Zombie System**: Zombies spawn from the right and move toward your base
- **Resource Management**: Gain 25 sun every 5 seconds, plants cost 50 sun
- **Collision Detection**: Bullets hit zombies, zombies take 2 hits to die
- **Game Over**: If a zombie reaches the left side, game ends
- **Restart Functionality**: Play again after game over

## File Structure

```
/
├── index.html      # Main HTML structure
├── style.css       # Game styling
├── game.js         # Core game logic
├── assets/         # Assets folder (currently uses emojis as placeholders)
└── README.md       # This file
```

## How to Run Locally

### Option 1: Direct File Opening (Simplest)

1. **Navigate to the project folder** in your file explorer
2. **Double-click `index.html`** to open it in your default browser
   - The game should load and be playable immediately

### Option 2: Using a Local Server (Recommended)

For better performance and to avoid CORS issues (if you add images later):

#### Using Python (if installed):

```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

Then open: `http://localhost:8000` in your browser

#### Using Node.js (if installed):

```bash
# Install http-server globally (one time)
npm install -g http-server

# Run the server
http-server
```

Then open the URL shown in the terminal (usually `http://localhost:8080`)

#### Using PHP (if installed):

```bash
php -S localhost:8000
```

Then open: `http://localhost:8000` in your browser

### Option 3: Using VS Code Live Server Extension

1. Install the "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

## How to Deploy to GitHub Pages

### Step 1: Create a GitHub Repository

1. Go to [GitHub](https://github.com) and sign in
2. Click the "+" icon in the top right → "New repository"
3. Name your repository (e.g., `tower-defense-game`)
4. Choose Public or Private
5. **Do NOT** initialize with README, .gitignore, or license (since you already have files)
6. Click "Create repository"

### Step 2: Initialize Git and Push Your Code

Open terminal/command prompt in your project folder and run:

```bash
# Initialize git repository
git init

# Add all files
git add .

# Commit files
git commit -m "Initial commit: Tower Defense Game"

# Add your GitHub repository as remote (replace YOUR_USERNAME and REPO_NAME)
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Step 3: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click on **Settings** tab
3. Scroll down to **Pages** section (in the left sidebar)
4. Under **Source**, select:
   - Branch: `main`
   - Folder: `/ (root)`
5. Click **Save**
6. GitHub will provide you with a URL like:
   `https://YOUR_USERNAME.github.io/REPO_NAME/`

### Step 4: Access Your Game

- Your game will be live at the GitHub Pages URL
- It may take a few minutes for the site to be available
- You can share this URL with anyone!

## Game Controls

1. **Select Plant**: Click on the "Peashooter" button to select it
2. **Place Plant**: Click on any empty grid cell to place a plant (costs 50 sun)
3. **Wait for Resources**: Sun is generated automatically every 5 seconds (+25 sun)
4. **Defend**: Plants automatically shoot bullets at zombies
5. **Survive**: Prevent zombies from reaching the left side!

## Customization

### Adjust Game Difficulty

Edit `game.js` and modify the `CONFIG` object:

```javascript
const CONFIG = {
    ROWS: 5,
    COLS: 9,
    PLANT_COST: 50,           // Cost to place a plant
    SUN_INCOME: 25,           // Sun gained per interval
    SUN_INTERVAL: 5000,        // Time between sun generation (ms)
    PLANT_SHOOT_INTERVAL: 1000, // Time between plant shots (ms)
    ZOMBIE_SPAWN_INTERVAL: 3000, // Time between zombie spawns (ms)
    ZOMBIE_SPEED: 0.5,        // Zombie movement speed
    BULLET_SPEED: 5,          // Bullet movement speed
    BULLET_DAMAGE: 1          // Damage per bullet
};
```

### Add Images

1. Place image files in the `assets/` folder
2. Update `game.js` to use `<img>` tags instead of emojis:

```javascript
// In placePlant() function, replace:
plantElement.textContent = '🌱';

// With:
const img = document.createElement('img');
img.src = 'assets/plant.png';
img.alt = 'Plant';
plantElement.appendChild(img);
```

## Browser Compatibility

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Works on desktop and mobile browsers

## License

Feel free to use and modify this code for your own projects!

## Troubleshooting

**Game doesn't load:**
- Make sure all files are in the same folder
- Check browser console for errors (F12 → Console tab)
- Try using a local server instead of opening file directly

**Zombies/Bullets not visible:**
- Check that `style.css` is properly linked in `index.html`
- Verify browser supports CSS Grid and Flexbox

**Game too easy/hard:**
- Adjust values in the `CONFIG` object in `game.js`
- Lower `ZOMBIE_SPAWN_INTERVAL` for more zombies
- Increase `ZOMBIE_SPEED` for faster zombies
