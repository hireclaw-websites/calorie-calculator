/**
 * CalorieCalc - Daily Calorie Needs Calculator
 * Uses Mifflin-St Jeor equation for BMR calculation
 */

// Form submission handler
document.getElementById('calorieForm').addEventListener('submit', function(e) {
    e.preventDefault();
    calculateCalories();
});

function calculateCalories() {
    // Get form values
    const age = parseInt(document.getElementById('age').value);
    const gender = document.querySelector('input[name="gender"]:checked').value;
    const weight = parseFloat(document.getElementById('weight').value);
    const height = parseInt(document.getElementById('height').value);
    const activityMultiplier = parseFloat(document.getElementById('activity').value);
    const goal = document.getElementById('goal').value;

    // Calculate BMR using Mifflin-St Jeor Equation
    let bmr;
    if (gender === 'male') {
        bmr = (10 * weight) + (6.25 * height) - (5 * age) + 5;
    } else {
        bmr = (10 * weight) + (6.25 * height) - (5 * age) - 161;
    }

    // Round BMR
    bmr = Math.round(bmr);

    // Calculate TDEE (Total Daily Energy Expenditure)
    const tdee = Math.round(bmr * activityMultiplier);

    // Calculate target calories based on goal
    let targetCalories;
    let goalDescription;
    
    switch(goal) {
        case 'lose':
            targetCalories = tdee - 500; // 500 calorie deficit for ~0.5kg/week loss
            goalDescription = '500 calorie deficit for weight loss (~0.5kg/week)';
            break;
        case 'gain':
            targetCalories = tdee + 500; // 500 calorie surplus for ~0.5kg/week gain
            goalDescription = '500 calorie surplus for weight gain (~0.5kg/week)';
            break;
        case 'maintain':
        default:
            targetCalories = tdee;
            goalDescription = 'Maintenance calories to keep current weight';
            break;
    }

    // Calculate macros based on target calories
    const macros = calculateMacros(targetCalories, weight, goal);

    // Display results
    displayResults(bmr, tdee, targetCalories, goalDescription, macros);
}

function calculateMacros(targetCalories, weight, goal) {
    let proteinRatio, carbRatio, fatRatio;

    // Adjust macros based on goal
    switch(goal) {
        case 'lose':
            // Higher protein for muscle preservation during weight loss
            proteinRatio = 0.35;
            carbRatio = 0.35;
            fatRatio = 0.30;
            break;
        case 'gain':
            // Higher carbs for energy and muscle building
            proteinRatio = 0.25;
            carbRatio = 0.50;
            fatRatio = 0.25;
            break;
        case 'maintain':
        default:
            // Balanced macros
            proteinRatio = 0.25;
            carbRatio = 0.45;
            fatRatio = 0.30;
            break;
    }

    // Calculate grams (protein & carbs = 4 cal/g, fat = 9 cal/g)
    const proteinGrams = Math.round((targetCalories * proteinRatio) / 4);
    const carbGrams = Math.round((targetCalories * carbRatio) / 4);
    const fatGrams = Math.round((targetCalories * fatRatio) / 9);

    return {
        protein: proteinGrams,
        carbs: carbGrams,
        fats: fatGrams,
        proteinPercent: Math.round(proteinRatio * 100),
        carbsPercent: Math.round(carbRatio * 100),
        fatsPercent: Math.round(fatRatio * 100)
    };
}

function displayResults(bmr, tdee, targetCalories, goalDescription, macros) {
    // Update values
    document.getElementById('bmrValue').textContent = bmr.toLocaleString();
    document.getElementById('tdeeValue').textContent = tdee.toLocaleString();
    document.getElementById('targetValue').textContent = targetCalories.toLocaleString();
    document.getElementById('targetDescription').textContent = goalDescription;

    // Update macros
    document.getElementById('proteinValue').textContent = macros.protein + 'g';
    document.getElementById('carbsValue').textContent = macros.carbs + 'g';
    document.getElementById('fatsValue').textContent = macros.fats + 'g';

    // Update macro percentages
    document.querySelector('.macro.protein .macro-percent').textContent = macros.proteinPercent + '%';
    document.querySelector('.macro.carbs .macro-percent').textContent = macros.carbsPercent + '%';
    document.querySelector('.macro.fats .macro-percent').textContent = macros.fatsPercent + '%';

    // Show results section
    document.getElementById('results').style.display = 'block';

    // Smooth scroll to results
    document.getElementById('results').scrollIntoView({ 
        behavior: 'smooth', 
        block: 'start' 
    });
}

function resetForm() {
    // Hide results
    document.getElementById('results').style.display = 'none';
    
    // Reset form
    document.getElementById('calorieForm').reset();
    
    // Scroll back to top
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Add input validation feedback
document.querySelectorAll('input[type="number"]').forEach(input => {
    input.addEventListener('input', function() {
        if (this.value && (this.value < this.min || this.value > this.max)) {
            this.style.borderColor = '#e74c3c';
        } else {
            this.style.borderColor = '';
        }
    });
});
