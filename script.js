(() => {
    const EMAIL = 'ectilmiguel@gmail.com';
    const root = document.documentElement;
    const toastEl = document.getElementById('toast');
    let toastTimer;

    const toast = (msg) => {
        toastEl.textContent = msg;
        toastEl.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
    };

    // Tema: respeita a preferência do sistema até o usuário escolher manualmente
    try {
        if (!localStorage.getItem('theme') && matchMedia('(prefers-color-scheme: light)').matches) {
            root.dataset.theme = 'light';
        }
    } catch (e) { /* storage indisponível */ }

    document.getElementById('theme').addEventListener('click', () => {
        const next = root.dataset.theme === 'light' ? 'dark' : 'light';
        root.dataset.theme = next;
        try { localStorage.setItem('theme', next); } catch (e) { /* ignora */ }
    });

    // Copiar e-mail
    const copyBtn = document.getElementById('copy-email');
    const copyLabel = copyBtn.querySelector('span');
    copyBtn.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(EMAIL);
            copyLabel.textContent = 'Copiado!';
            toast('E-mail copiado');
        } catch (e) {
            toast(EMAIL);
        }
        setTimeout(() => { copyLabel.textContent = 'Copiar'; }, 2000);
    });

    // Compartilhar cartão
    document.getElementById('share').addEventListener('click', async () => {
        const data = {
            title: 'Miguel Ectil — Desenvolvedor Full Stack Pleno II',
            text: 'Cartão de apresentação de Miguel Ectil',
            url: location.href
        };
        if (navigator.share) {
            try { await navigator.share(data); } catch (e) { /* cancelado */ }
            return;
        }
        try {
            await navigator.clipboard.writeText(data.url);
            toast('Link copiado');
        } catch (e) {
            toast(data.url);
        }
    });

    document.getElementById('year').textContent = new Date().getFullYear();
})();
