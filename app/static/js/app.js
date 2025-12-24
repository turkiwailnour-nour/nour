/**
 * Suppliers Management App - UI Enhancements
 * Comprehensive JavaScript for improved user experience
 */

document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    setupFormValidation();
    setupSearchEnhancements();
    setupMobileMenu();
    setupPrintEnhancements();
    setupConfirmationDialogs();
    setupAutoSave();
    setupAccessibilityImprovements();
}

/**
 * Enhanced form validation with real-time feedback
 */
function setupFormValidation() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
        
        inputs.forEach(input => {
            // Real-time validation
            input.addEventListener('blur', validateField);
            input.addEventListener('input', debounce(validateField, 300));
            
            // Prevent form submission on invalid fields
            input.addEventListener('invalid', function(e) {
                e.preventDefault();
                showFieldError(this, this.validationMessage);
            });
        });
        
        // Form submission validation
        form.addEventListener('submit', function(e) {
            const isValid = validateForm(this);
            if (!isValid) {
                e.preventDefault();
                scrollToFirstError(this);
            }
        });
    });
}

function validateField(e) {
    const field = e.target;
    const isValid = field.validity.valid;
    
    if (isValid) {
        clearFieldError(field);
        field.classList.add('valid');
        field.classList.remove('invalid');
    } else {
        showFieldError(field, field.validationMessage);
        field.classList.add('invalid');
        field.classList.remove('valid');
    }
    
    return isValid;
}

function showFieldError(field, message) {
    clearFieldError(field);
    
    const errorId = `${field.id}-error`;
    let errorElement = document.getElementById(errorId);
    
    if (!errorElement) {
        errorElement = document.createElement('div');
        errorElement.id = errorId;
        errorElement.className = 'mt-1 text-xs text-red-600 error-message';
        errorElement.setAttribute('role', 'alert');
        field.parentNode.appendChild(errorElement);
    }
    
    errorElement.textContent = message;
    field.setAttribute('aria-invalid', 'true');
}

function clearFieldError(field) {
    const errorId = `${field.id}-error`;
    const errorElement = document.getElementById(errorId);
    
    if (errorElement) {
        errorElement.remove();
    }
    
    field.removeAttribute('aria-invalid');
}

function validateForm(form) {
    const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.validity.valid) {
            showFieldError(input, input.validationMessage);
            isValid = false;
        }
    });
    
    return isValid;
}

function scrollToFirstError(form) {
    const firstError = form.querySelector('.invalid, [aria-invalid="true"]');
    if (firstError) {
        firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        firstError.focus();
    }
}

/**
 * Enhanced search functionality
 */
function setupSearchEnhancements() {
    const searchInputs = document.querySelectorAll('input[name="q"]');
    
    searchInputs.forEach(input => {
        // Add search suggestions
        input.addEventListener('input', debounce(handleSearchInput, 300));
        
        // Keyboard navigation
        input.addEventListener('keydown', handleSearchKeyDown);
    });
    
    // Advanced filtering for dashboard
    setupAdvancedFilters();
}

function handleSearchInput(e) {
    const query = e.target.value.trim();
    const searchResults = document.getElementById('search-suggestions');
    
    if (query.length < 2) {
        if (searchResults) searchResults.style.display = 'none';
        return;
    }
    
    // Simulate search suggestions (can be replaced with actual API call)
    showSearchSuggestions(query);
}

function showSearchSuggestions(query) {
    // This would typically fetch from an API
    const suggestions = [
        `Fournisseurs matching "${query}"`,
        `${query} dans les noms`,
        `${query} dans les catégories`
    ];
    
    // Implementation depends on having a suggestions container in the DOM
    // For now, this is a placeholder for future enhancement
}

function handleSearchKeyDown(e) {
    if (e.key === 'Enter') {
        e.preventDefault();
        const form = e.target.closest('form');
        if (form) form.submit();
    }
}

function setupAdvancedFilters() {
    // Category filtering
    const categoryFilters = document.querySelectorAll('.category-filter');
    categoryFilters.forEach(filter => {
        filter.addEventListener('change', filterSuppliersByCategory);
    });
    
    // Status filtering
    const statusFilters = document.querySelectorAll('.status-filter');
    statusFilters.forEach(filter => {
        filter.addEventListener('change', filterSuppliersByStatus);
    });
}

function filterSuppliersByCategory(e) {
    const selectedCategories = Array.from(document.querySelectorAll('.category-filter:checked'))
                                  .map(cb => cb.value);
    
    const supplierCards = document.querySelectorAll('.supplier-card');
    supplierCards.forEach(card => {
        const category = card.dataset.category;
        if (selectedCategories.length === 0 || selectedCategories.includes(category)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

function filterSuppliersByStatus(e) {
    const selectedStatuses = Array.from(document.querySelectorAll('.status-filter:checked'))
                                 .map(cb => cb.value);
    
    const supplierCards = document.querySelectorAll('.supplier-card');
    supplierCards.forEach(card => {
        const status = card.dataset.status;
        if (selectedStatuses.length === 0 || selectedStatuses.includes(status)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

/**
 * Mobile menu and responsive enhancements
 */
function setupMobileMenu() {
    const menuToggle = document.getElementById('mobile-menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', toggleMobileMenu);
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!mobileMenu.contains(e.target) && !menuToggle.contains(e.target)) {
                mobileMenu.classList.add('hidden');
            }
        });
    }
    
    // Responsive table handling
    setupResponsiveTables();
}

function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobile-menu');
    mobileMenu.classList.toggle('hidden');
}

function setupResponsiveTables() {
    const tables = document.querySelectorAll('table');
    tables.forEach(table => {
        // Add responsive wrapper if not present
        if (!table.parentElement.classList.contains('table-responsive')) {
            const wrapper = document.createElement('div');
            wrapper.className = 'table-responsive overflow-x-auto';
            table.parentNode.insertBefore(wrapper, table);
            wrapper.appendChild(table);
        }
    });
}

/**
 * Enhanced print functionality
 */
function setupPrintEnhancements() {
    const printButtons = document.querySelectorAll('[onclick*="print()"], .print-btn');
    printButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            prepareForPrint();
        });
    });
    
    // Keyboard shortcut for print
    document.addEventListener('keydown', function(e) {
        if ((e.ctrlKey || e.metaKey) && e.key === 'p') {
            e.preventDefault();
            prepareForPrint();
        }
    });
}

function prepareForPrint() {
    // Add print-specific classes
    document.body.classList.add('printing');
    
    // Show all tabs for complete print
    const tabContents = document.querySelectorAll('.tab-content');
    const hiddenTabs = [];
    
    tabContents.forEach(tab => {
        if (tab.classList.contains('hidden')) {
            hiddenTabs.push(tab);
            tab.classList.remove('hidden');
        }
    });
    
    // Add print message
    const printMessage = document.createElement('div');
    printMessage.id = 'print-message';
    printMessage.className = 'print-message hidden';
    printMessage.innerHTML = 'Préparation de l\'impression...';
    document.body.appendChild(printMessage);
    
    // Wait for styles to apply then print
    setTimeout(() => {
        window.print();
        
        // Restore hidden tabs
        hiddenTabs.forEach(tab => tab.classList.add('hidden'));
        
        // Remove print classes
        document.body.classList.remove('printing');
        document.body.removeChild(printMessage);
    }, 100);
}

/**
 * Confirmation dialogs for destructive actions
 */
function setupConfirmationDialogs() {
    const deleteButtons = document.querySelectorAll('.delete-btn, [href*="delete"], [href*="remove"]');
    
    deleteButtons.forEach(btn => {
        const action = btn.textContent.trim().toLowerCase();
        btn.addEventListener('click', function(e) {
            if (!confirmAction(action)) {
                e.preventDefault();
            }
        });
    });
}

function confirmAction(action) {
    const messages = {
        'supprimer': 'Êtes-vous sûr de vouloir supprimer ce fournisseur ? Cette action est irréversible.',
        'delete': 'Êtes-vous sûr de vouloir supprimer ce fournisseur ? Cette action est irréversible.',
        'archiver': 'Êtes-vous sûr de vouloir archiver ce fournisseur ?',
        'désactiver': 'Êtes-vous sûr de vouloir désactiver ce fournisseur ?'
    };
    
    const message = Object.keys(messages).find(key => action.includes(key));
    return confirm(messages[message] || 'Êtes-vous sûr de vouloir effectuer cette action ?');
}

/**
 * Auto-save functionality for forms
 */
function setupAutoSave() {
    const forms = document.querySelectorAll('form[data-autosave="true"]');
    
    forms.forEach(form => {
        const inputs = form.querySelectorAll('input, select, textarea');
        let saveTimeout;
        
        inputs.forEach(input => {
            input.addEventListener('input', function() {
                clearTimeout(saveTimeout);
                saveTimeout = setTimeout(() => autoSaveForm(form), 2000);
            });
        });
        
        // Save on page unload
        window.addEventListener('beforeunload', () => autoSaveForm(form));
    });
}

function autoSaveForm(form) {
    const formData = new FormData(form);
    const data = {};
    
    for (let [key, value] of formData.entries()) {
        data[key] = value;
    }
    
    // Store in localStorage
    const formId = form.id || 'supplier-form';
    localStorage.setItem(`autosave-${formId}`, JSON.stringify(data));
    
    // Show save indicator
    showAutoSaveIndicator();
}

function showAutoSaveIndicator() {
    const indicator = document.createElement('div');
    indicator.className = 'autosave-indicator fixed top-4 right-4 bg-green-500 text-white px-3 py-2 rounded text-xs z-50';
    indicator.textContent = 'Sauvegarde automatique...';
    
    document.body.appendChild(indicator);
    
    setTimeout(() => {
        indicator.remove();
    }, 2000);
}

/**
 * Accessibility improvements
 */
function setupAccessibilityImprovements() {
    // Add skip links for keyboard navigation
    addSkipLinks();
    
    // Improve focus management
    setupFocusManagement();
    
    // Add ARIA enhancements
    setupARIAEnhancements();
}

function addSkipLinks() {
    const skipLink = document.createElement('a');
    skipLink.href = '#main-content';
    skipLink.textContent = 'Aller au contenu principal';
    skipLink.className = 'skip-link absolute -top-20 left-2 bg-yellow-400 text-gray-900 px-3 py-2 rounded focus:top-2 focus:z-50 transition-all';
    
    document.body.insertBefore(skipLink, document.body.firstChild);
}

function setupFocusManagement() {
    // Trap focus in modals
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        trapFocus(modal);
    });
}

function trapFocus(element) {
    const focusableElements = element.querySelectorAll(
        'a[href], button, textarea, input[type="text"], input[type="radio"], input[type="checkbox"], select'
    );
    
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    
    element.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            if (e.shiftKey && document.activeElement === firstElement) {
                e.preventDefault();
                lastElement.focus();
            } else if (!e.shiftKey && document.activeElement === lastElement) {
                e.preventDefault();
                firstElement.focus();
            }
        }
    });
}

function setupARIAEnhancements() {
    // Add ARIA labels to icons for screen readers
    const icons = document.querySelectorAll('svg:not([aria-label]):not([aria-hidden])');
    icons.forEach(icon => {
        icon.setAttribute('aria-hidden', 'true');
    });
    
    // Enhance form labels
    const inputs = document.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        if (!input.hasAttribute('aria-label') && !input.hasAttribute('aria-labelledby')) {
            const label = document.querySelector(`label[for="${input.id}"]`);
            if (label) {
                label.setAttribute('aria-label', label.textContent.trim());
            }
        }
    });
}

/**
 * Utility functions
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Global error handling
window.addEventListener('error', function(e) {
    console.error('Global error:', e.error);
    
    // Show user-friendly error message
    const errorContainer = document.createElement('div');
    errorContainer.className = 'fixed top-4 right-4 bg-red-500 text-white px-4 py-3 rounded shadow-lg z-50';
    errorContainer.innerHTML = `
        <div class="flex items-center">
            <svg class="h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
            Une erreur s'est produite. Veuillez rafraîchir la page.
        </div>
    `;
    
    document.body.appendChild(errorContainer);
    
    setTimeout(() => {
        errorContainer.remove();
    }, 5000);
});

// Export functions for use in other scripts
window.SupplierApp = {
    showFieldError,
    validateForm,
    prepareForPrint,
    confirmAction,
    debounce,
    throttle
};