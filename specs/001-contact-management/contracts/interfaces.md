# Contracts: Contact Management Application

**Phase**: 1 - Design  
**Date**: 2026-03-18

## Overview

This document defines the interface contracts for the Contact Management Application. Since this is a frontend-only, single-page web application (no backend API), contracts define:

1. **JavaScript Module Interfaces** - Function signatures and behaviors
2. **localStorage Data Format** - Serialization contract for persistence
3. **DOM/UI Contracts** - HTML structure and CSS classes

---

## 1. JavaScript Module Interfaces

### 1.1 Storage Module Interface

**Purpose**: Handle all interactions with localStorage for contacts persistence

**Functions**:

#### `Storage.load() → Array<Contact>`
Loads all saved contacts from localStorage.

**Signature**:
```javascript
Storage.load() : Array<Contact>
```

**Returns**:
- `Array<Contact>`: Array of contact objects, sorted by lastName + firstName
- `[]` (empty array): If no contacts exist or localStorage is empty

**Behavior**:
- Reads key `"contacts"` from localStorage
- Parses JSON string to JavaScript array
- Returns empty array if parsing fails (corrupted data)
- Always returns sorted array per data-model.md

**Example**:
```javascript
const contacts = Storage.load();
// Returns: [
//   { id: '550e...', firstName: 'John', lastName: 'Doe', phoneNumber: '555-1234', createdAt: '2026-03-18T...' },
//   { id: '660e...', firstName: 'Jane', lastName: 'Smith', phoneNumber: '(555) 987-6543', createdAt: '2026-03-18T...' }
// ]
```

---

#### `Storage.save(contacts) → void`
Saves contacts array to localStorage.

**Signature**:
```javascript
Storage.save(contacts : Array<Contact>) : void
```

**Parameters**:
- `contacts`: Array of Contact objects to persist

**Behavior**:
- Serializes contacts array to JSON
- Stores in localStorage["contacts"]
- Throws error if storage quota exceeded (for error handling)
- Assumes input is valid (validation done elsewhere)

**Example**:
```javascript
const contacts = [
  { id: '550e...', firstName: 'John', lastName: 'Doe', phoneNumber: '555-1234', createdAt: '2026-03-18T...' }
];
Storage.save(contacts); // Returns undefined; data now in localStorage
```

---

#### `Storage.generateId() → string`
Generates a unique identifier for a new contact.

**Signature**:
```javascript
Storage.generateId() : string
```

**Returns**:
- UUID v4 string (e.g., "550e8400-e29b-41d4-a716-446655440000")

**Behavior**:
- Uses JavaScript crypto.getRandomValues() for UUID generation
- Returns format: `xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx`

---

### 1.2 Validation Module Interface

**Purpose**: Validate contact form input before saving.

**Functions**:

#### `Validation.validateFirstName(value) → null | string`
Validates first name field.

**Signature**:
```javascript
Validation.validateFirstName(value : string) : null | string
```

**Returns**:
- `null`: If value is valid
- `string`: Error message if validation fails

**Validation Rules**:
- NOT empty (after trim)
- 1-50 characters
- Only: letters, spaces, hyphens, apostrophes
- No digits or special characters

**Error Messages**:
- "First name is required"
- "First name must be 1-50 characters"
- "First name can only contain letters, spaces, hyphens, and apostrophes"

**Example**:
```javascript
Validation.validateFirstName("John") // Returns: null (valid)
Validation.validateFirstName("") // Returns: "First name is required"
Validation.validateFirstName("123") // Returns: "First name can only contain letters..."
```

---

#### `Validation.validateLastName(value) → null | string`
Validates last name field. Same rules as `validateFirstName`.

**Signature**:
```javascript
Validation.validateLastName(value : string) : null | string
```

---

#### `Validation.validatePhoneNumber(value) → null | string`
Validates phone number field.

**Signature**:
```javascript
Validation.validatePhoneNumber(value : string) : null | string
```

**Returns**:
- `null`: If value is valid
- `string`: Error message if validation fails

**Validation Rules**:
- NOT empty (after trim)
- 7-20 characters
- Only: digits, spaces, hyphens (-), parentheses (), plus (+)
- At least 7 digits when non-digit characters removed

**Error Messages**:
- "Phone number is required"
- "Phone number must be 7-20 characters"
- "Phone number can only contain digits, spaces, dashes, parentheses, and plus signs"

**Example**:
```javascript
Validation.validatePhoneNumber("555-1234") // Returns: null (valid)
Validation.validatePhoneNumber("(555) 123-4567") // Returns: null (valid)
Validation.validatePhoneNumber("5551234567") // Returns: null (valid)
Validation.validatePhoneNumber("") // Returns: "Phone number is required"
Validation.validatePhoneNumber("123") // Returns: "Phone number must be 7-20 characters"
```

---

#### `Validation.validateContact(form) → Object`
Validates entire form, returning all errors.

**Signature**:
```javascript
Validation.validateContact(form : HTMLFormElement) : { firstName?: string, lastName?: string, phoneNumber?: string }
```

**Returns**:
- `{}` (empty object): If all fields are valid
- `{ fieldName: "error message", ... }`: If any fields are invalid

**Behavior**:
- Validates all three fields
- Returns object with only fields that have errors
- Used to show/hide error messages

**Example**:
```javascript
const errors = Validation.validateContact(document.getElementById('addContactForm'));
// Returns: {} (all valid)
// Or: { firstName: "First name is required" } (has error)
```

---

### 1.3 UI Module Interface

**Purpose**: Render HTML and update DOM based on data.

**Functions**:

#### `UI.renderContactList(contacts) → void`
Renders contacts array as HTML list.

**Signature**:
```javascript
UI.renderContactList(contacts : Array<Contact>) : void
```

**Parameters**:
- `contacts`: Array of Contact objects to display

**Behavior**:
- Clears previous list content
- If contacts is empty: show empty state message, return
- If contacts has items:
  - Creates `<ul>` with class="contacts-list"
  - For each contact, appends `<li>` with:
    - Data attributes: data-id, data-firstname, data-lastname, data-phone
    - Content: "{firstName} {lastName} - {phoneNumber}"
    - CSS class: "contact-item"
  - Inserts list into DOM element with id="contactsList"

**HTML Output**:
```html
<ul class="contacts-list">
  <li class="contact-item" data-id="550e..." data-firstname="John" data-lastname="Doe" data-phone="555-1234">
    John Doe - 555-1234
  </li>
  <li class="contact-item" data-id="660e..." data-firstname="Jane" data-lastname="Smith" data-phone="(555) 987-6543">
    Jane Smith - (555) 987-6543
  </li>
</ul>
```

---

#### `UI.renderEmptyState() → void`
Shows "no contacts" message.

**Signature**:
```javascript
UI.renderEmptyState() : void
```

**Behavior**:
- Shows element with id="emptyState"
- Hides element with id="contactsList"
- Message: "No contacts yet. Add your first contact!"

---

#### `UI.showError(fieldName, message) → void`
Displays validation error for a form field.

**Signature**:
```javascript
UI.showError(fieldName : string, message : string) : void
```

**Parameters**:
- `fieldName`: "firstName" | "lastName" | "phoneNumber"
- `message`: Error message to display

**Behavior**:
- Appends "-Error" to fieldName to find error element
- Sets element text content to message
- Shows element (sets display or removes hidden class)
- CSS class: "error" (color: red)

**HTML Target**:
```html
<span class="error" id="firstNameError"></span>
```

---

#### `UI.clearErrors() → void`
Clears all validation error messages.

**Signature**:
```javascript
UI.clearErrors() : void
```

**Behavior**:
- Finds all elements with class="error"
- Sets text content to empty string ""
- Hides elements (sets display: none)

---

#### `UI.clearForm() → void`
Clears all form input fields.

**Signature**:
```javascript
UI.clearForm() : void
```

**Behavior**:
- Finds form with id="addContactForm"
- Resets all input fields to empty
- Clears any previous error messages

---

### 1.4 Event Handlers Module Interface

**Purpose**: Handle user interactions and coordinate between modules.

**Functions**:

#### `Handlers.onPageLoad() → void`
Initializes application on page load.

**Signature**:
```javascript
Handlers.onPageLoad() : void
```

**Behavior**:
- Loads contacts from Storage
- Calls UI.renderContactList() or UI.renderEmptyState()
- Wires up form event listeners

---

#### `Handlers.onAddContactClick(event) → void`
Handles "Add Contact" form submission.

**Signature**:
```javascript
Handlers.onAddContactClick(event : Event) : void
```

**Parameters**:
- `event`: Form submit event

**Behavior**:
1. Prevent default form submission: `event.preventDefault()`
2. Clear previous errors: `UI.clearErrors()`
3. Get form data from DOM inputs
4. Validate: `Validation.validateContact(form)`
5. If errors:
   - Loop errors object
   - Call `UI.showError()` for each error
   - Return (stop)
6. If valid:
   - Create contact object:
     - id: `Storage.generateId()`
     - firstName, lastName, phoneNumber: from form
     - createdAt: `new Date().toISOString()`
   - Load current contacts: `Storage.load()`
   - Append new contact to array
   - Sort array by lastName, firstName
   - Save: `Storage.save(contacts)`
   - Clear form: `UI.clearForm()`
   - Re-render: `UI.renderContactList(contacts)`
   - Show success message (optional)

---

## 2. localStorage Data Contract

### Key Name
`"contacts"`

### Value Format
JSON serialized array of Contact objects.

**Type Definition**:
```javascript
type Contact = {
  id: string;              // UUID v4
  firstName: string;       // 1-50 chars, letters/spaces/hyphens/apostrophes
  lastName: string;        // 1-50 chars, letters/spaces/hyphens/apostrophes
  phoneNumber: string;     // 7-20 chars, digits/spaces/dashes/parens
  createdAt: string;       // ISO 8601 timestamp
}

type StoredData = Array<Contact>
```

**Example JSON**:
```json
[
  {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "firstName": "John",
    "lastName": "Doe",
    "phoneNumber": "555-123-4567",
    "createdAt": "2026-03-18T10:30:45.123Z"
  },
  {
    "id": "660e8400-e29b-41d4-a716-446655440001",
    "firstName": "Jane",
    "lastName": "Smith",
    "phoneNumber": "(555) 987-6543",
    "createdAt": "2026-03-18T11:00:00.000Z"
  }
]
```

### Persistence
- Persists across browser sessions
- Cleared if user clears browser data/cache
- No automatic backup or sync

---

## 3. DOM/HTML Structure Contract

### Form Element
```html
<form id="addContactForm" class="contact-form">
  <label for="firstName">First Name:</label>
  <input type="text" id="firstName" name="firstName">
  <span class="error" id="firstNameError"></span>
  
  <label for="lastName">Last Name:</label>
  <input type="text" id="lastName" name="lastName">
  <span class="error" id="lastNameError"></span>
  
  <label for="phoneNumber">Phone Number:</label>
  <input type="tel" id="phoneNumber" name="phoneNumber">
  <span class="error" id="phoneNumberError"></span>
  
  <button type="submit">Add Contact</button>
</form>
```

### List Container
```html
<div class="contacts-list-container">
  <h2>All Contacts</h2>
  <message id="emptyState">No contacts yet. Add your first contact!</message>
  <ul id="contactsList" class="contacts-list"></ul>
</div>
```

### CSS Classes
- `.contact-form`: Form wrapper
- `.contact-item`: Individual contact in list
- `.contacts-list`: List container
- `.error`: Validation error spans (color: red)
- `.empty-state`: Empty state message (display: none by default)

---

## 4. Module Initialization Contract

**On Page Load** ($(document).ready):
```javascript
$(document).ready(function() {
  // 1. Load and render contacts
  Handlers.onPageLoad();
  
  // 2. Wire up form submission
  $('#addContactForm').on('submit', Handlers.onAddContactClick);
});
```

---

## 5. Error Handling Contract

### Storage Errors
```javascript
try {
  Storage.load();
} catch (error) {
  console.error("Storage error:", error);
  // Show user message: "Unable to load contacts. Try refreshing."
  return [];
}
```

### localStorage Quota
```javascript
try {
  Storage.save(contacts);
} catch (error) {
  if (error.name === 'QuotaExceededError') {
    console.error("Storage full");
    // Show user message: "Contact storage is full. Please delete some contacts."
  }
}
```

---

## 6. Testing/Verification Contract

### Module Contract Verification
Each module should be testable independently:

1. **Storage**: 
   - Create contact → save → load → verify
   - Clear data → load → get empty array
   
2. **Validation**:
   - Valid input → returns null
   - Empty input → returns error
   - Invalid characters → returns error
   
3. **UI**:
   - Multiple contacts → renders list
   - No contacts → renders empty state
   - Clear form → all fields empty
   
4. **Handlers**:
   - Submit valid form → contact added
   - Submit invalid form → errors shown
   - Page load → contacts rendered

---

## Document Version
**v1.0.0** - Created 2026-03-18
