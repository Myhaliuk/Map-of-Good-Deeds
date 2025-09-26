// Основна логіка для Карти Добрих Справ

const goodDeeds = [
    {
        name: "Олена",
        deed: "Подарувала книги місцевій бібліотеці",
        media: null,
        comments: [],
        ratings: []
    },
    {
        name: "Ігор",
        deed: "Допоміг сусіду з покупками",
        media: null,
        comments: [],
        ratings: []
    },
    {
        name: "Марія",
        deed: "Погодувала безпритульних тварин",
        media: null,
        comments: [],
        ratings: []
    }
];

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

    // Додаємо обробники для форм коментарів
    document.querySelectorAll('.comment-form').forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const idx = +form.getAttribute('data-idx');
            const comment = form.comment.value.trim();
            const rating = +form.rating.value;
            if(comment) goodDeeds[idx].comments.push(comment);
            if(rating) goodDeeds[idx].ratings.push(rating);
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

showListBtn.addEventListener('click', () => {
    showListBtn.classList.add('active');
    showAddBtn.classList.remove('active');
    addSection.style.display = 'none';
    listSection.style.display = '';
    renderGoodDeeds();
});

document.querySelector('form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Дякуємо за вашу добру справу! (Форма ще не підключена до серверу)');
});