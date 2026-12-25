# 🖋️ Fountain pens explorable

My website for the **Hack Club 2026 Explorables challenge**, about fountain pens, a special kind of pen that's now rare but used to be the norm for English handwriting in the past.

Currently live on [fountain-pens-explorable.netlify.app](fountain-pens-explorable.netlify.app)

## 📚 Table of Contents
- [Installation](#-installation)
- [Stack and Tools](#-stack-and-tools)
- [Usage and Details](#-usage-and-details)
- [Limitations](#-limitations)
- [Contributing](#-contributing)
- [License](#-license)

## ⬇️ Installation
```zsh
# 1. Clone the repository:
git clone https://github.com/omarmyeah/fountain-pens-explorable.git

# 2. Install dependencies using pnpm (https://pnpm.io/)
pnpm install

# 3. Start the dev server
pnpm dev
```
## 📡 Stack and Tools
### 👾 Stack
Plain React.js

#### ⚛️ Why react?

- A frontend framework I'm fairly comfortable working with
- I'm not familiar with other frontend frameworks like Vue.js, SolidJS or Svelte
- Built-in state management (`useState()`) which was used heavily in this project

#### ❓Why not use React with Astro or Next.js?
SSR isn't a priority. There's also no backend logic in this website, so I don't need a fullstack meta-framework; plain react SPA is fine.

### ⚒️ Tools
- Package manager: pnpm; Because to save memory by not re-downloading packages compared to npm.
- Build tool: Vite; Because it's a modern standard and convenient build tool for react
- CSS: Tailwind CSS; because the class-based low level utility modules are more convenient for me than CSS or CSS Modules.
- UI Library: DaisyUI; because it's convenient, fast setup unlike Shadcn/ui with some config required.

## 💻 Usage and Details
The website has 5 sections, each section is vertically below the previous:
### 1. Hero
An animated night-sky with moving stars background featuring an intro heading 'Explore the world of fountain pens' and a picture of the Lamy Safari fountain pen overlaid. A gradient going from black at 100% opacity to 0% opacity (transparent), starting at the bottom of this section going up is present, giving a fade effect of the night sky background into the main content below.

The stars effect and night sky gradient was taken from https://codepen.io/sarazond/pen/LYGbwj, I modified the code to just keep the tiny stars and also slow down the speed of movement. The mechanism how I understand it is that there's a bunch of 1px by 1px white dots in CSS, and they're being animated using `@keyframes`. The Lamy Safari, heading and black gradient was my own doing.

### 2. Info section <br>
Consists of a card that is 3d when hovered over, containing text in Q&A format, providing a brief introduction to fountain pens.
The 3d card effect was done using DaisyUI's Hover 3D Card component.

### 3. Price Slider<br>
Consists of a similar 3d card with the following info on a specific fountain pen:
<ol>
<li>Name</li>
<li>Price in USD</li>
<li>Image</li>
<li>Available nib sizes</li>
<li> Pros of the pen</li>
<li> Cons of the pen </li>
</ol>

The specific pen can be switched out using the slider just below the 3d card display, which has intervals for the cost in USD. The slider was achieved using DaisyUI's Range slider component, the `With steps and measure` variation; https://daisyui.com/components/range/#with-steps-and-measure

### 4. Try a fountain pen yourself simulation
Consists of:
#### 1. The writing area
Visually a white box. It's an HTML `<canvas>` element.Drag-click your mouse over this to simulate writing with a fountain pen. 
#### 2. The settings area
Consists of dropdowns to set the nib size (Thickness) and ink (Colour) of the writing.
#### 3. Clear button
Click this button to clear the canvas of all writing and drawing.

### 5. Name the ink quiz
Consists of a box filled with a specific ink colour from the ink colour menu of the try a **fountain pen yourself simulation** above. Below that is a dropdown to select an answer of which ink it is, with a score counter and submit button. The score increments by 1 for each incorrect answer and stays as is for incorrect answers, the user is also notified if their latest answer is correct or incorrect.

State with React's `useState` was heavily used here.

### 6. Anatomy of a fountain pen
Consists of an image of a disassembled Lamy Safari Fountain pen, with a dot (DaisyUI's `tooltip`) on top of each disassembled component in the image, which expands on hover to the name and brief description of each component. 

Achieved using `relative` and `absolute` CSS positioning.

### 7. Thank you note
A heading with a brief 'Thank you'. This is the end of the website and nothing is vertically below it.

## 📝 Limitations
- No explanation or activities of paper quality effect on fountain pen writing (Ghosting, bleeding and fading of ink)
- The quiz is a bit clunky 
- The star animation isn't a clean loop. At the end of an iteration it suddenly clips to start position.
- At small screen sizes the dots on the fountain pen anatomy picture can shift positions and be slightly off the components in the image.
- The `try a fountain pen yourself` drawing area isn't lined paper. 
- The `try a fountain pen yourself` settings doesn't **show** your current settings. 
- The `try a fountain pen yourself` drawing area doesn't accurately reflect some fountain pen specific effects like sheen, shading and shimmer inks, as well as speed-based shading (Faster strokes in real life lead to more faint lines), as well as a tiny segment of darker ink at the end of a stroke.

## 🤝 Contributing
Pull requests are welcome

## 📄 License
[MIT](https://choosealicense.com/licenses/mit/)
