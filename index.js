const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

document.body.onload = function () {
    fetchDatabase()
        .then(database => {
            console.log(database);
            const latestPosts = database.articles.slice(-5) // get last 3 posts from articles array
            latestPosts.forEach(post => {
                appendArticleCard(post, 'latest-posts')
            });

        })
        .catch(err => console.error(err));
}

function appendArticleCard(metadata, containerId) {
    const container = document.getElementById(containerId)
    const cardElement = document.createElement('DIV')
    const date = new Date(metadata.date)
    const dateString = `${months[date.getMonth()]} ${date.getDay()}, ${date.getFullYear()}`
    cardElement.id = `${metadata.id}-card`
    cardElement.classList = 'article-card'
    cardElement.innerHTML = `<img class="article-card-img" src="/articles/${metadata.id}/banner.png" onerror="this.src='/assets/art/missing-image.jpg'"></img>
    <div class="article-card-body">
        <span class="article-card-title">${metadata.title}</span>
        <span class="article-card-date">${dateString}</span>
    </div>
`
    cardElement.onclick = function () {
        window.location = `/articles/${metadata.id}/`
    }
    container.appendChild(cardElement)
}

async function fetchDatabase() {
    const url = `https://api.npoint.io/37a12df35c9f3019668f`;
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error('Database not found');
    }

    const json = await response.text();
    return JSON.parse(json);
}