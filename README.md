<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.
https://ai.studio/apps/b4416061-cbc4-486d-8ab5-e5c73fe86f4a

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Deploy to GitHub

This project comes pre-configured with a GitHub Actions workflow to deploy your website automatically to GitHub Pages.

### Step 1: Create a Repository on GitHub
1. Go to [github.com](https://github.com) and log in.
2. Click **New** to create a new repository.
3. Name it (e.g., `stb-lanka`) and choose whether it should be Public or Private. Keep it public if you want free GitHub Pages hosting.
4. Do **not** initialize with a README, `.gitignore`, or license (as they are already present locally).
5. Click **Create repository**.

### Step 2: Push Your Code to GitHub
Open your terminal in this project directory and run the following commands (replace `your-username` and `your-repo` with your actual GitHub details):

```bash
# Initialize git repository
git init -b main

# Stage all files
git add .

# Create initial commit
git commit -m "Initial commit"

# Add your GitHub remote URL
git remote add origin https://github.com/your-username/your-repo.git

# Push to GitHub
git push -u origin main
```

### Step 3: Enable GitHub Pages Deployments via GitHub Actions
1. On GitHub, navigate to your repository's page.
2. Go to **Settings** (gear icon) > **Pages** (in the left sidebar).
3. Under **Build and deployment**, look for **Source**.
4. Change the dropdown selection from **Deploy from a branch** to **GitHub Actions**.
5. Push any new change or go to the **Actions** tab on GitHub, select the **Deploy to GitHub Pages** workflow, and click **Run workflow**.

Your site will automatically build and deploy! The live URL will be shown in the deployment status on the main page of your repository.