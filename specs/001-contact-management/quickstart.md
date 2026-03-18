# Developer Quickstart: Contact Management Application

**Phase**: 1 - Design  
**Date**: 2026-03-18  
**Feature**: [spec.md](spec.md) | **Plan**: [plan.md](plan.md) | **Data Model**: [data-model.md](data-model.md)

## Quick Summary

Build a single-page web application (HTML + CSS + JavaScript + jQuery) for managing contacts. No build tools, no server, no databases. Everything runs in the browser with localStorage persistence.

**Tech Stack**:
- Frontend: HTML5, CSS3, JavaScript (ES6+), jQuery 3.x
- Storage: Browser localStorage (no backend)
- Deployment: Static files (just open index.html in browser)

---

## File Structure

```
.
├── index.html              # Main application page
├── style.css               # All styling
├── script.js               # Application logic
├── assets/
│   └── jquery-3.6.4.min.js # jQuery library
└── specs/001-contact-management/
    ├── spec.md             # Feature specification
    ├── plan.md             # Implementation plan (this document's parent)
    ├── research.md         # Technical research
    ├── data-model.md       # Data structure details
    └── quickstart.md       # This file
```

---

## Development Setup (5 minutes)

### 1. Clone & Navigate
```bash
cd contact-app
```

### 2. Build jQuery Asset
```bash
# Option A: Download to assets/
mkdir -p assets
curl -o assets/jquery-3.6.4.min.js https://code.jquery.com/jquery-3.6.4.min.js

# Option B: Copy from CDN (if offline not required)
# (Script tag will fetch from CDN instead)
```

### 3. Start Development Server
```bash
# Option A: Python 3
python3 -m http.server 8000

# Option B: Python 2
python -m SimpleHTTPServer 8000

# Option C: Node.js (with http-server)
npx http-server

# Option D: Just open in browser
# Double-click index.html (works for local files)
```

### 4. Open in Browser
```
http://localhost:8000
# or
file:///path/to/contact-app/index.html
```

---

## Core Modules (script.js)

Organize code into clear functional sections:

### 1. Storage Module
```javascript
const Storage = {
  load() { /* Load contacts from localStorage */ },
  save(contacts) { /* Save contacts to localStorage */ },
  generateId() { /* Generate UUID */ }
}
```

**Key Functions**:
- `load()`: Returns array of contacts from localStorage["contacts"]
- `save(contacts)`: Serializes array to JSON, stores in localStorage
- `generateId()`: Creates UUID v4 using crypto.getRandomValues

### 2. Validation Module
```javascript
const Validation = {
  validateFirstName(value) { /* Checks length, characters */ },
  validateLastName(value) { /* Checks length, characters */ },
  validatePhoneNumber(value) { /* Checks format, length */ },
  validateContact(form) { /* Validates entire form, returns errors object */ }
}
```

**Key Functions**:
- `validateFirstName(value)`: Returns error message if invalid, null if valid
- `validateLastName(value)`: Returns error message if invalid, null if valid
- `validatePhoneNumber(value)`: Returns error message if invalid, null if valid
- `validateContact(form)`: Returns object with field errors or empty if all valid

### 3. UI Module
```javascript
const UI = {
  renderContactList(contacts) { /* Render list of contacts */ },
  renderEmptyState() { /* Show "No contacts" message */ },
  showError(field, message) { /* Display validation error */ },
  clearErrors() { /* Clear all error messages */ },
  clearForm() { /* Clear input fields */ }
}
```

**Key Functions**:
- `renderContactList(contacts)`: Creates HTML list from contact array
- `renderEmptyState()`: Shows friendly message when no contacts
- `showError(fieldName, message)`: Display error under form field
- `clearErrors()`: Remove all error messages from form
- `clearForm()`: Reset all input fields to empty

### 4. Event Handlers
```javascript
const Handlers = {
  onAddContactClick() { /* Form submission handler */ },
  onPageLoad() { /* Initialize app on page load */ }
}
```

**Key Functions**:
- `onAddContactClick(event)`: Validate form → save to storage → refresh UI
- `onPageLoad()`: Load contacts from storage → render list

### 5. App Init
```javascript
$(document).ready(function() {
  Handlers.onPageLoad();
  $('#addContactForm').on('submit', Handlers.onAddContactClick);
});
```

---

## HTML Structure

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Contact Manager</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div class="container">
    <h1>My Contacts</h1>
    
    <!-- Add Contact Form -->
    <form id="addContactForm" class="contact-form">
      <label for="firstName">First Name:</label>
      <input type="text" id="firstName" name="firstName" required>
      <span class="error" id="firstNameError"></span>
      
      <label for="lastName">Last Name:</label>
      <input type="text" id="lastName" name="lastName" required>
      <span class="error" id="lastNameError"></span>
      
      <label for="phoneNumber">Phone Number:</label>
      <input type="tel" id="phoneNumber" name="phoneNumber" required>
      <span class="error" id="phoneNumberError"></span>
      
      <button type="submit">Add Contact</button>
    </form>
    
    <!-- Contact List -->
    <div class="contacts-list-container">
      <h2>All Contacts</h2>
      <message id="emptyState" class="empty-state" style="display: none;">
        No contacts yet. Add your first contact!
      </message>
      <ul id="contactsList" class="contacts-list"></ul>
    </div>
  </div>

  <script src="assets/jquery-3.6.4.min.js"></script>
  <script src="script.js"></script>
</body>
</html>
```

---

## CSS Structure

```css
/* 1. Base Styles */
* { box-sizing: border-box; }
body { font-family: system-ui, sans-serif; }

/* 2. Layout (Mobile-First) */
.container { max-width: 600px; margin: 0 auto; padding: 20px; }

/* 3. Forms */
.contact-form { display: flex; flex-direction: column; gap: 15px; }
label { font-weight: bold; }
input { padding: 10px; font-size: 16px; }
button { padding: 10px 20px; cursor: pointer; }

/* 4. Contacts List */
.contacts-list { list-style: none; padding: 0; }
.contact-item { padding: 15px; border-bottom: 1px solid #ddd; }

/* 5. Error Messages */
.error { color: red; font-size: 14px; }

/* 6. Responsive (Tablet+) */
@media (min-width: 768px) {
  .contact-form { max-width: 400px; }
  .contacts-list { columns: 2; }
}
```

---

## Key Implementation Details

### Add Contact Flow
1. User fills form and clicks "Add Contact"
2. Validate all fields (see data-model.md)
3. If errors: show validation messages, stop
4. If valid:
   - Create contact object with generated id and timestamp
   - Load current contacts from localStorage
   - Append new contact to array
   - Sort by lastName + firstName
   - Save back to localStorage
   - Show success message (optional)
   - Clear form fields
   - Re-render contact list

### View Contacts Flow
1. Page loads
2. Load contacts from localStorage
3. If no contacts: show empty state message
4. If has contacts:
   - Sort by lastName, firstName, createdAt
   - Render each contact as list item
   - Display first name, last name, phone number

---

## Testing Checklist (Manual)

Per constitution: No automated tests. Manual testing only.

**Test User Story 1: Add New Contact**
- [ ] Form appears with three input fields
- [ ] All fields are visible and clickable
- [ ] Can enter data (test "John", "Doe", "555-1234")
- [ ] Submit button captures and saves data
- [ ] Contact appears in list after save
- [ ] Form clears after successful save
- [ ] Validation works: test with empty fields (shows error)
- [ ] Page refresh: contacts still appear (localStorage persists)

**Test User Story 2: View All Contacts**
- [ ] Empty state message shows when no contacts
- [ ] Contacts display in list format
- [ ] Each contact shows first name, last name, phone number
- [ ] Multiple contacts display separately
- [ ] Contacts sorted alphabetically by last name
- [ ] List updates immediately after adding new contact
- [ ] Page refresh: all contacts still visible

**Test Edge Cases**
- [ ] Very long names (50+ chars): should truncate or wrap properly
- [ ] Different phone formats: "555-1234", "(555) 123-4567", "5551234567" all accepted
- [ ] Whitespace: leading/trailing spaces trimmed from names
- [ ] Form rejects empty fields with clear error messages

**Test Responsive Design**
- [ ] Mobile (320px): single column, readable
- [ ] Tablet (768px): readable layout
- [ ] Desktop (1024px+): comfortable spacing

**Test Accessibility**
- [ ] Form labels associated with inputs
- [ ] Tab navigation works (can tab through form fields)
- [ ] Error messages visible to screen readers
- [ ] Color contrast sufficient for readability

---

## Common Tasks

### Clear All Data
```javascript
localStorage.removeItem('contacts');
location.reload();
```

### View Raw Contact Data
```javascript
const contacts = JSON.parse(localStorage.getItem('contacts'));
console.table(contacts);
```

### Add Test Data
```javascript
const testContacts = [
  { id: '1', firstName: 'John', lastName: 'Doe', phoneNumber: '555-1234', createdAt: new Date().toISOString() },
  { id: '2', firstName: 'Jane', lastName: 'Smith', phoneNumber: '555-5678', createdAt: new Date().toISOString() }
];
localStorage.setItem('contacts', JSON.stringify(testContacts));
location.reload();
```

---

## Browser Compatibility

**Tested & Supported**:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

**Requirements**:
- localStorage support
- ES6 JavaScript support
- CSS Flexbox support
- UUID crypto API support

---

## Deployment

### Local File
```bash
# Just open in browser
file:///path/to/contact-app/index.html
```

### HTTP Server (Recommended)
```bash
python3 -m http.server 8000
# Visit: http://localhost:8000
```

### Static Hosting (GitHub Pages, Netlify, etc.)
```bash
# Simply upload index.html, style.css, script.js, assets/jquery-3.6.4.min.js
# Everything is self-contained; no build step required
```

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| "Contacts not saving" | Check browser console for localStorage quota error; verify localStorage is enabled |
| "jQuery not loading" | Check assets/jquery-3.6.4.min.js exists; alternatively use CDN in HTML |
| "Form validation not working" | Check browser console for JavaScript errors; ensure script.js is loaded |
| "Layout broken on mobile" | Check viewport meta tag in HTML; verify CSS media queries applied |

---

## Next Steps for Implementation

See [tasks.md](tasks.md) (generated by `/speckit.tasks`) for detailed implementation tasks.

Key phases:
1. **Setup**: Create HTML, CSS, and script files
2. **Storage**: Implement localStorage load/save functions
3. **Validation**: Implement field validation
4. **UI**: Implement form and list rendering
5. **Handlers**: Wire up event handlers
6. **Testing**: Manual test all user scenarios and edge cases
