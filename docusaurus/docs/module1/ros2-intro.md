
✅ **NO React imports**
✅ **NO component definitions**
✅ **Chatbot appears automatically**

---

# ✅ 4. **Theme: Yellow / Black / White (Cyber Robotics)**

📁 `src/css/custom.css`

```css
:root {
  --ifm-color-primary: #fcee09;
  --ifm-background-color: #0b0b0b;
  --ifm-font-color-base: #ffffff;
  --ifm-navbar-background-color: #000;
  --ifm-footer-background-color: #000;
}

body {
  font-family: Inter, system-ui, sans-serif;
}

/* Headings */
h1, h2, h3 {
  color: #fcee09;
  text-transform: uppercase;
}

/* Chatbot */
.chatbot {
  margin-top: 60px;
  padding: 20px;
  border: 2px solid #fcee09;
  background: #050505;
}

.chatbot input {
  width: 100%;
  padding: 12px;
  background: #000;
  color: #fff;
  border: 1px solid #333;
}

.chatbot button {
  margin-top: 10px;
  width: 100%;
  background: #fcee09;
  color: #000;
  font-weight: bold;
  padding: 10px;
  cursor: pointer;
}

.chatbot-answer {
  margin-top: 15px;
  padding: 15px;
  background: #000;
  border-left: 4px solid #fcee09;
  font-family: monospace;
}

/* Mobile friendly */
@media (max-width: 768px) {
  .chatbot {
    padding: 15px;
  }
}
