# Northwestern Student Resources

A modern, clean frontend for Northwestern University student resources.

## 🚀 Live Demo

**Deployed at:** [Your URL will appear here after deployment]

## 📦 Deployment Options

### Option 1: Vercel (Recommended - Easiest)

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Deploy:**
   ```bash
   cd /Users/kevinrha/Desktop/329/329_prototype/329_proto
   vercel
   ```

3. **Follow the prompts:**
   - Set up and deploy? Yes
   - Which scope? (Choose your account)
   - Link to existing project? No
   - What's your project's name? northwestern-resources
   - In which directory is your code located? ./
   - Want to override settings? No

4. **Your site will be live!** Vercel will give you a URL like:
   `https://northwestern-resources.vercel.app`

5. **For future updates:**
   ```bash
   vercel --prod
   ```

### Option 2: Netlify

1. **Install Netlify CLI:**
   ```bash
   npm install -g netlify-cli
   ```

2. **Build the project:**
   ```bash
   npm run build
   ```

3. **Deploy:**
   ```bash
   netlify deploy --prod
   ```

4. **Follow prompts** and your site will be live at a Netlify URL.

### Option 3: GitHub Pages

1. **Install gh-pages:**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Add to package.json scripts:**
   ```json
   "homepage": "https://yourusername.github.io/northwestern-resources",
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```

3. **Deploy:**
   ```bash
   npm run deploy
   ```

## 🛠️ Local Development

```bash
npm install
npm run dev
```

Visit `http://localhost:5173`

## 📝 Project Structure

```
329_proto/
├── src/
│   ├── components/     # React components
│   ├── data.ts        # Resource data
│   ├── App.tsx        # Main app component
│   └── style.css      # Styles
├── public/            # Static assets
└── index.html         # Entry HTML
```

## 🎨 Features

- 8 resource categories organized by student goals
- Search functionality across all resources
- Clean, Northwestern-branded UI
- Mobile responsive design
- Professional typography and icons

## 📚 Categories

1. Succeed in Classes
2. Career & Internships
3. Health & Wellbeing
4. Safety
5. Tech & Software
6. Money, Food, & Housing
7. Community & Student Life
8. Spaces & Facilities
