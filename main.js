const form = document.querySelector('form')
const inputDescricaoTransacao = document.querySelector('#descricao')
const inputValorTransacao = document.querySelector('#valor')
const inputTipoTransacao = document.querySelectorAll('.container-tipos input[type="radio"]')
const selectCategoriaTransacao = document.querySelector('#categoria')
const pMensagemErro = document.querySelector('#erro-descricao')
let listaTransacoes = []

form.addEventListener('submit', function(e) {
    e.preventDefault()

    if (inputDescricaoTransacao.value.length >= 3) {
        adicionaTransacao()
        atualizaListaTransacoes()
        atualiazaTotalReceitas()
        atualiazaTotalDespesas()
        atualizaSaldoAtual()
        atualizaTransacoes()
        pMensagemErro.style.display = 'none'
        inputDescricaoTransacao.classList.remove('erro-input')
    } else {
        pMensagemErro.style.display = 'block'
        inputDescricaoTransacao.classList.add('erro-input')
    }
    
    inputDescricaoTransacao.value = ''
    inputValorTransacao.value = ''
    inputTipoTransacao.forEach(radio => radio.checked = false)
    selectCategoriaTransacao.selectedIndex = 0

    document.querySelector('#radioPadrao').checked = true
})

function adicionaTransacao() {
    const tipoSelecionado = [...inputTipoTransacao].find(radio => radio.checked)

    listaTransacoes.push({
        descricaoTransacao: inputDescricaoTransacao.value,
        valorTransacao: parseFloat(inputValorTransacao.value.replace(',', '.')),
        tipoTransacao: tipoSelecionado ? tipoSelecionado.value : '',
        categoriaTransacao: selectCategoriaTransacao.value
    })
}

function atualizaListaTransacoes() {
    const tbody = document.querySelector('tbody')

    tbody.innerHTML = ''

    for (let i = 0; i < listaTransacoes.length; i++) {
        let novaLinha = document.createElement('tr')

        let colunaData = document.createElement('td')
        let colunaDescricao = document.createElement('td')
        let colunaCategoria = document.createElement('td')
        let colunaValor = document.createElement('td')
        let colunaAcoes = document.createElement('td')

        const data = new Date().toLocaleDateString()
        colunaData.textContent = data
        colunaDescricao.textContent = listaTransacoes[i].descricaoTransacao
        colunaCategoria.textContent = listaTransacoes[i].categoriaTransacao
        let valor = listaTransacoes[i].valorTransacao
        let valorFormatado = valor.toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'})
        if (listaTransacoes[i].tipoTransacao === 'receita') {
            colunaValor.classList.add('positive')
            colunaValor.textContent = `+ ${valorFormatado}`
        } else if  (listaTransacoes[i].tipoTransacao === 'despesa') {
            colunaValor.classList.add('negative')
            colunaValor.textContent = `- ${valorFormatado}`
        }
        let botaoExcluir = document.createElement('button')
        botaoExcluir.classList.add('btn-excluir')
        botaoExcluir.textContent = 'Excluir'
        colunaAcoes.appendChild(botaoExcluir)

        novaLinha.appendChild(colunaData)
        novaLinha.appendChild(colunaDescricao)
        novaLinha.appendChild(colunaCategoria)
        novaLinha.appendChild(colunaValor)
        novaLinha.appendChild(colunaAcoes)

        tbody.appendChild(novaLinha)

        botaoExcluir.dataset.index = i;
        botaoExcluir.addEventListener('click', function() {
            removeTransacao(parseInt(this.dataset.index));
        });
    }
}

function atualiazaTotalReceitas() {
    const pTotalReceitas = document.querySelector('#total-receitas')

    let totalReceitas = 0

    for (let i = 0; i < listaTransacoes.length; i++) {
        if (listaTransacoes[i].tipoTransacao === 'receita') {
            totalReceitas += listaTransacoes[i].valorTransacao
        }
    }

    pTotalReceitas.textContent = `${totalReceitas.toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'})}`
}

function atualiazaTotalDespesas() {
    const pTotalDespesas = document.querySelector('#total-despesas')

    let totalDespesas = 0

    for (let i = 0; i < listaTransacoes.length; i++) {
        if (listaTransacoes[i].tipoTransacao === 'despesa') {
            totalDespesas += listaTransacoes[i].valorTransacao
        }
    }

    pTotalDespesas.textContent = `${totalDespesas.toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'})}`
}

function atualizaSaldoAtual() {
    let pSaldoAtual = document.querySelector('#saldo-atual')

    let saldoAtual = 0

    for (let i = 0; i < listaTransacoes.length; i++) {
        if (listaTransacoes[i].tipoTransacao === 'receita') {
            saldoAtual += listaTransacoes[i].valorTransacao
        } else if (listaTransacoes[i].tipoTransacao === 'despesa') {
            saldoAtual -= listaTransacoes[i].valorTransacao
        }
    }

    pSaldoAtual.classList.remove('positive', 'negative')

    if (saldoAtual >= 0) {
        pSaldoAtual.classList.add('positive')
    } else {
        pSaldoAtual.classList.add('negative')
    }

    pSaldoAtual.textContent = `${Math.abs(saldoAtual).toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'})}`
}

function atualizaTransacoes() {
    const pTransacoes = document.querySelector('#transacoes')

    pTransacoes.innerHTML = listaTransacoes.length
}

function removeTransacao(i) {
    listaTransacoes.splice(i, 1)
    atualizaListaTransacoes()  
    atualiazaTotalReceitas()
    atualiazaTotalDespesas()
    atualizaSaldoAtual()
    atualizaTransacoes()            
}