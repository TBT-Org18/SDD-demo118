# Contact Manager Application

A simple, clean web-based contact management application built with HTML5, CSS3, JavaScript (jQuery), and browser localStorage.

## Features

- ✅ **Add New Contacts** - Create contacts with first name, last name, and phone number
- ✅ **View All Contacts** - See all saved contacts in a clean, organized list
- ✅ **Persistent Storage** - Contacts are saved to browser localStorage and persist across sessions
- ✅ **Responsive Design** - Works seamlessly on mobile (320px), tablet, and desktop devices
- ✅ **Accessible** - WCAG AA compliant with semantic HTML and screen reader support
- ✅ **No Dependencies** - Minimal dependencies; only jQuery for DOM manipulation

## Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Framework**: jQuery 3.6.4
- **Storage**: Browser localStorage API
- **Deployment**: Static files (no build tools, no server required)

## Quick Start

### Option 1: Open Directly in Browser
```bash
# Simply open index.html in your web browser
# No setup required - just click and use
```

### Option 2: Run Local Server (Recommended)

**Python 3:**
```bash
python3 -m http.server 8000
# Visit: http://localhost:8000
```

**Python 2:**
```bash
python -m SimpleHTTPServer 8000
# Visit: http://localhost:8000
```

**Node.js (with http-server):**
```bash
npx http-server
# Visit: http://localhost:8080
```

## File Structure

```
contact-app/
├── index.html                    # Main HTML file (form + list)
├── style.css                     # All styling (responsive, mobile-first)
├── script.js                     # Application logic (jQuery + localStorage)
├── assets/
│   └── jquery-3.6.4.min.js      # jQuery library (local copy)
├── README.md                     # This file
└── specs/                        # Design and specification documents
    └── 001-contact-management/
        ├── spec.md              # Feature specification
        ├── plan.md              # Implementation plan
        ├── data-model.md        # Data structure details
        └── tasks.md             # Development tasks
```

## Usage

### Adding a Contact

1. Open the application in your browser
2. Fill in the form:
   - **First Name**: Person's first name (required)
   - **Last Name**: Person's last name (required)
   - **Phone Number**: Phone in any common format (required)
3. Click "Add Contact"
4. Contact appears in the list immediately

### Viewing Contacts

- All contacts display in a sorted list (alphabetically by last name)
- Each contact shows: First Name, Last Name, and Phone Number
- Contacts persist in browser localStorage (survive page refresh)

### Validation

- **First Name**: Required, 1-50 characters, letters only
- **Last Name**: Required, 1-50 characters, letters only  
- **Phone Number**: Required, 7-20 characters, numbers and common formatting characters (-, (), +, space)

**Error Messages**: Form displays clear validation errors inline when fields are invalid

## Browser Compatibility

Tested and supported:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

**Requirements**:
- JavaScript enabled
- localStorage support
- Modern CSS (Flexbox)

## Performance

- **Initial Load**: <3 seconds on 4G
- **Add Contact**: <2 seconds
- **Storage Limit**: ~5-10MB (browser localStorage limit) = ~10,000 contacts typical

## Data Storage

All contact data is stored in browser localStorage (no backend server required).

**Storage Key**: `"contacts"`

**Data Format**: JSON array of contact objects
```javascript
[
  {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "firstName": "John",
    "lastName": "Doe",
    "phoneNumber": "555-123-4567",
    "createdAt": "2026-03-18T10:30:45.123Z"
  }
]
```

## Clear Contact Data

To clear all contacts and start fresh:

**In Browser Console:**
```javascript
localStorage.removeItem('contacts');
location.reload();
```

## Accessibility

- ✅ **Semantic HTML**: Proper use of form, label, input, ul, li elements
- ✅ **Screen Readers**: Form labels properly associated with inputs, error messages accessible
- ✅ **Keyboard Navigation**: Tab through form fields, submit with Enter
- ✅ **Color Contrast**: WCAG AA compliant (4.5:1 text contrast)
- ✅ **Mobile Access**: Responsive design works on all device sizes

## Project Constitution

This application follows strict design principles:
- **Simple UX**: Minimal, intuitive interface with no navigation complexity
- **Clean Code**: Readable, maintainable JavaScript with clear function names
- **Responsive Design**: Mobile-first CSS, WCAG AA accessibility compliance
- **Minimal Dependencies**: Only jQuery; no CSS frameworks or build tools
- **No Automated Testing**: Manual testing via user scenarios and edge cases

See `specs/001-contact-management/` for detailed specification and architecture.

## Development

### Code Organization

**script.js** modules:
- **Storage**: Load/save contacts from localStorage
- **Validation**: Validate form field input
- **UI**: Render contact list and error messages
- **Handlers**: Wire up event listeners and handle form submission
- **App Init**: Initialize on page load

### Add a Contact Flow

1. User fills form and clicks "Add Contact"
2. Form submission triggers validation of all three fields
3. If any field invalid: show error messages, stop
4. If all fields valid:
   - Create contact with unique ID and timestamp
   - Load current contacts from localStorage
   - Append new contact to array
   - Sort by lastName, firstName
   - Save to localStorage
   - Clear form fields
   - Re-render contact list

### Manual Testing Checklist

**Happy Path**:
- [ ] Add contact with valid data
- [ ] Contact appears in list
- [ ] Form clears
- [ ] Refresh page
- [ ] Contact still visible

**Validation**:
- [ ] Try adding with empty first name → error shown
- [ ] Try adding with empty last name → error shown
- [ ] Try adding with empty phone → error shown
- [ ] Try adding with invalid characters → error shown

**Phone Formats**:
- [ ] "555-1234" accepted
- [ ] "(555) 123-4567" accepted
- [ ] "5551234567" accepted
- [ ] "+1 555 123 4567" accepted

**Sorting**:
- [ ] Add: "Zee Smith", "Alice Doe", "Bob Doe"
- [ ] Verify order: Alice Doe, Bob Doe, Zee Smith

**Responsive Design**:
- [ ] Mobile (320px): Single column, readable
- [ ] Tablet (768px): Proper layout
- [ ] Desktop (1024px): Comfortable spacing

## Contributing

When adding features or making changes:
1. Update spec.md with new requirements
2. Update plan.md with design decisions
3. Add/update tasks.md with implementation tasks
4. Follow Clean Code principles (3-level max nesting, clear names)
5. Test manually with edge cases
6. Verify WCAG AA accessibility
7. Check responsive design on mobile/desktop

## License

This project is part of the SDD Contact App exercise.

## Support

For issues or questions, check:
- `specs/001-contact-management/spec.md` - Feature specification
- `specs/001-contact-management/quickstart.md` - Developer guide
- `specs/001-contact-management/data-model.md` - Data structure
- Browser console for JavaScript errors

---

**Version**: 1.0.0  
**Created**: 2026-03-18  
**Status**: Development
