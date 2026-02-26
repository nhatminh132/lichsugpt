# 🎨 Visual Guide - LichSuGPT × Kroz

## UI Layout Overview

```
┌─────────────────────────────────────────────────────────┐
│                    Browser Window                       │
│  ┌───────────────────────────────────────────────────┐  │
│  │                                                   │  │
│  │  ┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓  │  │
│  │  ┃ 🌊 LichSuGPT × Kroz                         ┃  │  │
│  │  ┃ Chatbox tìm hiểu luật quốc tế về chủ       ┃  │  │
│  │  ┃ quyền biển đảo                              ┃  │  │
│  │  ┣━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┫  │  │
│  │  ┃ 📋 Câu hỏi gợi ý                      [▼]  ┃  │  │
│  │  ┣━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┫  │  │
│  │  ┃ [Chủ quyền biển đảo được xác lập...]       ┃  │  │
│  │  ┃ [Các vùng biển được phân chia ra sao?]     ┃  │  │
│  │  ┃ [Quyền chủ quyền khác gì chủ quyền?]       ┃  │  │
│  │  ┃ [Giải quyết tranh chấp biển...]            ┃  │  │
│  │  ┃ [Tòa án quốc tế có vai trò gì...]          ┃  │  │
│  │  ┣━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┫  │  │
│  │  ┃                                             ┃  │  │
│  │  ┃    👋 Xin chào!                             ┃  │  │
│  │  ┃    Hãy đặt câu hỏi về luật quốc tế          ┃  │  │
│  │  ┃    liên quan đến chủ quyền biển đảo.       ┃  │  │
│  │  ┃                                             ┃  │  │
│  │  ┃                              ┌────────────┐ ┃  │  │
│  │  ┃                              │ User msg   │ ┃  │  │
│  │  ┃                              │ goes here  │ ┃  │  │
│  │  ┃                              └────────────┘ ┃  │  │
│  │  ┃                                             ┃  │  │
│  │  ┃  ┌────────────┐                             ┃  │  │
│  │  ┃  │ Assistant  │                             ┃  │  │
│  │  ┃  │ response   │                             ┃  │  │
│  │  ┃  │ streams... │                             ┃  │  │
│  │  ┃  └────────────┘                             ┃  │  │
│  │  ┃                                             ┃  │  │
│  │  ┣━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┫  │  │
│  │  ┃ ┌─────────────────────────────┐  [Send]    ┃  │  │
│  │  ┃ │ Type your question here...  │            ┃  │  │
│  │  ┃ └─────────────────────────────┘            ┃  │  │
│  │  ┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛  │  │
│  │                                                   │  │
│  └───────────────────────────────────────────────────┘  │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

---

## Color Scheme

### Background Colors
```
┌─────────────────────────────────────┐
│ Page Background: Gray-900 #111827  │ ← Dark gradient
│                                     │
│  ┌───────────────────────────────┐  │
│  │ Chat Card: Gray-900 #111827   │  ← Main container
│  │ Border: Gray-800 #1f2937      │  │
│  │                               │  │
│  │  User Message: Blue-600       │  ← #2563eb
│  │  Assistant: Gray-800          │  ← #1f2937
│  │                               │  │
│  └───────────────────────────────┘  │
└─────────────────────────────────────┘
```

### Text Colors
- Headers: White (#ffffff)
- Body text: Gray-100 (#f3f4f6)
- Subtle text: Gray-400 (#9ca3af)
- Links/accents: Blue-500 (#3b82f6)

---

## Message Bubble Styles

### User Message (Right)
```
                              ┌──────────────────┐
                              │ Your question    │
                              │ appears here in  │
                              │ blue bubble      │
                              └──────────────────┘
Color: Blue-600 background, white text
Alignment: Right (flex justify-end)
Max width: 80% of container
Rounded corners, padding
```

### Assistant Message (Left)
```
┌──────────────────┐
│ AI response      │
│ appears here in  │
│ gray bubble with │
│ **markdown**     │
│ - Lists          │
│ - Code blocks    │
└──────────────────┘

Color: Gray-800 background, gray-100 text
Alignment: Left (flex justify-start)
Max width: 80% of container
Border: Gray-700
Markdown rendering enabled
```

---

## Streaming States

### 1. Initial State (Empty Chat)
```
┏━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃ 👋 Xin chào!              ┃
┃ Hãy đặt câu hỏi về luật   ┃
┃ quốc tế liên quan đến     ┃
┃ chủ quyền biển đảo.       ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━┛

[Input enabled, Send button ready]
```

### 2. User Sends Message
```
                    ┌───────────────┐
                    │ What is EEZ?  │
                    └───────────────┘

[Input disabled, Send → Stop button]
```

### 3. Waiting for First Token
```
┌───────────────┐
│ ● ● ●         │  ← Bouncing dots animation
└───────────────┘

[Typing indicator active]
```

### 4. Streaming Response
```
┌─────────────────────────────┐
│ EEZ (Exclusive Economic     │
│ Zone) is a sea zone         │
│ prescribed by the United... │  ← Text appears
└─────────────────────────────┘   token by token

[Stop button visible, auto-scrolling]
```

### 5. Complete Response
```
┌─────────────────────────────┐
│ **EEZ** (Exclusive Economic │
│ Zone) is a sea zone:        │
│                             │
│ 1. Extends up to 200 NM     │
│ 2. Sovereign rights for...  │
│ 3. Subject to UNCLOS        │
└─────────────────────────────┘

[Input re-enabled, Send button ready]
```

---

## Button States

### Send Button
```
Normal:     [ Send ]  ← Blue-600, enabled
Disabled:   [ Send ]  ← Gray-700, cursor not-allowed
Hover:      [ Send ]  ← Blue-700, pointer cursor
```

### Stop Button (During Streaming)
```
Active:     [ ⬛ Stop ]  ← Red-600, enabled
Hover:      [ ⬛ Stop ]  ← Red-700, pointer cursor
```

### Suggested Question Chips
```
Normal:     [ Question text... ]  ← Gray-800
Hover:      [ Question text... ]  ← Gray-700
Disabled:   [ Question text... ]  ← Gray-800, opacity-50
```

---

## Demo Panel States

### Collapsed
```
┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃ 📋 Câu hỏi gợi ý        [▶] ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛
```

### Expanded
```
┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃ 📋 Câu hỏi gợi ý        [▼] ┃
┣━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┫
┃ [Chủ quyền biển đảo...]     ┃
┃ [Các vùng biển...]          ┃
┃ [Quyền chủ quyền...]        ┃
┃ [Giải quyết tranh chấp...]  ┃
┃ [Tòa án quốc tế...]         ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛
```

---

## Markdown Rendering Examples

### Headers
```
Input:  # Main Heading
Output: Main Heading  ← text-xl, font-bold

Input:  ## Subheading
Output: Subheading   ← text-lg, font-bold
```

### Lists
```
Input:
- Item 1
- Item 2
- Item 3

Output:
• Item 1
• Item 2
• Item 3
  ↑ Proper bullets, spacing
```

### Code Blocks
```
Input:
```javascript
const example = "code";
```

Output:
┌──────────────────────────┐
│ const example = "code";  │ ← Dark background
│                     [Copy]│ ← Copy button
└──────────────────────────┘
```

### Inline Code
```
Input:  Use `UNCLOS` for maritime law
Output: Use UNCLOS for maritime law
             ↑ gray background
```

---

## Animations

### Fade In (Messages)
```
Keyframes:
0%   → opacity: 0, translateY(10px)
100% → opacity: 1, translateY(0)

Duration: 0.3s
Easing: ease-out
```

### Bounce (Typing Dots)
```
Dot 1: bounce (0s delay)
Dot 2: bounce (0.2s delay)
Dot 3: bounce (0.4s delay)

Creates wave effect: ● ○ ○ → ○ ● ○ → ○ ○ ●
```

### Smooth Scroll
```
Behavior: smooth
Target: messagesEndRef
Trigger: New message added
```

---

## Responsive Breakpoints

### Desktop (>900px)
```
┌──────────────────────────────────────┐
│         Max 900px centered           │
│  ┌────────────────────────────────┐  │
│  │     Chat Card                  │  │
│  └────────────────────────────────┘  │
└──────────────────────────────────────┘
```

### Tablet (600px - 900px)
```
┌─────────────────────────────┐
│  Chat Card (with margins)   │
│  ┌───────────────────────┐  │
│  │                       │  │
│  └───────────────────────┘  │
└─────────────────────────────┘
```

### Mobile (<600px)
```
┌──────────────────┐
│ Chat Card (full  │
│ width, padding)  │
│ ┌──────────────┐ │
│ │              │ │
│ └──────────────┘ │
└──────────────────┘
```

---

## Scrollbar Styling

### Custom Scrollbar
```
Track:  Gray-900 ████████████
Thumb:  Gray-500 ███░░░░░░░░░
Hover:  Gray-400 ███░░░░░░░░░

Width: 8px
Rounded corners
```

---

## Typography

### Font Family
```
Primary: Inter (loaded from Google Fonts)
Fallback: system-ui, sans-serif
```

### Font Sizes
```
H1 (Title):      text-2xl (24px)
H2 (Subtitle):   text-sm (14px)
Body:            text-base (16px)
Small:           text-sm (14px)
Tiny:            text-xs (12px)
```

---

## Spacing System

```
Padding (Chat Card):
  Top:    24px
  Right:  24px
  Bottom: 24px
  Left:   24px

Message Spacing:
  Between: 16px (mb-4)
  Internal: 12px (px-4 py-3)

Input Area:
  Padding: 16px
  Gap between textarea and button: 8px
```

---

## Interactive States

### Hover Effects
```
Buttons:       Background darkens
Chips:         Background lightens
Links:         Underline appears
Code copy:     Button appears
```

### Focus States
```
Input/Textarea: Blue ring (ring-2 ring-blue-500)
Buttons:        Blue ring
Links:          Blue ring
```

### Disabled States
```
Opacity: 0.5
Cursor: not-allowed
Hover effects: Disabled
```

---

## Error States

### Domain Guardrail Refusal
```
┌─────────────────────────────────────┐
│ Chatbox này chỉ hỗ trợ tìm hiểu     │
│ luật quốc tế về chủ quyền biển đảo. │
└─────────────────────────────────────┘

Style: Same as assistant message
No streaming indicator
Immediate response
```

### Connection Error
```
┌─────────────────────────────────────┐
│ Hệ thống đang gặp lỗi kết nối.      │
│ Vui lòng thử lại sau.               │
└─────────────────────────────────────┘

Style: Same as assistant message
User-friendly Vietnamese message
No technical details exposed
```

---

## Flow Diagram

```
User Input
    ↓
[Enter pressed or Send clicked]
    ↓
Disable input
    ↓
Show user message (right)
    ↓
Show typing indicator
    ↓
API: Check keywords → [FAIL] → Show refusal → Re-enable
    ↓ [PASS]
Call Groq API
    ↓
Stream tokens → Update message in real-time
    ↓
Auto-scroll to bottom
    ↓
Stream complete → Re-enable input
```

---

## Code Block Copy Feature

```
┌──────────────────────────────────┐
│ const code = "example";     [Copy]│ ← Hover shows button
└──────────────────────────────────┘
         ↓ Click
┌──────────────────────────────────┐
│ const code = "example"; [✓ Copied]│ ← Success feedback
└──────────────────────────────────┘
         ↓ 2 seconds
┌──────────────────────────────────┐
│ const code = "example";      [Copy]│ ← Reset
└──────────────────────────────────┘
```

---

## Accessibility Features

- ✅ Semantic HTML elements
- ✅ Keyboard navigation (Tab, Enter)
- ✅ Focus indicators (blue rings)
- ✅ High contrast colors
- ✅ Readable font sizes (16px base)
- ✅ Clear visual hierarchy
- ✅ Screen reader friendly

---

**This visual guide shows all UI states and interactions in the LichSuGPT × Kroz chatbot!**
