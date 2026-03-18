---
description: "Task list for Contact Management Application implementation"
---

# Tasks: Contact Management Application

**Input**: Design documents from `specs/001-contact-management/`
**Prerequisites**: spec.md, plan.md, research.md, data-model.md, contracts/interfaces.md

**Organization**: Tasks are grouped by user story to enable independent implementation and manual testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2)
- Include exact file paths in descriptions

---

## Phase 1: Setup (Project Initialization)

**Purpose**: Create project file structure and download dependencies

- [ ] T001 Create project directory structure (index.html, style.css, script.js, assets/)
- [ ] T002 [P] Download jQuery 3.6.4 to assets/jquery-3.6.4.min.js or verify CDN availability
- [ ] T003 [P] Create README.md with project overview and deployment instructions

---

## Phase 2: Foundational Infrastructure

**Purpose**: Create HTML structure and basic CSS styling - required before user story implementation

**⚠️ CRITICAL**: Must complete before US1/US2 work begins

- [x] T004 Create HTML structure in index.html with form and list container
- [x] T005 [P] Create basic CSS in style.css with mobile-first responsive design (320px, 768px, 1024px breakpoints)
- [x] T006 [P] Create script.js with IIFE wrapper and module namespace (Storage, Validation, UI, Handlers)
- [x] T007 Setup jQuery initialization: $(document).ready() with page load handler and form submit listener
- [x] T008 Verify HTML structure renders correctly in browser (accessibility check: semantic tags, labels)

**Checkpoint**: Foundation ready - form and list containers visible in browser

---

## Phase 3: Storage Module - Foundation (US1 + US2)

**Goal**: Implement localStorage persistence layer for both add and view features
/
**Independent Test**: Can add contact to form, save to localStorage, refresh page, and contact still visible

### Implementation for Storage Module

- [x] T009 [P] [US1] Implement Storage.generateId() function to create UUID v4 in script.js
  - Use crypto.getRandomValues() for unique ID generation
  - Format: "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx"

- [x] T010 [P] [US2] Implement Storage.load() function to read contacts from localStorage in script.js
  - Get JSON string from localStorage["contacts"]
  - Parse to JavaScript array
  - Include error handling: try-catch for corrupted data
  - Return empty array if no data exists
  - Sort by lastName, firstName, createdAt

- [x] T011 [US1] Implement Storage.save(contacts) function to persist contacts in script.js
  - Serialize contacts array to JSON
  - Store in localStorage["contacts"]
  - Include quota exceeded error handling

**Checkpoint**: Storage module complete - can save and load contacts via localStorage

---

## Phase 4: Validation Module (US1)

**Goal**: Implement form field validation for add contact form

**Independent Test**: Form rejects empty fields with error messages; accepts valid data

### Implementation for Validation Module

- [x] T012 [P] [US1] Implement Validation.validateFirstName(value) in script.js
  - Check: not empty (after trim)
  - Check: 1-50 characters
  - Check: only letters, spaces, hyphens, apostrophes (no digits)
  - Return null if valid, error message string if invalid

- [x] T013 [P] [US1] Implement Validation.validateLastName(value) in script.js
  - Same rules as validateFirstName

- [x] T014 [P] [US1] Implement Validation.validatePhoneNumber(value) in script.js
  - Check: not empty (after trim)
  - Check: 7-20 characters
  - Check: only digits, spaces, dashes, parentheses, plus sign
  - Check: at least 7 digits when non-digit chars removed
  - Return null if valid, error message string if invalid

- [x] T015 [US1] Implement Validation.validateContact(form) in script.js
  - Call validate functions for all three fields
  - Return empty object {} if all valid
  - Return object with field errors if any invalid (e.g., {firstName: "error message"})

**Checkpoint**: Validation module complete - form validation works

---

## Phase 5: UI Module (US1 + US2)

**Goal**: Implement DOM rendering functions for both add contact form and contact list display

**Independent Test**: Can render empty state, add contact, and see it in updated list

### Implementation for UI Module (List Display - US2)

- [x] T016 [P] [US2] Implement UI.renderContactList(contacts) in script.js
  - Clear previous list content
  - If contacts array empty: call renderEmptyState and return
  - If contacts has items:
    - Create `<ul class="contacts-list">`
    - For each contact, append `<li class="contact-item">` with:
      - Data attributes: data-id (contact id)
      - Content: `{firstName} {lastName} - {phoneNumber}`
      - Proper spacing/formatting
    - Insert into DOM element with id="contactsList"

- [x] T017 [US2] Implement UI.renderEmptyState() in script.js
  - Show element with id="emptyState"
  - Hide element with id="contactsList"
  - Display message: "No contacts yet. Add your first contact!"

### Implementation for UI Module (Form Errors - US1)

- [x] T018 [P] [US1] Implement UI.showError(fieldName, message) in script.js
  - Find error span element: id="{fieldName}Error"
  - Set text content to error message
  - Show element (set display or remove hidden class)
  - CSS class: "error" (color: red)

- [x] T019 [P] [US1] Implement UI.clearErrors() in script.js
  - Find all elements with class="error"
  - Set text content to empty ""
  - Hide elements (set display: none)

- [x] T020 [P] [US1] Implement UI.clearForm() in script.js
  - Get form with id="addContactForm"
  - Reset all input fields to empty
  - Clear error messages

**Checkpoint**: UI module complete - can render lists and show/clear errors

---

## Phase 6: Event Handlers - Add Contact (US1)

**Goal**: Implement form submission handler to create and save new contacts

**Independent Test**: Fill form → click Add Contact → contact saved and appears in list → form clears

### Implementation for Event Handlers (US1)

- [x] T021 [US1] Implement Handlers.onPageLoad() in script.js
  - Load contacts: Storage.load()
  - Render: UI.renderContactList() or UI.renderEmptyState()
  - Wire up form submit listener

- [x] T022 [US1] Implement Handlers.onAddContactClick(event) in script.js (form submission)
  - event.preventDefault() to stop form reload
  - UI.clearErrors() to reset previous messages
  - Get form input values: firstName, lastName, phoneNumber
  - Validate: Validation.validateContact(form)
  - If errors:
    - Loop through errors object
    - Call UI.showError(field, message) for each
    - Return (stop processing)
  - If valid:
    - Create contact object:
      - id: Storage.generateId()
      - firstName, lastName, phoneNumber: trim values
      - createdAt: new Date().toISOString()
    - Load current contacts: Storage.load()
    - Append new contact to array
    - Sort by lastName, firstName (implement or use built-in sort)
    - Save: Storage.save(contacts)
    - UI.clearForm() to reset inputs
    - UI.renderContactList(contacts) to update display
    - Show success message (optional, brief toast/alert)

- [x] T023 [P] [US1] Wire up jQuery event listeners in $(document).ready():
  - Call Handlers.onPageLoad()
  - Bind form submit: $('#addContactForm').on('submit', Handlers.onAddContactClick)

**Checkpoint**: US1 complete - can add contacts and see them in list

---

## Phase 7: User Story 2 - View All Contacts (US2)

**Goal**: Ensure contact list displays correctly on page load and after adding

**Independent Test**: Page load shows no contacts → add contact → list immediately shows new contact

### Integration for User Story 2

- [x] T024 [US2] Test list display on page load:
  - Open browser, verify form and "No contacts yet" message visible
  - No errors in console

- [x] T025 [US2] Test list updates after adding contact:
  - Add contact via form
  - Verify contact appears in list immediately
  - Verify format: "FirstName LastName - PhoneNumber"

- [x] T026 [US2] Test list sorting:
  - Add multiple contacts in random order
  - Verify list displays alphabetically by lastName, then firstName
  - Example: "Doe, Jane" before "Doe, John" before "Smith, Alice"

- [x] T027 [US2] Test empty state message:
  - Clear localStorage manually: localStorage.removeItem('contacts')
  - Refresh page
  - Verify "No contacts yet" message appears
  - Verify contact list is hidden

**Checkpoint**: US1 + US2 complete - add and view features fully functional

---

## Phase 8: Polish & Accessibility

**Purpose**: Ensure quality, responsiveness, and accessibility

- [x] T028 [P] CSS Responsiveness verification:
  - Mobile (320px): Form and list single-column, readable font size
  - Tablet (768px): Comfortable spacing, proper layout
  - Desktop (1024px+): proper max-width and centering

- [x] T029 [P] Accessibility verification:
  - All form inputs have associated `<label>` elements
  - Tab navigation works through form fields
  - Error messages visible to screen readers
  - Color contrast: text readable (WCAG AA standard)
  - Semantic HTML: `<form>`, `<label>`, `<ul>`, `<li>` properly used

- [x] T030 [P] Constitution compliance check:
  - Code is readable (clean variable/function names, 3-level nesting limit)
  - jQuery used appropriately (not over-engineered)
  - localStorage for persistence (minimal dependencies)
  - No unused code or dead branches
  - Comments on non-obvious logic

- [x] T031 Manual testing of edge cases:
  - Phone format: "555-1234", "(555) 123-4567", "5551234567" all accepted
  - Long names: 50+ character names handled (truncate or wrap properly)
  - Whitespace: Leading/trailing spaces trimmed from names
  - Empty fields: Form shows validation errors and prevents save
  - Page refresh: All contacts persist and appear

- [x] T032 Performance verification:
  - Initial page load: <3 seconds
  - Add contact: <2 seconds from click to list update
  - 100+ contacts: List renders without lag

- [x] T033 Browser compatibility check:
  - Chrome 90+: Works correctly
  - Firefox 88+: Works correctly
  - Safari 14+: Works correctly
  - Edge 90+: Works correctly

---

## Phase 9: Documentation & Deployment

**Purpose**: Complete documentation and prepare for deployment

- [x] T034 [P] Update README.md with:
  - Project description
  - Feature summary (add, view contacts)
  - Tech stack (HTML5, CSS3, JavaScript, jQuery, localStorage)
  - Setup instructions (download jQuery, open index.html or run http server)
  - Usage instructions (form fields, contact list)
  - Browser compatibility requirements

- [x] T035 [P] Create or verify quickstart validation:
  - Open index.html in browser
  - Add test contact ("John Doe", "555-1234")
  - Verify contact appears in list
  - Refresh page
  - Verify contact still visible
  - Test validation: try adding with empty first name
  - Verify error message appears

- [x] T036 Final code review against constitution:
  - Simple UX: Form + list, no navigation complexity ✅
  - Clean Code: Readable, DRY functions, proper naming ✅
  - Responsive Design: Mobile-first CSS, WCAG AA ✅
  - Minimal Dependencies: Only jQuery ✅
  - No testing code: No test files, test via manual scenarios ✅

- [x] T037 Prepare deployment package:
  - All files present: index.html, style.css, script.js, assets/jquery-3.6.4.min.js
  - No development files or .git folders
  - README.md included
  - Ready for static hosting (GitHub Pages, Netlify, etc.)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion
- **Storage (Phase 3)**: Depends on Foundational (needs files created)
- **Validation (Phase 4)**: Depends on Foundational
- **UI (Phase 5)**: Depends on Foundational
- **Event Handlers (Phase 6)**: Depends on Storage, Validation, UI (all modules needed)
- **US2 Integration (Phase 7)**: Depends on Phase 6 (all features working)
- **Polish (Phase 8)**: Depends on Phase 7 (features complete)
- **Docs & Deployment (Phase 9)**: Final phase

### User Story Dependencies

- **US1 (Add Contact)**: Requires Storage, Validation, UI, Event Handlers
- **US2 (View Contacts)**: Requires Storage, UI (list rendering), Event Handlers (for adding in US1)
- Both stories are interdependent: adding contacts (US1) requires viewing them (US2)

### Within Each Container

- Setup files before adding code
- Create HTML structure before CSS
- Implement Storage before using it in handlers
- Implement Validation before using it in handlers
- Implement UI before wiring event handlers
- Wire all modules together in event handlers
- Test user stories work together

### Parallel Opportunities

- **Phase 1**: All tasks can run in parallel (file creation)
- **Phase 2**: CSS styling [P] can run in parallel with jQuery setup
- **Phase 3**: generateId [P] can run in parallel with load/save
- **Phase 4**: All validation functions [P] can run in parallel
- **Phase 5**: All UI functions [P] can run in parallel (except renderContactList/renderEmptyState which are sequential)
- **Phase 8**: All polish tasks [P] can run in parallel
- **Phase 9**: README [P] can run in parallel with other deployment prep

---

## Parallel Example: Phase 2 Foundational (Estimated 2 hours)

**Sequential Tasks** (must do in order):
1. T004 - Create HTML structure (30 min)
2. T007 - Setup jQuery initialization (20 min, depends on T004)
3. T008 - Verify renders (15 min, depends on T007)

**Parallel Tasks** (can do simultaneously):
- T005 - CSS styling (45 min, no dependencies)
- T006 - script.js module setup (30 min, no dependencies on HTML)

**Execution**:
```
Start T004 (HTML)
Start T005 (CSS) in parallel
Start T006 (script.js) in parallel
When T004 done → Start T007 (jQuery setup)
When T007 done → Start T008 (Verification)
```

**Total**: ~1.5 hours with parallelization vs 2+ hours sequential

---

## Parallel Example: Phase 6 Event Handlers (Estimated 1.5 hours)

**Dependencies**: Must complete Phase 3-5 first (all modules prerequisite)

**Sequential Tasks**:
1. T021 - onPageLoad handler (20 min)
2. T022 - onAddContactClick handler (45 min, uses functions from T021)
3. T023 - Wire up jQuery listeners (15 min, depends on T021, T022)

**Cannot Parallelize**: All handlers depend on each other

**Total**: ~1.5 hours

---

## Verification Checklist

Each user story must pass independent test before marking complete:

### User Story 1: Add New Contact ✅
- [ ] Form appears with three fields (first name, last name, phone)
- [ ] Can enter data without errors
- [ ] Submit saves contact to localStorage
- [ ] Form clears after successful save
- [ ] Contact appears in list immediately
- [ ] Validation prevents save with empty fields
- [ ] Error messages show clearly

### User Story 2: View All Contacts ✅
- [ ] Page load shows "No contacts yet" message
- [ ] After adding contacts, list displays all contacts
- [ ] Each contact shows first name, last name, phone number
- [ ] Contacts display in correct sort order (by lastName)
- [ ] Multiple contacts are clearly separated
- [ ] Page refresh shows all previously saved contacts

---

## Manual Test Scenarios (No Automated Tests per Constitution)

**Scenario 1: Happy Path (Add and View)**
```
1. Open index.html
2. Form visible with three fields
3. Enter: First Name="John", Last Name="Doe", Phone="555-1234"
4. Click "Add Contact"
5. ✅ Verify: Contact appears in list as "John Doe - 555-1234"
6. ✅ Verify: Form clears
7. Refresh browser
8. ✅ Verify: Contact still visible in list
```

**Scenario 2: Validation Error**
```
1. Open form
2. Enter: First Name="", Last Name="Doe", Phone="555-1234"
3. Click "Add Contact"
4. ✅ Verify: Error appears under first name field
5. ✅ Verify: Contact NOT added to list
6. ✅ Verify: Form NOT cleared
7. Enter first name="Jane"
8. Click "Add Contact"
9. ✅ Verify: Contact added successfully
```

**Scenario 3: Phone Format Flexibility**
```
Test each phone format accepted:
1. "555-1234" ✅
2. "(555) 123-4567" ✅
3. "5551234567" ✅
4. "+1 555 123 4567" ✅
```

**Scenario 4: Sorting**
```
1. Add "Zee Smith"
2. Add "Alice Doe"
3. Add "Bob Doe"
4. ✅ Verify list order: "Alice Doe", "Bob Doe", "Zee Smith" (by lastName, then firstName)
```

---

## Implementation Strategy

**MVP Scope** (P1): US1 + US2
- Add new contacts via form (US1)
- View all contacts in list (US2)
- Persist to localStorage
- Basic responsive design

**Recommended Implementation Order**:
1. **Phase 1-2**: Setup (1 hour) - files, HTML, CSS, jQuery
2. **Phase 3-5**: Core modules (2 hours) - Storage, Validation, UI
3. **Phase 6**: Wire handlers (1 hour) - event listeners, submission flow
4. **Phase 7**: Integration test (30 min) - verify both stories work
5. **Phase 8**: Polish (1 hour) - accessibility, responsiveness, edge cases
6. **Phase 9**: Docs & Deploy (30 min) - README, final verification

**Total Estimated Time**: 5.5-6 hours for complete MVP
