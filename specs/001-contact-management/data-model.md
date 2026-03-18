# Data Model: Contact Management Application

**Phase**: 1 - Design  
**Date**: 2026-03-18  
**Feature**: [spec.md](spec.md) | **Plan**: [plan.md](plan.md) | **Research**: [research.md](research.md)

## Entity: Contact

Represents a single contact person with their basic information.

### Contact Attributes

| Attribute | Type | Length | Required | Notes |
|-----------|------|--------|----------|-------|
| id | string | UUID | Yes | Auto-generated unique identifier (e.g., "550e8400-e29b-41d4-a716-446655440000") |
| firstName | string | 1-50 chars | Yes | Person's first name; trimmed on save (FR-005) |
| lastName | string | 1-50 chars | Yes | Person's last name; trimmed on save (FR-005) |
| phoneNumber | string | 7-20 chars | Yes | Phone number in any common format: "555-1234", "(555) 123-4567", "5551234567" (FR-006) |
| createdAt | ISO 8601 timestamp | N/A | Yes | When contact was created; used for sorting (default) |

### Validation Rules

**firstName**:
- MUST NOT be empty after trimming
- MUST contain only letters, spaces, hyphens, apostrophes (no digits)
- MUST be 1-50 characters after trimming
- Error message: "First name is required and must be 1-50 characters"

**lastName**:
- MUST NOT be empty after trimming
- MUST contain only letters, spaces, hyphens, apostrophes (no digits)
- MUST be 1-50 characters after trimming
- Error message: "Last name is required and must be 1-50 characters"

**phoneNumber**:
- MUST NOT be empty after trimming
- MUST contain only: digits (0-9), spaces, hyphens (-), parentheses (), plus (+)
- Minimum 7 characters after removing non-digit characters
- Maximum 20 characters
- Error message: "Phone number is required and must be a valid format"

### State & Lifecycle

**States**:
- **NEW** (unsaved): Created in form, not yet persisted
- **PERSISTED** (saved): Stored in localStorage, appears in contact list
- **MODIFIED** (edited): Changed values, re-persisted
- **DELETED** (removed): Removed from localStorage, hidden from list

**Note**: For MVP (P1), edit/delete are out of scope. MODIFIED and DELETED states reserved for future.

### Storage Format

**JavaScript Object**:
```javascript
{
  id: "550e8400-e29b-41d4-a716-446655440000",
  firstName: "John",
  lastName: "Doe",
  phoneNumber: "555-123-4567",
  createdAt: "2026-03-18T10:30:45.123Z"
}
```

**localStorage Serialization**:
```javascript
// Key: "contacts"
// Value: JSON string of array
localStorage["contacts"] = JSON.stringify([
  { id: "550e...", firstName: "John", lastName: "Doe", phoneNumber: "555-123-4567", createdAt: "2026-03-18T10:30:45.123Z" },
  { id: "660e...", firstName: "Jane", lastName: "Smith", phoneNumber: "(555) 987-6543", createdAt: "2026-03-18T11:00:00.000Z" }
])
```

## Data Operations

### CREATE (Add Contact)

**Input**: firstName, lastName, phoneNumber (form fields)
**Process**:
1. Validate all three fields per rules above
2. If validation fails: show error, stop
3. If validation passes:
   - Generate UUID for id
   - Capture current timestamp for createdAt
   - Create contact object
   - Load current contacts array from localStorage
   - Append new contact to array
   - Save array back to localStorage
   - Clear form fields
   - Refresh contact list display

**Output**: Array of contacts in localStorage; updated UI

**Error Handling**: Display inline validation error messages (FR-009)

### READ (Load Contacts)

**Input**: None (page load, or manual refresh)
**Process**:
1. Retrieve "contacts" key from localStorage
2. Parse JSON string to JavaScript array
3. If parsing fails (corrupted data): show error, initialize as empty array (see Error Handling)
4. Sort array by lastName, then firstName (FR-008)
5. Return sorted array to calling function

**Output**: Array of Contact objects, sorted

**Error Handling**: 
```javascript
try {
  const stored = localStorage.getItem("contacts");
  contacts = stored ? JSON.parse(stored) : [];
} catch (error) {
  console.error("Failed to load contacts:", error);
  contacts = [];
  // Show user-friendly message: "Unable to load contacts. Starting fresh."
}
```

### DISPLAY (Render List)

**Input**: Array of Contact objects
**Process**:
1. If array is empty: display "No contacts yet. Add your first contact!" message (FR-003)
2. If array has contacts:
   - Create `<ul>` list structure
   - For each contact, create `<li>` with:
     - First name
     - Last name
     - Phone number
     - Clear separation between rows
   - Append list to DOM

**Output**: Rendered HTML list in UI

**Responsiveness**: CSS media queries ensure readability on mobile (320px+) and desktop

---

## Constraints & Limits

**Storage Limit**:
- localStorage ~5-10MB per browser origin
- Estimated capacity: ~10,000 typical contacts (each ~200 bytes JSON)
- Mitigation: Add quota check before save if needed in future

**Data Durability**:
- localStorage persists until browser cache is cleared or user manually clears site data
- No backup mechanism (out of scope)
- Users responsible for data management

**Concurrent Access**:
- Single-user application; no multi-user synchronization needed
- No locking mechanism required

---

## Data Integrity

**ID Uniqueness**: Guaranteed by UUID v4 generation (JavaScript crypto.getRandomValues)

**Timestamp Format**: ISO 8601 (RFC 3339) for sorting and display

**Sorting Order**: 
1. Primary: lastName (alphabetical, case-insensitive)
2. Secondary: firstName (alphabetical, case-insensitive)
3. Tertiary: createdAt (oldest first if names identical)

**Example Sort**:
```
Doe, Jane (2026-03-18)
Doe, John (2026-03-19)
Smith, Alice (2026-03-17)
```

---

## Relationships

**No relationships** for MVP. Contact is standalone entity.
- No groups or categories
- No linked contacts
- No hierarchical structure

---

## Future Enhancements (Out of Scope)

- Edit/update contact (P2)
- Delete contact (P2)
- Contact search/filtering (P3)
- Contact grouping/categories (future)
- Email field (out of scope per spec)
- Photo/avatar (out of scope per spec)
