const posts = [];

const postTitleInputNode = document.querySelector('.js-post-title-input');
const postTextInputNode = document.querySelector('.js-post-text-input');
const newPostBtnNode = document.querySelector('.js-new-post-btn');
const postsNode = document.querySelector('.js-posts');
const errorNode = document.querySelector('.js-error');

newPostBtnNode.addEventListener('click', function () {
    const postFromUser = getPostFromUser();
    //проверка на пустой пост
    if (postFromUser.title.trim() === '' || postFromUser.text.trim() === '') {
        errorNode.innerText = 'Заголовок и текст не могут быть пустыми';
        return;
    }


    // очищаем старую ошибку
    errorNode.innerText = '';

    // ✅ ПРОВЕРКА ЗАГОЛОВКА
    if (postFromUser.title.length > 100) {
        errorNode.innerText = 'Заголовок больше 100 символов';
        return;
    }

    // ✅ ПРОВЕРКА ТЕКСТА
    if (postFromUser.text.length > 200) {
        errorNode.innerText = 'Пост больше 200 символов';
        return;
    }

    // ✅ СОЗДАЁМ ДАТУ В НУЖНОМ ФОРМАТЕ
    const now = new Date();

    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const year = now.getFullYear();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');

    const date = `${day}.${month}.${year} ${hours}:${minutes}`;

    // ✅ ВСТАВЛЯЕМ ДАТУ В НАЧАЛО ТЕКСТА (чтобы выглядело как отдельная строка)
    postFromUser.text = `${date}\n${postFromUser.text}`;

    addPost(postFromUser);
    renderPosts();

    // очистка полей
    postTitleInputNode.value = '';
    postTextInputNode.value = '';
});



function getPostFromUser() {
    const title = postTitleInputNode.value;
    const text = postTextInputNode.value;
    return {
        title: title,
        text: text,
    };
}

function addPost({title, text}) {
    posts.push({
        title: title,
        text: text,
    });
}

function getPosts() {
    return posts;
}

function renderPosts() {
    const posts = getPosts();

    let postsHTML = '';
    
    posts.forEach(post => {
    const textWithDate = post.text.replace('\n', '<br>');

    postsHTML += `
        <div class="post">
            <p class="post__date">${textWithDate.split('<br>')[0]}</p>
            <p class="post__title">${post.title}</p>
            <p class="post__text">${textWithDate.split('<br>').slice(1).join('<br>')}</p>
        </div>
        `;
    });


    postsNode.innerHTML = postsHTML;
}