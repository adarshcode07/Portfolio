       let state = JSON.parse(localStorage.getItem('beastfit') || 'null') || {
            workouts: {},   // { "Monday": ["Bench Press 3x10", ...], ... }
            totalCount: 0
        };
 
        let selectedDay = null;
 
        // ─── Persist ─────────────────────────────────────────────
        function save() {
            localStorage.setItem('beastfit', JSON.stringify(state));
        }
 
        // ─── Navbar hamburger ────────────────────────────────────
        document.getElementById('menuBtn').addEventListener('click', () => {
            document.getElementById('menuBtn').classList.toggle('active');
            document.getElementById('navLinks').classList.toggle('active');
        });
 
        // ─── Day selection ───────────────────────────────────────
        document.querySelectorAll('.weekday-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.weekday-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                selectedDay = btn.dataset.day;
                renderDayPanel();
            });
        });
 
        function renderDayPanel() {
            const title = document.getElementById('selectedDayTitle');
            const info = document.getElementById('dayInfo');
            const log = document.getElementById('workoutLog');
            const addRow = document.getElementById('addRow');
 
            if (!selectedDay) return;
 
            const entries = state.workouts[selectedDay] || [];
            title.textContent = `📅 ${selectedDay}`;
            info.textContent = entries.length === 0 ? 'No workouts logged yet for this day.' : `${entries.length} exercise(s) logged`;
            addRow.style.display = 'flex';
 
            log.innerHTML = '';
            entries.forEach((entry, i) => {
                const li = document.createElement('li');
                li.innerHTML = `<span>💪 ${entry}</span>
                    <button onclick="removeEntry('${selectedDay}', ${i})">✕</button>`;
                log.appendChild(li);
            });
        }
 
        // ─── Add exercise ────────────────────────────────────────
        document.getElementById('addExerciseBtn').addEventListener('click', addExercise);
        document.getElementById('workoutInput').addEventListener('keydown', e => {
            if (e.key === 'Enter') addExercise();
        });
 
        function addExercise() {
            const input = document.getElementById('workoutInput');
            const val = input.value.trim();
            if (!val || !selectedDay) return;
            if (!state.workouts[selectedDay]) state.workouts[selectedDay] = [];
            state.workouts[selectedDay].push(val);
            input.value = '';
            save();
            updateStats();
            renderDayPanel();
        }
 
        // ─── Log Workout button (quick +1) ───────────────────────
        document.getElementById('logWorkoutBtn').addEventListener('click', () => {
            state.totalCount++;
            save();
            updateStats();
            // bounce animation
            const btn = document.getElementById('logWorkoutBtn');
            btn.style.transform = 'scale(1.12)';
            setTimeout(() => btn.style.transform = '', 200);
        });
 
        // ─── Remove single entry ─────────────────────────────────
        function removeEntry(day, index) {
            state.workouts[day].splice(index, 1);
            save();
            updateStats();
            renderDayPanel();
        }
 
        // ─── Reset ───────────────────────────────────────────────
        document.getElementById('resetBtn').addEventListener('click', () => {
            if (!confirm('Reset all workout data?')) return;
            state = { workouts: {}, totalCount: 0 };
            selectedDay = null;
            document.querySelectorAll('.weekday-btn').forEach(b => b.classList.remove('active'));
            document.getElementById('addRow').style.display = 'none';
            document.getElementById('selectedDayTitle').textContent = 'Select a day to log your workouts';
            document.getElementById('dayInfo').textContent = 'Click a day above to get started.';
            document.getElementById('workoutLog').innerHTML = '';
            save();
            updateStats();
        });
 
        // ─── Stats ───────────────────────────────────────────────
        function updateStats() {
            const allEntries = Object.values(state.workouts).flat();
            const daysLogged = Object.keys(state.workouts).filter(d => state.workouts[d].length > 0).length;
            document.getElementById('totalCount').textContent = state.totalCount;
            document.getElementById('daysLogged').textContent = daysLogged;
            // "This week" = total distinct exercises across all days
            document.getElementById('weekCount').textContent = allEntries.length;
        }
 
        // ─── Init ────────────────────────────────────────────────
        updateStats();