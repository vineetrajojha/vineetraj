(async function () {
    const countSpan = document.getElementById('read-count');

    // Return if no element to update
    if (!countSpan) return;

    // Derive key from filename (e.g., 'my-post.html' -> 'my-post')
    const path = window.location.pathname;
    let filename = path.split('/').pop().replace('.html', '');

    // Fallback if root path
    if (!filename || filename === '/') filename = 'index';
    filename = filename.split('?')[0].split('#')[0];

    const namespace = 'vineetraj-blog';
    const key = `${namespace}-${filename}`;

    try {
        // Incr API: /count increments and returns new value
        // Using "incr.easrng.net"
        const url = `https://incr.easrng.net/count/${key}`;
        const res = await fetch(url);
        const data = await res.json();

        if (data.count !== undefined) {
            countSpan.innerText = `${data.count} reads`;
        }
    } catch (error) {
        console.error('Error fetching read count:', error);
        countSpan.innerText = 'reads'; // Fallback text
    }
})();
