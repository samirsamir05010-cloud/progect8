
const students = [
    { name: 'Алина', score: 95, id: 1 },
    { name: 'Бекзат', score: 72, id: 2 },
    { name: 'Даниэль', score: 48, id: 3 }
];

const studentCount = document.getElementById('studentCount');
const ballNumber = document.getElementById('ballNumber');

const studentInput = document.getElementById('StudentInput');
const ballInput = document.getElementById('ballInput');

const add = document.getElementById('add');
const search = document.getElementById('search');
const divStudent = document.getElementById('divStudent');
const sort = document.getElementById('sort');

function renderStudents() {
    divStudent.textContent = '';

    let filtered = students.filter(student =>
        student.name.toLowerCase().includes(search.value.trim().toLowerCase())
    );

    if (sort.value === 'high') {
        filtered.sort((a, b) => b.score - a.score);
    }

    if (sort.value === 'low') {
        filtered.sort((a, b) => a.score - b.score);
    }

    for (let i = 0; i < filtered.length; i++) {
        const student = filtered[i];

        const div = document.createElement('div');
        const name = document.createElement('h3');
        const id = document.createElement('p');
        const score = document.createElement('p');
        const status = document.createElement('p');
        const remove = document.createElement('button');

        name.textContent = student.name;
        id.textContent = 'ID: ' + student.id;
        score.textContent = student.score + '/100';

        if (student.score >= 80) {
            status.textContent = 'Отлично';
        } else if (student.score >= 50) {
            status.textContent = 'Зачёт';
        } else {
            status.textContent = 'Не зачёт';
        }

        remove.textContent = 'Удалить';

        remove.addEventListener('click', () => {
            const index = students.findIndex(s => s.id === student.id);

            if (index !== -1) {
                students.splice(index, 1);
            }

            renderStudents();
        });

        div.append(name, id, score, status, remove);
        divStudent.append(div);
    }

    studentCount.textContent = students.length;

    const total = students.reduce((sum, student) => {
        return sum + student.score;
    }, 0);

    ballNumber.textContent = students.length
        ? (total / students.length).toFixed(1)
        : '0.0';
}

add.addEventListener('click', () => {
    const name = studentInput.value.trim();
    const score = Number(ballInput.value);

    if (
        name === '' ||
        ballInput.value === '' ||
        Number.isNaN(score) ||
        score < 0 ||
        score > 100
    ) {
        alert('Проверьте данные!');
        return;
    }

    const id = Math.max(0, ...students.map(s => s.id)) + 1;

    students.push({
        name: name,
        score: score,
        id: id
    });

    studentInput.value = '';
    ballInput.value = '';

    renderStudents();
});

search.addEventListener('input', renderStudents);

sort.addEventListener('change', renderStudents);

renderStudents();
