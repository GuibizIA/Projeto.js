
function permitirApenasNumeros(campo) {
    campo.value = campo.value.replace(/\D/g, '');
}


function formatarData(campo) {
    let valor = campo.value.replace(/\D/g, '');
    if (valor.length > 2 && valor.length <= 4)
        campo.value = valor.replace(/(\d{2})(\d{1,2})/, '$1/$2');
    else if (valor.length > 4)
        campo.value = valor.replace(/(\d{2})(\d{2})(\d{1,4})/, '$1/$2/$3');
    else
        campo.value = valor;
}

function formatarCPF(campo) {
    let valor = campo.value.replace(/\D/g, '');
    valor = valor.replace(/(\d{3})(\d)/, '$1.$2');
    valor = valor.replace(/(\d{3})(\d)/, '$1.$2');
    valor = valor.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
    campo.value = valor;
}

function formatarTelefone(campo) {
    let valor = campo.value.replace(/\D/g, '');
    valor = valor.replace(/^(\d{2})(\d)/, '($1) $2');
    valor = valor.replace(/(\d{5})(\d{4})$/, '$1-$2');
    campo.value = valor;
}


function formatarCEP(campo) {
    let valor = campo.value.replace(/\D/g, '');
    valor = valor.replace(/^(\d{5})(\d)/, '$1-$2');
    campo.value = valor;
}


function marcarCampoInvalido(campo, condicao) {
    if (condicao)
        campo.classList.add('invalido');
    else
        campo.classList.remove('invalido');
}


document.addEventListener("DOMContentLoaded", () => {
    const idade = document.getElementById('idade');
    const quantidade = document.getElementById('quantidade');
    const dataNascimento = document.getElementById('dataNascimento');
    const cpf = document.getElementById('cpf');
    const telefone = document.getElementById('telefone');
    const cep = document.getElementById('cep');
    const enviar = document.getElementById('enviar');


    idade.addEventListener('input', () => permitirApenasNumeros(idade));
    quantidade.addEventListener('input', () => permitirApenasNumeros(quantidade));
    dataNascimento.addEventListener('input', () => formatarData(dataNascimento));
    cpf.addEventListener('input', () => formatarCPF(cpf));
    telefone.addEventListener('input', () => formatarTelefone(telefone));
    cep.addEventListener('input', () => formatarCEP(cep));


    enviar.addEventListener('click', (e) => {
        e.preventDefault();

        marcarCampoInvalido(idade, idade.value === '');
        marcarCampoInvalido(quantidade, quantidade.value === '');
        marcarCampoInvalido(dataNascimento, dataNascimento.value.length < 10);
        marcarCampoInvalido(cpf, cpf.value.length < 14);
        marcarCampoInvalido(telefone, telefone.value.length < 14);
        marcarCampoInvalido(cep, cep.value.length < 9);

        if (document.querySelectorAll('.invalido').length === 0) {
            alert('✅ Formulário enviado com sucesso!');
        } else {
            alert('⚠️ Verifique os campos destacados em vermelho.');
        }
    });
});


