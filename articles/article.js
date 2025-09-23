const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

async function fetchDatabase() {
    const url = `https://api.npoint.io/37a12df35c9f3019668f`;
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error('Database not found');
    }

    const json = await response.text();
    return JSON.parse(json);
}

async function fetchArticleMetadata(articleId) {
    // get all relevant data
    const database = await fetchDatabase() //get database
    const articles = database.articles; // all articles
    const metadata = articles.find(({ id }) => id === articleId) //specific article being looked up
    const authorData = database.authors[metadata.author_id] // connected author
    const date = new Date(metadata.date)
    const latestPosts = database.articles.slice(-5) // get last 3 posts from articles array

    // fill out article page
    // webpage title, main article title, images, sidebar
    document.getElementById('header-title').innerHTML = metadata.title
    document.getElementById('header-author').innerHTML = metadata.author
    document.getElementById('header-date').innerHTML = `${months[date.getMonth()]} ${date.getDay()}, ${date.getFullYear()}`
    const authorImgElement = document.getElementById('sidebar-author-image')
    authorImgElement.src = '/assets/authors/louis-harrison.png'
    authorImgElement.dataset.authorId = metadata.author_id
    const authorElement = document.getElementById('sidebar-author')
    authorElement.innerHTML = metadata.author
    authorElement.dataset.authorId = metadata.author_id
    document.getElementById('sidebar-author-bio').innerHTML = authorData.bio
    document.title = metadata.title

    // "latest posts" section in sidebar
    latestPosts.forEach(post => {
        appendArticleList(post, 'latest-posts-list')
    });
}

function appendArticleList(metadata, containerId) {
    const container = document.getElementById(containerId)
    const listElement = document.createElement('SPAN')
    listElement.classList = 'article-list-item'
    listElement.innerHTML = metadata.title
    listElement.onclick = function () {
        window.location = `/articles/${metadata.id}/`
    }
    container.appendChild(listElement)
}