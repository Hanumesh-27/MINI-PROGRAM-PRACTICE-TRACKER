// Local storage key
const STORAGE_KEY = 'practiceTracker';

// Get practices from localStorage
function getPractices() {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
}

// Save practices to localStorage
function savePractices(practices) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(practices));
}

// Generate unique ID
function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// Format date
function formatDate(dateString) {
    return new Date(dateString).toLocaleString();
}

// Truncate text
function truncateText(text, maxLength) {
    return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
}

// Load practices on index page
function loadPractices() {
    const practices = getPractices();
    const practicesList = document.getElementById('practices-list');
    const noPractices = document.getElementById('no-practices');
    
    if (!practicesList) return;
    
    if (practices.length === 0) {
        noPractices.style.display = 'block';
        return;
    }
    
    noPractices.style.display = 'none';
    practicesList.innerHTML = practices.map(practice => `
        <div class="practice-item">
            <h3>${practice.problemName}</h3>
            <div class="practice-meta">
                <strong>Language:</strong> ${practice.language}
            </div>
            <div class="practice-meta">
                <strong>Date:</strong> ${formatDate(practice.createdAt)}
            </div>
            <div class="code-snippet code-preview">${truncateText(practice.codeSnippet, 200)}</div>
            <a href="view.html?id=${practice.id}" class="btn">View Full Code</a>
        </div>
    `).join('');
}

// Handle form submission
function handleFormSubmit(event) {
    event.preventDefault();
    
    const problemName = document.getElementById('problemName').value;
    const language = document.getElementById('language').value;
    const codeSnippet = document.getElementById('codeSnippet').value;
    
    const practice = {
        id: generateId(),
        problemName,
        language,
        codeSnippet,
        createdAt: new Date().toISOString()
    };
    
    const practices = getPractices();
    practices.unshift(practice);
    savePractices(practices);
    
    window.location.href = 'index.html';
}

// Load single practice for view page
function loadPracticeDetails() {
    const urlParams = new URLSearchParams(window.location.search);
    const practiceId = urlParams.get('id');
    
    if (!practiceId) {
        window.location.href = 'index.html';
        return;
    }
    
    const practices = getPractices();
    const practice = practices.find(p => p.id === practiceId);
    
    if (!practice) {
        window.location.href = 'index.html';
        return;
    }
    
    const detailsContainer = document.getElementById('practice-details');
    if (detailsContainer) {
        document.title = `${practice.problemName} - Programming Practice Tracker`;
        detailsContainer.innerHTML = `
            <h1>${practice.problemName}</h1>
            <div class="info">
                <p><strong>Language:</strong> ${practice.language}</p>
                <p><strong>Date:</strong> ${formatDate(practice.createdAt)}</p>
            </div>
            <h3>Code:</h3>
            <div class="code-snippet">${practice.codeSnippet}</div>
        `;
    }
}

// Initialize page based on current location
document.addEventListener('DOMContentLoaded', function() {
    const path = window.location.pathname;
    const filename = path.split('/').pop();
    
    if (filename === 'index.html' || filename === '') {
        loadPractices();
    } else if (filename === 'add.html') {
        const form = document.getElementById('practice-form');
        if (form) {
            form.addEventListener('submit', handleFormSubmit);
        }
    } else if (filename === 'view.html') {
        loadPracticeDetails();
    }
});