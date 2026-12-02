# INFO 153A Take-Home Final Exam: Study Resources Hub
## UC Berkeley Front-End Web Architecture

**Points:** 100 points (20% of final grade)
**Individual Assignment**
**Released:** November 23, 2026
**Due:** November 30, 2026 at 9:00 AM PST
**Time Estimate:** 2 hours
**AI Tools:** ENCOURAGED - Use ChatGPT, Claude, GitHub Copilot, etc.

---

## Overview

Build a **UC Berkeley Study Resources Hub** - a three-page React application that helps students discover and explore curated study materials. You'll fetch data from an instructor-provided API, implement multi-page navigation with React Router, create a custom data-fetching hook, and provide excellent user feedback during loading and error states.

### What You're Building

![Home Page](screenshots/home-page.png)
*Welcome page with UC Berkeley branding and overview of available resources*

![Resources Page](screenshots/resources-page.png)
*Grid of all study resources with course tags, ratings, and difficulty levels*

![Detail Page](screenshots/detail-page.png)
*Detailed view of a single resource with full information and topics covered*

![Loading State](screenshots/loading-state.png)
*Animated spinner appears while data is being fetched from the API*

![Error State](screenshots/error-state.png)
*User-friendly error message displayed when the API is unavailable*

---

## Learning Objectives

By completing this exam, you will demonstrate your ability to:
- Build multi-page applications with React Router
- Fetch and display data from external APIs
- Create custom React hooks for reusable logic
- Manage application state with useState
- Handle loading and error states gracefully
- Organize code into components following best practices
- Style professional, responsive web applications
- Use AI tools effectively to accelerate development

---

## Requirements

### Core Features (Required - 100 points)

#### 1. Multi-Page Navigation (15 points)
Implement client-side routing using React Router:
- **Home Page** (`/`) - Welcome page with information about the platform
- **Resources List** (`/resources`) - Grid of all available resources
- **Resource Detail** (`/resources/:id`) - Detailed view of a single resource
- **404 Page** (`*`) - Friendly error page for invalid routes
- Navigation bar with active state highlighting on all pages

#### 2. Data Fetching & API Integration (25 points)
Fetch and display data from the instructor-provided API:
- **Resources List Page**: Display all resources in a grid layout
- **Resource Detail Page**: Display single resource with full information
- Use `async/await` syntax for API calls
- Parse JSON responses correctly
- Handle URL parameters to fetch specific resources

#### 3. Custom Hook (20 points)
Create a reusable `useFetch` hook:
- Accept a URL as parameter
- Return `{ data, loading, error }` object
- Implement proper `useEffect` with dependency array
- Handle loading states during fetch
- Catch and report errors
- Use the hook in multiple components

#### 4. Loading & Error States (10 points)
Provide clear user feedback:
- **Loading State**: Display animated spinner while fetching data
- **Error State**: Show user-friendly error messages with helpful information
- **Conditional Rendering**: Properly show/hide states based on fetch status

#### 5. Component Organization (15 points)
Structure your application with well-organized components:
- **Page Components**: `Home.jsx`, `Resources.jsx`, `ResourceDetail.jsx`, `NotFound.jsx`
- **UI Components**: `Navbar.jsx`, `ResourceCard.jsx`, `LoadingSpinner.jsx`
- **Custom Hooks**: `useFetch.js`
- Use props to pass data between components
- Follow single responsibility principle

#### 6. Professional Styling (10 points)
Create a polished, responsive design:
- Use UC Berkeley colors (Berkeley Blue `#003262`, California Gold `#FDB515`)
- Implement responsive grid layouts
- Style navigation with hover and active states
- Create card-based layouts for resources
- Ensure mobile responsiveness (test at 768px and 480px)
- Use CSS variables for consistency

#### 7. Code Quality (5 points)
Write clean, maintainable code:
- Consistent naming conventions
- Proper file organization
- No console errors or warnings
- Clean JSX structure with proper indentation

---

## Technical Details

### API Data Structure
```javascript
// Resource object from API
{
  "id": 1,
  "title": "Modern JavaScript from the Beginning",
  "course": "INFO 153A",
  "type": "Video Course",
  "platform": "O'Reilly",
  "difficulty": "Intermediate",
  "rating": 4.8,
  "duration": "12 hours",
  "description": "Comprehensive JavaScript course...",
  "topics": ["Variables", "Functions", "Async/Await"],
  "instructor": "Brad Traversy",
  "url": "https://learning.oreilly.com/..."
}
```

### Environment Variables
```bash
# .env file - API URL
VITE_API_URL=https://info153a-exam-api.netlify.app
```

```javascript
// Usage in components
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'
```

---

## Visual Design Requirements

Your application should match the professional design shown in the screenshots. Use the specifications below to guide your styling. **You may use AI tools** (ChatGPT, Claude) to help generate CSS based on these requirements.

### Color Palette

#### Primary Colors
- **Berkeley Blue**: `#003262` - Headings, navigation background, primary buttons
- **California Gold**: `#FDB515` - Accents, active states, CTA buttons
- **Pacific Blue**: `#46535E` - Subtle text, secondary elements

#### Supporting Colors
- **White**: `#ffffff` - Page background, navigation text
- **Light Gray**: `#f5f5f5` - Card backgrounds
- **Medium Gray**: `#ddd` - Borders
- **Dark Gray**: `#333` - Body text
- **Error Red**: `#d32f2f` - Error messages

### Typography

- **Font Family**: System font stack (provided in starter)
- **H1**: `2.5rem` (desktop), `2rem` (tablet), `1.75rem` (mobile)
- **H2**: `2rem` (desktop), `1.5rem` (tablet)
- **H3**: `1.5rem` (desktop), `1.25rem` (tablet)
- **Body**: `1rem` base
- **Line Height**: `1.6` for body, `1.2` for headings

### Layout

- **Max Content Width**: `1200px` (centered)
- **Page Padding**: `3rem` (desktop), `1.5rem` (mobile)
- **Card Grid**: Auto-fill with `320px` minimum width
- **Spacing Scale**: `0.5rem`, `1rem`, `1.5rem`, `2rem`, `3rem`

### Navigation Bar

- **Background**: Berkeley Blue (`#003262`)
- **Position**: Sticky to top (`position: sticky; top: 0`)
- **Logo Color**: California Gold
- **Link Default**: White, font-weight 500
- **Link Hover**: California Gold with transparent background
- **Link Active**: California Gold background with Berkeley Blue text

### Resource Cards

- **Background**: White with `1px` border
- **Border Radius**: `12px`
- **Padding**: `1.5rem`
- **Hover Effect**: Transform up `5px`, add shadow
- **Meta Tags**: Light gray background, small padding
- **Rating**: California Gold, bold

### Loading Spinner

- **Size**: `50px` diameter
- **Border**: `4px` light gray, top border Berkeley Blue
- **Animation**: Continuous spin, `1s` duration

### Error State

- **Background**: Light pink (`#ffebee`)
- **Border**: `1px` solid error red
- **Text**: Error red
- **Layout**: Centered, max-width `600px`

### Responsive Breakpoints

#### Tablet (≤768px)
- Navigation stacks vertically
- Resource grid becomes single column
- Font sizes reduce

#### Mobile (≤480px)
- Further font size reductions
- Reduced padding
- Single column layouts

**Tip:** Copy these specifications and ask AI: "Generate CSS for [section] based on these requirements" then paste and adjust as needed.

---

## Getting Started

### Step 1: Create Your Repository From the Template

1. Open the template repository: https://github.com/UCB-INFO-FRONTEND-WEBARCH/fl26-final-exam-153a-template
2. Click the green **Use this template** button and choose **Create a new repository**
3. Owner = your own GitHub account, Repository name = `final-exam-<your-github-username>`, visibility **Private** (this is an exam; your code is not shared with classmates)
4. In your new repository: Settings, Collaborators, **Add people**, and add `kayashaolu` so your work can be graded
5. Clone the repository to your local machine
6. You'll find starter code: a working Vite project with empty page, component, and hook files for you to build out

### Step 2: Setup React Project

```bash
# Navigate to your cloned repository
cd final-exam-<your-github-username>

# Install dependencies (React Router is already in package.json)
npm install
```

### Step 3: Configure API URL, Then Start the App

1. Copy `.env.example` to `.env` in your project root (same folder as `package.json`). Do this before you start the dev server:

```bash
cp .env.example .env
```

Your `.env` now holds:

```bash
VITE_API_URL=https://info153a-exam-api.netlify.app
```

2. Test the API in your browser or use `curl`:

```bash
# Get all resources
curl https://info153a-exam-api.netlify.app/api/resources

# Get single resource
curl https://info153a-exam-api.netlify.app/api/resources/1
```

3. Start the development server:

```bash
npm run dev
```

Your app will run at `http://localhost:5173`. Vite reads `.env` only when the server starts: if you create or change `.env` while it is running, stop it and run `npm run dev` again.

### Step 4: Project Structure

Your starter code is organized as follows:

```
study-resources/
├── src/
│   ├── main.jsx              # Entry point (already set up)
│   ├── App.jsx               # Main app (TODO)
│   ├── App.css               # Component styles (TODO)
│   ├── index.css             # Base styles (provided)
│   ├── pages/
│   │   ├── Home.jsx          # Home page (TODO)
│   │   ├── Resources.jsx     # Resources list (TODO)
│   │   ├── ResourceDetail.jsx # Detail page (TODO)
│   │   └── NotFound.jsx      # 404 page (TODO)
│   ├── components/
│   │   ├── Navbar.jsx        # Navigation (TODO)
│   │   ├── ResourceCard.jsx  # Card component (TODO)
│   │   └── LoadingSpinner.jsx # Loading indicator (TODO)
│   └── hooks/
│       └── useFetch.js       # Custom hook (TODO)
├── .env                      # API URL (copy from .env.example)
├── .env.example              # Template provided
└── package.json
```

---

## Grading Rubric (100 points)

### Multi-Page Navigation (15 points)

- [ ] **Routes configured correctly** (5 pts)
  - All four routes working (/, /resources, /resources/:id, *)
  - BrowserRouter properly set up

- [ ] **Navigation component** (5 pts)
  - NavLink components with active styling
  - Proper link structure and accessibility

- [ ] **URL parameters** (5 pts)
  - useParams correctly extracts resource ID
  - Detail page fetches correct resource

### Data Fetching & API Integration (25 points)

- [ ] **Successful API calls** (10 pts)
  - Resources list fetches all resources
  - Detail page fetches single resource
  - Environment variable used for API URL

- [ ] **Async/await implementation** (8 pts)
  - Proper async function structure
  - JSON parsing with .json()
  - Error handling with try/catch

- [ ] **Data display** (7 pts)
  - All resource properties displayed correctly
  - Data mapped to components properly
  - No data shows appropriate message

### Custom Hook (20 points)

- [ ] **Hook structure** (8 pts)
  - Accepts URL parameter
  - Returns data, loading, error
  - Proper function naming (useFetch)

- [ ] **useEffect implementation** (7 pts)
  - Fetch logic in useEffect
  - Dependency array includes URL
  - Cleanup if needed

- [ ] **Reusability** (5 pts)
  - Used in multiple components
  - Works with different endpoints
  - Handles edge cases

### Loading & Error States (10 points)

- [ ] **Loading indicator** (5 pts)
  - Spinner shows while fetching
  - Professional animation
  - Proper positioning

- [ ] **Error handling** (5 pts)
  - Errors caught and displayed
  - User-friendly messages
  - Helpful troubleshooting info

### Component Organization (15 points)

- [ ] **File structure** (5 pts)
  - Proper folder organization (pages/, components/, hooks/)
  - Meaningful file names
  - One component per file

- [ ] **Component design** (5 pts)
  - Single responsibility
  - Reusable where appropriate
  - Proper prop passing

- [ ] **Code organization** (5 pts)
  - Clear imports
  - Logical component structure
  - Consistent patterns

### Professional Styling (10 points)

- [ ] **Visual design** (4 pts)
  - UC Berkeley colors used correctly
  - Professional appearance
  - Consistent spacing

- [ ] **Responsive layout** (4 pts)
  - Works on mobile, tablet, desktop
  - Grid layouts adapt
  - No horizontal scrolling

- [ ] **Polish** (2 pts)
  - Hover states
  - Smooth transitions
  - Attention to detail

### Code Quality (5 points)

- [ ] **Clean code** (2 pts)
  - Consistent naming
  - Proper indentation
  - No commented-out code

- [ ] **No errors** (2 pts)
  - No console errors
  - No console warnings
  - App runs smoothly

- [ ] **Best practices** (1 pt)
  - JSX best practices
  - React patterns followed
  - Semantic HTML

---

## Submission Requirements

### What to Submit

Your GitHub repository should include:

1. **Complete React application**
   - All source code in `src/` directory
   - Working package.json with dependencies
   - .env.example file (DO NOT commit .env with API URL)

2. **README.md with setup instructions**
   - How to install dependencies
   - How to configure .env file
   - How to run the development server
   - Brief description of your implementation

### Submission Format

1. **Push all code to GitHub**
   ```bash
   git add .
   git commit -m "Complete final exam"
   git push origin main
   ```

2. **Submit on bCourses**
   - Submit your GitHub repository URL
   - Ensure `kayashaolu` is added as a collaborator (Step 1), or the repository cannot be graded
   - Double-check that latest code is pushed

3. **Verify before submitting**
   - [ ] Clone repository to a fresh directory, copy `.env.example` to `.env`, and test
   - [ ] `.env.example` is committed and holds the API address (your `.env` is not committed; the grader copies `.env.example` to `.env`)
   - [ ] npm install works without errors
   - [ ] npm run dev starts successfully
   - [ ] All pages load and navigate correctly
   - [ ] Data fetches from API
   - [ ] No console errors

---

## Using AI Tools

AI tools (ChatGPT, Claude, GitHub Copilot) are allowed on this exam. Because they are, this README gives you the requirements, the design, and the rubric, and no implementation guide. How you build it is the exam.

You must be able to explain every line you submit. Test what an AI tool gives you against the requirements and the rubric before you rely on it.

---

## Resources

### Required Knowledge

From the course, you should be comfortable with:
- React components and JSX
- useState and useEffect hooks
- Component props and composition
- Async/await and fetch API
- CSS Grid and Flexbox
- Responsive design principles

### Helpful Tools

- **React DevTools**: Browser extension for debugging
- **Postman/curl**: Test API endpoints before coding
- **Browser DevTools**: Inspect elements and network requests
- **AI Assistants**: ChatGPT, Claude, GitHub Copilot

### Getting Help

- **Lecture Materials**: Review Weeks 10-13 on React and APIs
- **Assignment 2**: Similar patterns for state management
- **API Documentation**: In this README (see Technical Details)
- **Office Hours**: Available until exam due date
- **AI Tools**: Use for explanations and debugging

---

## FAQ

**Q: Can I use external CSS frameworks like Bootstrap?**
A: No, write custom CSS to demonstrate your understanding. You can use AI to help generate it.

**Q: What if the API is down during the exam?**
A: You do not run a backend for this exam. Open https://info153a-exam-api.netlify.app/api/resources in your browser. If it does not load, tell the instructor and keep building: use a small local array shaped like the example resource in Technical Details, then switch back to the API when it is up.

**Q: How much does design matter?**
A: Your app should look professional and match the screenshots reasonably, but exact pixel-perfect matching isn't required.

**Q: Can I add extra features?**
A: Focus on the core requirements first. Extra features are fine but won't earn extra points.

**Q: What if I can't figure something out?**
A: Use AI tools, review lecture materials, or come to office hours. The instructor can clarify requirements but will not give implementation help on an exam.

**Q: How will this be graded?**
A: Using the rubric above. Each criterion is evaluated independently. Partial credit is available.

**Q: Can I work with others?**
A: No, this is an individual exam. You can discuss concepts but not share code.

---

## Academic Integrity

### Allowed

✅ Using AI tools (ChatGPT, Claude, Copilot)
✅ Referencing course materials and lecture slides
✅ Looking up React and JavaScript documentation
✅ Asking instructor questions
✅ Using online tutorials for concepts

### Not Allowed

❌ Copying code from classmates
❌ Sharing your code with others
❌ Using complete solutions found online
❌ Having someone else write your code
❌ Submitting work that isn't your own

**Remember:** You should be able to explain every line of code you submit, even if AI helped you write it.

---

## Final Thoughts

This exam tests everything you've learned this semester:
- Building with React components
- Managing state and side effects
- Working with external APIs
- Creating responsive layouts
- Using modern development tools

You have all the skills needed to succeed. Trust your preparation, use your resources wisely, and build something you're proud of!

**Good luck! 🐻💙💛**
