# SR Tech Solutions: Deployment & Email Integration Guide

## 📧 1. Email Integration (Nodemailer + Gmail)
Your contact form is now fully configured in the backend (`src/app/api/contact/route.js`) using `nodemailer`. To make it send real emails to your inbox, you need to provide it with your Gmail credentials.

### Steps to activate real emails:
1. Go to your Google Account Settings -> **Security**.
2. Enable **2-Step Verification** (if not already enabled).
3. Search for **App Passwords** in your Google Account search bar (or go to Security -> 2-Step Verification -> App Passwords).
4. Create a new App Password (name it "Website Contact"). Google will generate a 16-character password (e.g., `abcd efgh ijkl mnop`).
5. Open your project folder (`sr-tech-solutions`) and create a file named `.env.local`.
6. Add the following lines to `.env.local` without any spaces:
   ```env
   EMAIL_USER=pasula.sravanthi123@gmail.com
   EMAIL_PASS=your_16_character_app_password
   ```
7. Restart your development server (`Ctrl + C` then `npm run dev`). Your contact form will now send genuine emails directly to your inbox instantly!

*(Note: Without the `.env.local` file, the website currently safely simulates a successful email submission so your visual UI flow doesn't crash during debugging).*

---

## 🚀 2. Deployment Instructions (Vercel)

The absolute best and easiest platform to host a Next.js application is **Vercel**. It is completely free for your use case and sets up global CDN hosting automatically.

### Option A: Deploy via GitHub (Recommended)
1. Commit your code to a GitHub repository:
   - Create a new repository on GitHub.
   - Run the following in your terminal:
     ```bash
     git add .
     git commit -m "End-to-End Premium Release"
     git branch -M main
     git remote add origin https://github.com/your-username/your-repo-name.git
     git push -u origin main
     ```
2. Go to [Vercel.com](https://vercel.com) and log in with your GitHub account.
3. Click **Add New Project** and import your newly created GitHub repository.
4. **CRITICAL STEP**: Open the **Environment Variables** tab during the Vercel setup and copy-paste your `EMAIL_USER` and `EMAIL_PASS` (from your `.env.local` file) into Vercel so your live site has permission to send emails.
5. Click **Deploy**. Vercel will build and launch your site live on the internet! 

*(Any future `git push` to your GitHub repo will automatically update your live site!).*

### Option B: Deploy via Command Line (Fastest without Git)
If you don't want to use GitHub right now, you can push your code directly from your terminal:
1. Stop your development server (`Ctrl + C`).
2. Run this automated setup sequence in your terminal:
   ```bash
   npx vercel
   ```
3. Follow the Vercel CLI login prompt (it will automatically open your web browser to authenticate).
4. Keep pressing **Enter** to agree to the default setup steps (e.g. Set up and deploy? Y. Link to existing project? N. What's your project's name? sr-tech-solutions).
5. Once complete, it will give you a live preview URL. 
6. To push the absolute final production version to the world, run:
   ```bash
   npx vercel --prod
   ```
7. *Don't forget:* You will need to click the link provided in the terminal to your Vercel Dashboard and add your `EMAIL_USER` and `EMAIL_PASS` environment variables in their UI dashboard so the live contact form functions correctly.
