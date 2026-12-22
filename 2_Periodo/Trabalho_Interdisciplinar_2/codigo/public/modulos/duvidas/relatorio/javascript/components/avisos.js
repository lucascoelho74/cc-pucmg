function mostrarToast(mensagem) {
    document.getElementById('toast-texto').textContent = mensagem;
    bootstrap.Toast.getOrCreateInstance(document.getElementById('toast'), { delay: 4000 }).show();
}

function esconderErroServidor() {
    const area = document.getElementById('aviso-servidor');
    area.hidden = true;
    area.innerHTML = '';
}

function mostrarErroServidor() {
    const area = document.getElementById('aviso-servidor');
    area.hidden = false;
    area.innerHTML = `
        <div class="alert alert-danger" role="alert">
            <p class="fw-semibold mb-1">Não foi possível falar com o servidor</p>
            <p class="mb-0">Confira se o servidor está rodando (npm start, porta 3000) e recarregue a página.</p>
        </div>`;
}
