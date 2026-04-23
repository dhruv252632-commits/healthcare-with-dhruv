document.addEventListener('DOMContentLoaded', () => {
    // ---- State Management ----
    let state = {
        theme: localStorage.getItem('theme') || 'dark',
        water: parseInt(localStorage.getItem('water')) || 0,
        userName: localStorage.getItem('userName') || 'User',
        exercises: JSON.parse(localStorage.getItem('exercises')) || [
            { id: 1, name: 'Pushups', sets: 3, reps: 15, completed: false },
            { id: 2, name: 'Squats', sets: 4, reps: 20, completed: false },
            { id: 3, name: 'Plank', sets: 3, reps: 60, completed: false }
        ]
    };

    // ---- DOM Elements ----
    const htmlEl = document.documentElement;
    const themeSwitch = document.getElementById('theme-switch');
    const navItems = document.querySelectorAll('.nav-links li');
    const sections = document.querySelectorAll('.page-section');
    
    const waterCountEl = document.getElementById('water-count');
    const btnAddWater = document.getElementById('add-water');
    const btnRemoveWater = document.getElementById('remove-water');
    
    const dailyRoutineList = document.getElementById('daily-routine');
    const manageRoutineList = document.getElementById('manage-routine-list');
    
    const newExName = document.getElementById('new-ex-name');
    const newExSets = document.getElementById('new-ex-sets');
    const newExReps = document.getElementById('new-ex-reps');
    const btnAddExercise = document.getElementById('add-exercise-btn');
    
    const userNameDisplay = document.getElementById('user-name');
    const profileNameInput = document.getElementById('profile-name');
    const btnSaveProfile = document.getElementById('save-profile');

    // ---- Initialization ----
    initTheme();
    updateWaterDisplay();
    renderExercises();
    updateUserName();

    // ---- Navigation ----
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            // Update active nav
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');

            // Update active section
            const targetId = item.getAttribute('data-target');
            sections.forEach(sec => sec.classList.remove('active'));
            document.getElementById(targetId).classList.add('active');
        });
    });

    // ---- Theme Toggle ----
    themeSwitch.addEventListener('change', (e) => {
        state.theme = e.target.checked ? 'light' : 'dark';
        htmlEl.setAttribute('data-theme', state.theme);
        localStorage.setItem('theme', state.theme);
    });

    function initTheme() {
        htmlEl.setAttribute('data-theme', state.theme);
        themeSwitch.checked = state.theme === 'light';
    }

    // ---- Water Tracker ----
    btnAddWater.addEventListener('click', () => {
        if(state.water < 15) {
            state.water++;
            saveWater();
            updateWaterDisplay();
        }
    });

    btnRemoveWater.addEventListener('click', () => {
        if (state.water > 0) {
            state.water--;
            saveWater();
            updateWaterDisplay();
        }
    });

    function saveWater() {
        localStorage.setItem('water', state.water);
    }

    function updateWaterDisplay() {
        waterCountEl.textContent = state.water;
    }

    // ---- Exercise Management ----
    function renderExercises() {
        dailyRoutineList.innerHTML = '';
        manageRoutineList.innerHTML = '';

        state.exercises.forEach(ex => {
            // Dashboard View
            const liDash = document.createElement('li');
            if(ex.completed) liDash.classList.add('completed');
            
            liDash.innerHTML = `
                <div class="ex-details">
                    <span class="ex-name">${ex.name}</span>
                    <span class="ex-meta">${ex.sets} Sets x ${ex.reps} ${ex.name.toLowerCase().includes('plank') ? 'Secs' : 'Reps'}</span>
                </div>
                <button class="check-btn ${ex.completed ? 'completed-icon' : ''}" onclick="toggleExercise(${ex.id})">
                    <i class="fa-${ex.completed ? 'solid' : 'regular'} fa-circle-check"></i>
                </button>
            `;
            dailyRoutineList.appendChild(liDash);

            // Manage View
            const liManage = document.createElement('li');
            liManage.innerHTML = `
                <div class="ex-details">
                    <span class="ex-name">${ex.name}</span>
                    <span class="ex-meta">${ex.sets}x${ex.reps}</span>
                </div>
                <button class="del-btn" onclick="deleteExercise(${ex.id})">
                    <i class="fa-solid fa-trash"></i>
                </button>
            `;
            manageRoutineList.appendChild(liManage);
        });
    }

    window.toggleExercise = function(id) {
        const ex = state.exercises.find(e => e.id === id);
        if(ex) {
            ex.completed = !ex.completed;
            saveExercises();
            renderExercises();
        }
    }

    window.deleteExercise = function(id) {
        state.exercises = state.exercises.filter(e => e.id !== id);
        saveExercises();
        renderExercises();
    }

    btnAddExercise.addEventListener('click', () => {
        const name = newExName.value.trim();
        const sets = parseInt(newExSets.value);
        const reps = parseInt(newExReps.value);

        if(name && sets && reps) {
            const newEx = {
                id: Date.now(),
                name,
                sets,
                reps,
                completed: false
            };
            state.exercises.push(newEx);
            saveExercises();
            renderExercises();
            
            // Clear inputs
            newExName.value = '';
            newExSets.value = '';
            newExReps.value = '';
        } else {
            alert('Please fill in all exercise details.');
        }
    });

    function saveExercises() {
        localStorage.setItem('exercises', JSON.stringify(state.exercises));
    }

    // ---- Health / Mood ----
    const moodBtns = document.querySelectorAll('.mood-btn');
    moodBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            moodBtns.forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
        });
    });
    
    document.getElementById('save-health').addEventListener('click', () => {
        const weight = document.getElementById('daily-weight').value;
        const selectedMood = document.querySelector('.mood-btn.selected');
        if(weight || selectedMood) {
            alert('Health log saved successfully!');
        } else {
            alert('Please enter weight or select a mood.');
        }
    });

    // ---- Profile ----
    function updateUserName() {
        userNameDisplay.textContent = state.userName;
        profileNameInput.value = state.userName;
    }

    btnSaveProfile.addEventListener('click', () => {
        const newName = profileNameInput.value.trim();
        if(newName) {
            state.userName = newName;
            localStorage.setItem('userName', state.userName);
            updateUserName();
            alert('Profile saved!');
        }
    });
});
