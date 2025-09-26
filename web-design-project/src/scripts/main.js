// Основна логіка для Карти Добрих Справ

let goodDeeds = [];

async function fetchGoodDeeds() {
    const res = await fetch('http://localhost:3000/api/good-deeds');
    goodDeeds = await res.json();
}

function renderGoodDeeds() {
    const list = document.getElementById('good-deeds-list');
    if (!list) return;
    list.innerHTML = goodDeeds.map((item, idx) => {
        const avgRating = item.ratings.length ? (item.ratings.reduce((a,b)=>a+b,0)/item.ratings.length).toFixed(1) : '—';
        return `
        <div class="good-deed-item">
            <strong>${item.name}:</strong> ${item.deed}<br>
            <span>Середня оцінка: <b>${avgRating}</b></span>
            <div class="comments">
                <b>Коментарі:</b>
                <ul>${item.comments.map(c => `<li>${c}</li>`).join('')}</ul>
            </div>
            <form class="comment-form" data-idx="${idx}">
                <input type="text" name="comment" placeholder="Залишити коментар" required>
                <select name="rating" required>
                    <option value="">Оцінка</option>
                    <option value="5">5</option>
                    <option value="4">4</option>
                    <option value="3">3</option>
                    <option value="2">2</option>
                    <option value="1">1</option>
                </select>
                <button type="submit">Надіслати</button>
            </form>
        </div>
        `;
    }).join('');

    document.querySelectorAll('.comment-form').forEach(form => {
        form.addEventListener('submit', async function(e) {
            e.preventDefault();
            const idx = +form.getAttribute('data-idx');
            const comment = form.comment.value.trim();
            const rating = +form.rating.value;
            await fetch('http://localhost:3000/api/good-deeds/comment', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ idx, comment, rating })
            });
            await fetchGoodDeeds();
            renderGoodDeeds();
        });
    });
}

// Перемикання вкладок
const showAddBtn = document.getElementById('show-add');
const showListBtn = document.getElementById('show-list');
const addSection = document.getElementById('add-good-deed');
const listSection = document.getElementById('list-good-deeds');

showAddBtn.addEventListener('click', () => {
    showAddBtn.classList.add('active');
    showListBtn.classList.remove('active');
    addSection.style.display = '';
    listSection.style.display = 'none';
});

showListBtn.addEventListener('click', async () => {
    showListBtn.classList.add('active');
    showAddBtn.classList.remove('active');
    addSection.style.display = 'none';
    listSection.style.display = '';
    await fetchGoodDeeds();
    renderGoodDeeds();
});

document.querySelector('form').addEventListener('submit', async function(e) {
    e.preventDefault();
    const name = this.querySelector('input[placeholder*="ім\'я"]').value.trim();
    const deed = this.querySelector('input[placeholder*="добру справу"]').value.trim();
    // media не реалізовано
    if(name && deed) {
        await fetch('http://localhost:3000/api/good-deeds', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, deed, media: null, comments: [], ratings: [] })
        });
        alert('Дякуємо за вашу добру справу!');
        this.reset();
        await fetchGoodDeeds();
        renderGoodDeeds();
        // Перемикаємо вкладку на "Переглянути добрі справи"
        showListBtn.classList.add('active');
        showAddBtn.classList.remove('active');
        addSection.style.display = 'none';
        listSection.style.display = '';
    }
});