/**
 * Contact Manager Application
 * 
 * A simple, jQuery-based contact management application using localStorage
 * for data persistence. Organized using the module pattern for clean,
 * maintainable code.
 * 
 * Modules:
 * - Storage: Handle localStorage operations
 * - Validation: Validate contact form input
 * - UI: Manage DOM rendering and updates
 * - Handlers: Handle user events and interactions
 * - App: Application initialization
 */

(function() {
    'use strict';

    /**
     * Storage Module
     * Handles all localStorage operations for contact persistence
     */
    const Storage = {
        /**
         * Generate a unique ID using UUID v4 format
         * @returns {string} Unique identifier
         */
        generateId: function() {
            // UUID v4 implementation
            return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
                const r = Math.random() * 16 | 0;
                const v = c === 'x' ? r : (r & 0x3 | 0x8);
                return v.toString(16);
            });
        },

        /**
         * Load all contacts from localStorage
         * @returns {Array} Array of contact objects
         */
        load: function() {
            try {
                const data = localStorage.getItem('contacts');
                if (!data) {
                    return [];
                }
                const contacts = JSON.parse(data);
                return Array.isArray(contacts) ? contacts : [];
            } catch (error) {
                console.error('Error loading contacts from localStorage:', error);
                return [];
            }
        },

        /**
         * Save contacts to localStorage
         * @param {Array} contacts - Array of contact objects to persist
         * @returns {boolean} Success status
         */
        save: function(contacts) {
            try {
                localStorage.setItem('contacts', JSON.stringify(contacts));
                return true;
            } catch (error) {
                if (error.name === 'QuotaExceededError') {
                    console.error('localStorage quota exceeded');
                } else {
                    console.error('Error saving contacts to localStorage:', error);
                }
                return false;
            }
        }
    };

    /**
     * Validation Module
     * Handles all form input validation
     */
    const Validation = {
        /**
         * Validate first name input
         * @param {string} value - First name to validate
         * @returns {string} Error message or empty string if valid
         */
        validateFirstName: function(value) {
            const trimmed = value.trim();
            if (!trimmed) {
                return 'First name is required';
            }
            if (trimmed.length > 50) {
                return 'First name must be 50 characters or less';
            }
            if (!/^[a-zA-Z\s\-']*$/.test(trimmed)) {
                return 'First name can only contain letters, spaces, hyphens, and apostrophes';
            }
            return '';
        },

        /**
         * Validate last name input
         * @param {string} value - Last name to validate
         * @returns {string} Error message or empty string if valid
         */
        validateLastName: function(value) {
            const trimmed = value.trim();
            if (!trimmed) {
                return 'Last name is required';
            }
            if (trimmed.length > 50) {
                return 'Last name must be 50 characters or less';
            }
            if (!/^[a-zA-Z\s\-']*$/.test(trimmed)) {
                return 'Last name can only contain letters, spaces, hyphens, and apostrophes';
            }
            return '';
        },

        /**
         * Validate phone number input
         * @param {string} value - Phone number to validate
         * @returns {string} Error message or empty string if valid
         */
        validatePhoneNumber: function(value) {
            const trimmed = value.trim();
            if (!trimmed) {
                return 'Phone number is required';
            }
            if (trimmed.length > 20) {
                return 'Phone number must be 20 characters or less';
            }
            if (!/^[\d\s\-\+\(\)]*$/.test(trimmed)) {
                return 'Phone number can only contain digits, spaces, dashes, parentheses, and plus sign';
            }
            const digitsOnly = trimmed.replace(/\D/g, '');
            if (digitsOnly.length < 7) {
                return 'Phone number must contain at least 7 digits';
            }
            return '';
        },

        /**
         * Validate entire contact form
         * @param {Object} formData - Form data object with firstName, lastName, phoneNumber
         * @returns {Object} Object with field errors (empty if valid)
         */
        validateContact: function(formData) {
            const errors = {};
            
            const firstNameError = this.validateFirstName(formData.firstName);
            if (firstNameError) {
                errors.firstName = firstNameError;
            }
            
            const lastNameError = this.validateLastName(formData.lastName);
            if (lastNameError) {
                errors.lastName = lastNameError;
            }
            
            const phoneError = this.validatePhoneNumber(formData.phoneNumber);
            if (phoneError) {
                errors.phoneNumber = phoneError;
            }
            
            return errors;
        }
    };

    /**
     * UI Module
     * Handles all DOM manipulation and rendering
     */
    const UI = {
        /**
         * Render the complete contact list
         * @param {Array} contacts - Array of contact objects to render
         */
        renderContactList: function(contacts) {
            const $list = $('#contactsList');
            $list.empty();
            
            if (!contacts || contacts.length === 0) {
                return;
            }
            
            contacts.forEach(function(contact) {
                const $item = $('<li>')
                    .addClass('contact-item')
                    .attr('role', 'listitem');
                
                $item.append(
                    $('<h3>').text(contact.firstName + ' ' + contact.lastName)
                );
                
                $item.append(
                    $('<p>').html(
                        '<span class="contact-label">Phone:</span> ' +
                        '<span class="contact-value">' + contact.phoneNumber + '</span>'
                    )
                );
                
                if (contact.createdAt) {
                    const date = new Date(contact.createdAt);
                    const formattedDate = date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
                    $item.append(
                        $('<p>').addClass('contact-date').text('Added: ' + formattedDate)
                    );
                }
                
                $list.append($item);
            });
        },

        /**
         * Render the empty state message
         * @param {boolean} show - Whether to show the empty state
         */
        renderEmptyState: function(show) {
            const $emptyState = $('#emptyState');
            if (show) {
                $emptyState.addClass('show');
            } else {
                $emptyState.removeClass('show');
            }
        },

        /**
         * Show validation error for a single field
         * @param {string} fieldId - Field ID (firstName, lastName, phoneNumber)
         * @param {string} message - Error message to display
         */
        showError: function(fieldId, message) {
            const $errorSpan = $('#' + fieldId + 'Error');
            $errorSpan.text(message);
        },

        /**
         * Clear all validation error messages
         */
        clearErrors: function() {
            $('#firstNameError').text('');
            $('#lastNameError').text('');
            $('#phoneNumberError').text('');
        },

        /**
         * Clear form inputs
         */
        clearForm: function() {
            $('#addContactForm')[0].reset();
        }
    };

    /**
     * Handlers Module
     * Handles user interactions and events
     */
    const Handlers = {
        /**
         * Handle page load - initialize contacts and render list
         */
        onPageLoad: function() {
            // Load contacts from storage
            const contacts = Storage.load();
            
            // Render contacts list
            if (contacts && contacts.length > 0) {
                UI.renderContactList(contacts);
                UI.renderEmptyState(false);
            } else {
                UI.renderEmptyState(true);
            }
        },

        /**
         * Handle add contact form submission
         * @param {Event} e - Form submit event
         */
        onAddContactClick: function(e) {
            e.preventDefault();
            
            // Clear previous errors
            UI.clearErrors();
            
            // Get form data
            const formData = {
                firstName: $('#firstName').val(),
                lastName: $('#lastName').val(),
                phoneNumber: $('#phoneNumber').val()
            };
            
            // Validate
            const errors = Validation.validateContact(formData);
            if (Object.keys(errors).length > 0) {
                // Show errors for each field
                if (errors.firstName) UI.showError('firstName', errors.firstName);
                if (errors.lastName) UI.showError('lastName', errors.lastName);
                if (errors.phoneNumber) UI.showError('phoneNumber', errors.phoneNumber);
                return;
            }
            
            // Load existing contacts
            let contacts = Storage.load();
            
            // Create new contact
            const newContact = {
                id: Storage.generateId(),
                firstName: formData.firstName.trim(),
                lastName: formData.lastName.trim(),
                phoneNumber: formData.phoneNumber.trim(),
                createdAt: new Date().toISOString()
            };
            
            // Add to array
            contacts.push(newContact);
            
            // Save to storage
            Storage.save(contacts);
            
            // Clear form
            UI.clearForm();
            
            // Re-render list
            UI.renderContactList(contacts);
            UI.renderEmptyState(false);
        }
    };

    /**
     * App Module
     * Main application initialization
     */
    const App = {
        /**
         * Initialize the application
         * Called on document ready
         */
        init: function() {
            // Bind event listeners
            $('#addContactForm').on('submit', Handlers.onAddContactClick);
            
            // Load initial data and render
            Handlers.onPageLoad();
        }
    };

    /**
     * Initialize application when DOM is ready
     */
    $(document).ready(function() {
        App.init();
    });

})();
