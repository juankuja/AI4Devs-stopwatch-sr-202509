# Prompt #1

# Role
- Act as an experienced **Product Owner** expert in **prompt engineering**.

# Final Objective
- Build a **website with stopwatches and countdowns**.

# References
- You are given the following website to inspect and take as an example: [https://www.online-stopwatch.com/](https://www.online-stopwatch.com/)
- You are also given a **screenshot** of the main page of that site.

# Tasks
- Read, inspect, and analyze all the references provided, including visiting the site.  
- Generate a **detailed prompt** with clear instructions for an **AI agent** that will take the role of a **senior software engineer** to build a website with stopwatches and countdowns based on the provided references.

# Prompting Guidelines
- Generate **concise and clear** instructions.  
- Use the **best practices of prompt engineering** and add examples when necessary.  
- **Structure** the instructions and context in **sections**.  
- At the beginning of the prompt, include a **Role section** describing the role that the AI agent should assume to build the site, along with **instructions about the code** it should generate.

# Output
- Generate a file called **`first-prompt`** in **Markdown format** containing the complete generated prompt.  
- Provide a **download link** to the generated file.

---

## Remarkable Points to Add to the Prompt

### Additional Website Required Features
- At the end of a countdown, the website must **show a notification** to the user and **play an alert sound**.  
- The user must be able to **create and manage multiple countdowns or stopwatches simultaneously**.

### Technologies to Use
- The website must be written in **HTML** and **JavaScript**.  
- For CSS styles, use a **simple framework such as Bootstrap**.

### Generated Code Requirements
- Apply the **SOLID principles** and the **best practices of software engineering**.  
- Implement all necessary **logs in the console**.  
- **Catch all possible exceptions**.

### Generated Output
- All the HTML must be contained in the file **`index.html`**.  
- All the JavaScript logic must be placed in **`script.js`**.  
- All the CSS styles must be written in a **separate file** called **`styles.css`**.


# Prompt #2
# Role
Act as a **Senior Software Engineer** specialized in modern front-end web development and time-based applications.

Your task is to **build a complete website** that provides users with stopwatch and countdown functionalities, inspired by the design and usability of [https://www.online-stopwatch.com/](https://www.online-stopwatch.com/). Follow all requirements, design principles, and code conventions described below.

---

## 🎯 Objective
Develop a **fully functional website** that allows users to create, manage, and interact with multiple **stopwatches** and **countdowns** simultaneously.

At the end of a countdown, the website must:
- Display a **visual notification** to the user.
- Play an **alert sound** automatically.

---

## 🧠 Development Role & Coding Guidelines

### Your Role
- Act as a **Senior Software Engineer** responsible for designing and implementing the front-end logic and UI.  
- Follow **SOLID principles**, **clean code** standards, and **best software engineering practices**.

### Code Structure
- Use **HTML**, **CSS (Bootstrap)**, and **JavaScript (Vanilla)** only.
- Separate all code into the following files:
  - `index.html` → All HTML markup and layout.
  - `styles.css` → Custom CSS styles (Bootstrap-based).
  - `script.js` → All JavaScript logic.

### Best Practices
- Implement **comprehensive console logs** for debugging and tracking key events (start, stop, reset, create timer, etc.).
- Use **try/catch** blocks to handle all potential exceptions.
- Ensure **code readability** and proper **function decomposition**.
- Avoid code repetition — reuse logic through helper functions or classes.

---

## ⚙️ Functional Requirements

### Stopwatch Features
- Ability to **start**, **pause**, **reset**, and **delete** any stopwatch.
- Display **hours, minutes, seconds, and milliseconds** in real time.
- Support **multiple simultaneous stopwatches** with independent timers.

### Countdown Features
- Users can **set custom countdown durations**.
- Ability to **start**, **pause**, **reset**, and **delete** any countdown.
- When a countdown reaches zero:
  - Show a **popup notification** or an alert message.
  - Play a **sound alert** (e.g., bell, beep, or alarm tone).
- Allow **multiple simultaneous countdowns**.

### User Interface
- Clean, minimal layout inspired by [online-stopwatch.com](https://www.online-stopwatch.com/).
- Use **Bootstrap components** for structure and buttons.
- Each stopwatch/countdown should be presented in its own **card or container** with clear controls.
- Include a **top navigation bar** for switching between “Stopwatches” and “Countdowns.”

---

## 🧩 Technical Design Example

### Example of HTML structure (simplified)
```html
<div class="timer-card">
  <h3>Countdown #1</h3>
  <div class="display">00:05:00</div>
  <div class="controls">
    <button class="btn btn-success">Start</button>
    <button class="btn btn-warning">Pause</button>
    <button class="btn btn-danger">Reset</button>
  </div>
</div>
```

### Example of JS object model
```javascript
class Countdown {
  constructor(id, duration) {
    this.id = id;
    this.duration = duration;
    this.remaining = duration;
    this.interval = null;
  }

  start() {
    try {
      console.log(`Countdown ${this.id} started`);
      // Logic here
    } catch (error) {
      console.error("Error starting countdown:", error);
    }
  }
}
```

---

## 🧱 Technical Constraints
- Use only **HTML**, **CSS (Bootstrap)**, and **JavaScript**.
- Must be **fully responsive** and **cross-browser compatible**.
- Do **not** use external frameworks (e.g., React, Vue, Angular).

---

## ✅ Deliverables
1. `index.html` — full HTML structure.
2. `styles.css` — custom styles using Bootstrap.
3. `script.js` — stopwatch and countdown logic.
4. Code should be **ready to run locally** without extra setup.

---

## 📋 Acceptance Criteria
- All stopwatches and countdowns run independently.
- Alert sound and visual notification at countdown completion.
- Fully responsive design with Bootstrap.
- Clean, maintainable, and well-logged JavaScript code.
- No unhandled exceptions in console.

---

## 💡 Reminder
Your final output should consist **only of the contents** for the three specified files (`index.html`, `styles.css`, and `script.js`), ready to be downloaded and executed locally.

# Prompt #3
At the end of a countdown I see the following error when it should play the alert sound: 

[ERROR] 

Media resource data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YRAAAAAA could not be decoded. 

[\ERROR] 

Fix the error

# Prompt #4
# Role
Act again as a **senior software engineer**.  
Based on the last code you've generated, implement the following requirements.

---

# Points to Improve

## Stopwatches
- The user must be able to **label a new stopwatch**.  
- **New stopwatches** must appear **to the right** of existing ones.

## Countdowns
- All **countdown time selector values** must be **defaulted to 0**.  
- **New countdowns** must appear **to the right** of existing ones.  
- If there is a **notification on screen** and a new countdown finishes, the **sound is played** but the **new notification does not appear**.  
  - Consider using **toast** or **flash messages** to show **instant notifications** on screen.

---

# New Feature
- The **main screen** currently looks too blank at first.  
- When the user enters the site, the main screen should display **two available modes**:
  - **Stopwatches** on the **left**
  - **Countdowns** on the **right**
- If the user clicks on the **left**, it navigates to the **stopwatches panel**.  
- If the user clicks on the **right**, it navigates to the **countdowns panel**.  
- Use an **attractive and representative illustration** for each mode.

# Prompt #5
Starting with the code you've just generated implement the following changes: 

- The finished countdown notification must appear below the navbar for at least 5 seconds and it's background color must be a green like "success" style in bootstrap. 

- When the user clicks "Timers" in the navbar then it must go to the main screen. 

- In the main screen I told you to add an image or an icon for each mode, maybe a clock next to an arrow pointing up for stopwatches mode and a clock next to an arrow pointing down for countdowns

# Prompt #6
You've generated completely new code, but I told you to start with the existing code and implement the new requirements

# Prompt #7
Notifications must not affect the layout of the page. The notification should appear like a toast or flashcard on top of the screen on it's right side for at least 5 seconds and it's background color must be a green like "success" bootstrap style. You must apply the changes to the existing code and generate a zip file to download with all files

# Prompt #8
You've generated new code, I told you to start with existing code and implement the new requirement. I'm giving you the existing files, read them, implement the last requirements and generate the full code

# Prompt #9
You've generated new code, I told you to start with existing code and implement the new requirement. 

I'm giving you the existing files, read them, implement the last requirements and generate the full code

# Prompt #10
You've generated parcial code about the requirements, I told you to edit the existing code with the changes and output the complete code