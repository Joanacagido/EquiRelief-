// ============================================
// SUPPLEMENT DATABASE
// ============================================

const supplements = {
    joint: [
        {
            name: 'Cortaflex HA Super Fenn',
            score: 9.4,
            price: '£32.99',
            link: 'cortaflex-ha-super-fenn',
            priority: 'best',
            reason: 'Most effective joint support with proven results for all horse types'
        },
        {
            name: 'NAF Five Star Joint',
            score: 8.8,
            price: '£26.99',
            link: 'naf-five-star-joint',
            priority: 'value',
            reason: 'Great value for money with strong effectiveness ratings'
        },
        {
            name: 'Science Supplements ProKalm Joint',
            score: 8.5,
            price: '£38.50',
            link: 'science-supplements-prokahm-joint',
            horseType: 'veteran',
            reason: 'Specially formulated for older horses with reduced mobility'
        }
    ],
    gut: [
        {
            name: 'EquiGuard Digestive Support',
            score: 9.1,
            price: '£28.50',
            link: 'equiguard-digestive-support',
            priority: 'best',
            reason: 'Promotes healthy gut flora and prevents colic episodes'
        },
        {
            name: 'Gut Recovery Bundle',
            score: 9.2,
            price: '£42.99',
            link: 'gut-recovery-bundle',
            horseType: 'recovering',
            reason: 'Comprehensive recovery support for horses returning to work'
        }
    ],
    hoof: [
        {
            name: 'NAF Biotin Extra',
            score: 8.2,
            price: '£19.99',
            link: 'naf-biotin-extra',
            priority: 'value',
            reason: 'Affordable biotin supplement for strong hoof growth'
        }
    ],
    parasite: [
        {
            name: 'FEC Test Kit',
            score: 9.0,
            price: '£8.99',
            link: 'fec-test-kit',
            priority: 'best',
            reason: 'Essential for monitoring parasite levels and determining treatment needs'
        },
        {
            name: 'Equest Pramox',
            score: 9.3,
            price: '£14.99',
            link: 'equest-pramox',
            priority: 'best',
            reason: 'Highly effective broad-spectrum parasite control'
        }
    ],
    laminitis: [
        {
            name: 'NAF Laminator',
            score: 8.4,
            price: '£24.99',
            link: 'naf-laminator',
            priority: 'best',
            reason: 'Supports laminitis prevention and recovery from episodes'
        }
    ],
    calming: [
        {
            name: 'Dodson & Horrell Placid',
            score: 8.0,
            price: '£22.99',
            link: 'dodson-horrell-placid',
            priority: 'best',
            reason: 'Natural calming formula for anxious or reactive horses'
        }
    ]
};

// ============================================
// STATE MANAGEMENT
// ============================================

let wizardState = {
    currentStep: 1,
    conditions: [],
    horseType: null,
    priority: null
};

// ============================================
// WIZARD NAVIGATION
// ============================================

function updateProgress() {
    const progress = (wizardState.currentStep / 3) * 100;
    document.getElementById('progressFill').style.width = progress + '%';
    document.getElementById('currentStep').textContent = wizardState.currentStep;
}

function showStep(stepNumber) {
    // Hide all steps
    document.querySelectorAll('.wizard-step').forEach(step => {
        step.classList.remove('active');
    });

    // Show current step
    document.getElementById('step' + stepNumber).classList.add('active');
    updateProgress();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function nextStep(currentStep) {
    // Validate current step
    if (currentStep === 1) {
        wizardState.conditions = Array.from(document.querySelectorAll('input[name="condition"]:checked'))
            .map(el => el.value);

        if (wizardState.conditions.length === 0) {
            alert('Please select at least one condition');
            return;
        }
    } else if (currentStep === 2) {
        wizardState.horseType = document.querySelector('input[name="horseType"]:checked')?.value;

        if (!wizardState.horseType) {
            alert('Please select a horse type');
            return;
        }
    }

    if (wizardState.currentStep < 3) {
        wizardState.currentStep++;
        showStep(wizardState.currentStep);
    }
}

function previousStep() {
    if (wizardState.currentStep > 1) {
        wizardState.currentStep--;
        showStep(wizardState.currentStep);
    }
}

function showResults() {
    wizardState.priority = document.querySelector('input[name="priority"]:checked')?.value;

    if (!wizardState.priority) {
        alert('Please select a priority');
        return;
    }

    // Hide wizard, show results
    document.getElementById('wizard').style.display = 'none';
    document.getElementById('results').style.display = 'block';

    // Generate results
    generateResults();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function startOver() {
    // Reset state
    wizardState = {
        currentStep: 1,
        conditions: [],
        horseType: null,
        priority: null
    };

    // Clear form inputs
    document.querySelectorAll('input[type="checkbox"], input[type="radio"]').forEach(input => {
        input.checked = false;
    });

    // Show wizard, hide results
    document.getElementById('wizard').style.display = 'block';
    document.getElementById('results').style.display = 'none';

    // Reset to step 1
    showStep(1);
}

// ============================================
// RESULTS GENERATION
// ============================================

function generateResults() {
    let matchedSupplements = [];

    // Find supplements that match selected conditions
    wizardState.conditions.forEach(condition => {
        if (supplements[condition]) {
            supplements[condition].forEach(supplement => {
                // Check if supplement matches horse type or priority
                let isMatch = false;

                if (supplement.horseType === wizardState.horseType) {
                    isMatch = true;
                } else if (supplement.priority === wizardState.priority) {
                    isMatch = true;
                } else if (!supplement.horseType && !supplement.priority) {
                    isMatch = true;
                }

                if (isMatch && !matchedSupplements.find(s => s.link === supplement.link)) {
                    matchedSupplements.push({ ...supplement, condition });
                }
            });
        }
    });

    // Sort by score
    matchedSupplements.sort((a, b) => b.score - a.score);

    // Limit to 6 results
    matchedSupplements = matchedSupplements.slice(0, 6);

    // Display results
    const resultsGrid = document.getElementById('resultsGrid');
    resultsGrid.innerHTML = '';

    if (matchedSupplements.length === 0) {
        resultsGrid.innerHTML = '<div style="grid-column: 1 / -1; text-align: center; padding: 3rem;"><p style="font-size: 1.2rem; color: #999;">No supplements found matching your criteria. Please try different selections.</p></div>';
        return;
    }

    matchedSupplements.forEach(supplement => {
        const card = createSupplementCard(supplement);
        resultsGrid.appendChild(card);
    });
}

function createSupplementCard(supplement) {
    const card = document.createElement('div');
    card.className = 'supplement-card';

    const affiliateUrl = `https://www.example-equine-shop.com/${supplement.link}?ref=equirelief`;

    card.innerHTML = `
        <div class="supplement-header">
            <div class="supplement-name">${supplement.name}</div>
            <div class="supplement-score">⭐ ${supplement.score}/10</div>
        </div>
        <div class="supplement-body">
            <div class="why-it-matches">
                <h4>Why it matches:</h4>
                <p>${supplement.reason}</p>
            </div>
            <div class="supplement-price">${supplement.price}</div>
            <a href="${affiliateUrl}" target="_blank" class="affiliate-link">View & Buy</a>
        </div>
    `;

    return card;
}

// ============================================
// CARD INTERACTION HELPERS
// ============================================

// Visual feedback for selected cards
document.addEventListener('DOMContentLoaded', function() {
    // Condition cards
    document.querySelectorAll('.condition-card').forEach(card => {
        const input = card.querySelector('input');
        input.addEventListener('change', function() {
            if (this.checked) {
                card.classList.add('checked');
            } else {
                card.classList.remove('checked');
            }
        });
    });

    // Horse type cards
    document.querySelectorAll('.horse-type-card').forEach(card => {
        const input = card.querySelector('input');
        input.addEventListener('change', function() {
            document.querySelectorAll('.horse-type-card').forEach(c => c.classList.remove('checked'));
            if (this.checked) {
                card.classList.add('checked');
            }
        });
    });

    // Priority cards
    document.querySelectorAll('.priority-card').forEach(card => {
        const input = card.querySelector('input');
        input.addEventListener('change', function() {
            document.querySelectorAll('.priority-card').forEach(c => c.classList.remove('checked'));
            if (this.checked) {
                card.classList.add('checked');
            }
        });
    });

    // Initialize progress
    updateProgress();
});