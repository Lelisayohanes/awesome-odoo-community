let siteData = null;
let docsData = null;

async function loadJSONFiles() {
    try {
        const [siteResponse, docsResponse] = await Promise.all([
            fetch('data/site.json'),
            fetch('data/docs.json')
        ]);
        siteData = await siteResponse.json();
        docsData = await docsResponse.json();
        renderSiteInfo();
        renderNavigation();
        renderSections();
        setupScrollSpy();
    } catch (error) {
        console.error('Error loading JSON files:', error);
    }
}

function renderSiteInfo() {
    document.title = siteData.title;
    document.getElementById('site-title').textContent = siteData.title;
    document.getElementById('site-description').textContent = siteData.description;
    const githubLink = document.getElementById('github-link');
    githubLink.href = siteData.github;
    if (!siteData.github) {
        githubLink.style.display = 'none';
    }
}

function renderNavigation() {
    const nav = document.getElementById('sidebar-nav');
    nav.innerHTML = '';
    docsData.sections.forEach(section => {
        const navItem = document.createElement('a');
        navItem.href = `#${section.id}`;
        navItem.className = 'nav-item';
        navItem.textContent = section.title;
        navItem.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.getElementById(section.id);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
        nav.appendChild(navItem);
    });
}

function renderSections() {
    const mainContent = document.getElementById('main-content');
    mainContent.innerHTML = '';
    docsData.sections.forEach(section => {
        const sectionEl = document.createElement('section');
        sectionEl.id = section.id;
        sectionEl.className = 'section';
        const title = document.createElement('h2');
        title.textContent = section.title;
        sectionEl.appendChild(title);
        const content = renderContentByType(section);
        if (content) {
            sectionEl.appendChild(content);
        }
        mainContent.appendChild(sectionEl);
    });
}

function renderContentByType(section) {
    const wrapper = document.createElement('div');
    switch (section.type) {
        case 'text':
            const p = document.createElement('p');
            p.textContent = section.content;
            wrapper.appendChild(p);
            break;
        case 'list':
            const ul = document.createElement('ul');
            section.content.forEach(item => {
                const li = document.createElement('li');
                li.textContent = item;
                ul.appendChild(li);
            });
            wrapper.appendChild(ul);
            break;
        case 'steps':
            const ol = document.createElement('ol');
            section.content.forEach(item => {
                const li = document.createElement('li');
                li.textContent = item;
                ol.appendChild(li);
            });
            wrapper.appendChild(ol);
            break;
        case 'code':
            const codeBlock = document.createElement('div');
            codeBlock.className = 'code-block';
            const pre = document.createElement('pre');
            const code = document.createElement('code');
            code.textContent = section.content;
            pre.appendChild(code);
            codeBlock.appendChild(pre);
            wrapper.appendChild(codeBlock);
            break;
        case 'table':
            const table = document.createElement('table');
            const thead = document.createElement('thead');
            const headerRow = document.createElement('tr');
            section.headers.forEach(header => {
                const th = document.createElement('th');
                th.textContent = header;
                headerRow.appendChild(th);
            });
            thead.appendChild(headerRow);
            table.appendChild(thead);
            const tbody = document.createElement('tbody');
            section.rows.forEach(row => {
                const tr = document.createElement('tr');
                row.forEach(cell => {
                    const td = document.createElement('td');
                    td.textContent = cell;
                    tr.appendChild(td);
                });
                tbody.appendChild(tr);
            });
            table.appendChild(tbody);
            wrapper.appendChild(table);
            break;
        case 'image':
            const img = document.createElement('img');
            img.src = section.src;
            img.alt = section.alt || '';
            if (section.width) img.style.width = section.width;
            wrapper.appendChild(img);
            break;
    }
    return wrapper;
}

function setupScrollSpy() {
    const sections = docsData.sections.map(s => document.getElementById(s.id));
    const navItems = Array.from(document.querySelectorAll('.nav-item'));
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                navItems.forEach(item => {
                    item.classList.remove('active');
                    if (item.getAttribute('href') === `#${id}`) {
                        item.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);
    sections.forEach(section => {
        if (section) observer.observe(section);
    });
}

document.addEventListener('DOMContentLoaded', loadJSONFiles);
