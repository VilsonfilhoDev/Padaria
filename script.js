const URL_API = "https://script.google.com/macros/s/AKfycbzrYdM8t4fkPa82gCd3kBvMAy1QA54o7LjJoNDe1B9706Ov8YvHd8zJaH6iSKguBys0Ww/exec";

// LOGIN
async function entrar() {
    const user = document.getElementById('user').value;
    const pass = document.getElementById('pass').value;
    const btn = document.querySelector('.btn-primary');

    if (!user || !pass) return alert("Preencha tudo!");
    btn.innerText = "VERIFICANDO...";

    try {
        const resp = await fetch(`${URL_API}?acao=login&user=${user}&pass=${pass}&t=${Date.now()}`);
        const data = await resp.json();

        if (data.sucesso) {
            localStorage.setItem('nome', data.nome);
            localStorage.setItem('cargo', data.cargo);
            window.location.href = (data.cargo === "Admin") ? "admin.html" : "padeiro.html";
        } else {
            alert("Senha incorreta!");
            btn.innerText = "ENTRAR NO FORNO";
        }
    } catch (e) {
        alert("Erro de conexão.");
        btn.innerText = "ENTRAR NO FORNO";
    }
}

// REGISTRAR PRODUÇÃO
async function finalizarFornada(nomeProduto, temperatura) {
    const dados = {
        acao: "registroProducao",
        nome: localStorage.getItem('nome') || "Padeiro",
        produto: nomeProduto,
        temp: temperatura
    };

    try {
        await fetch(URL_API, {
            method: 'POST',
            mode: 'no-cors',
            body: JSON.stringify(dados)
        });
        alert("✅ Fornada de " + nomeProduto + " registrada!");
        location.reload();
    } catch (e) {
        alert("Erro ao salvar.");
    }
}