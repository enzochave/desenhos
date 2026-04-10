const divLista = document.getElementById("lista")
const nome = document.getElementById("nome")
const url = document.getElementById("url")
const link = document.getElementById("link")
let desenhos = []
let urls = []
let links = []


function contar() {
    const qtde = desenhos.length
    alert(`Existem ${qtde} desenhos na lista`)
}

function verificarExistencia() {
    const nome = prompt("Digite o nome do desenho")
    const existe = desenhos.includes(nome)

    if (existe) {
        alert(`O desenho ${nome} existe na lista`)
    } else {
        alert(`O desenho ${nome} não existe na lista`)
    }
}

function adicionarAoFinal() {
    desenhos.push(nome.value)
    urls.push(url.value)
    links.push(link.value)  

    nome.value = ""
    url.value = ""
    link.value = ""

    mostrarDesenhaNaPagina()
    salvarLocalStorage()
    
}

function adicionarComeco() {

    desenhos.unshift(nome.value)
    urls.unshift(url.value)
    links.unshift(link.value)

    nome.value = ""
    url.value = ""
    link.value = ""

    mostrarDesenhaNaPagina()
    salvarLocalStorage()
}

function removerOUltimo() {
    desenhos.pop()
    urls.pop()
    links.pop()

    mostrarDesenhaNaPagina()
    salvarLocalStorage()
}

function removerOPrimeiro() {
    desenhos.shift()
    urls.shift()
    links.shift()

    mostrarDesenhaNaPagina()
    salvarLocalStorage()
}


const p = document.getElementById('mensagem')
// Prezado(a) aluno(a) não alterar essa parte do código
function mostraEscondeMensagem() {
    

    if (desenhos.length > 0) {
        p.style.display = 'none'
        divLista.style.display = 'flex'
    } else {
        p.style.display = 'block'
        divLista.style.display = 'none'
    }
}

function mostrarDesenhaNaPagina() {
    divLista.style.display = 'flex'
    divLista.innerHTML = ""
    p.style.display = 'none'
    
    for (let i=0; i < desenhos.length; i++) {

        const desenho = desenhos[i]
        const url = urls[i]
        const link = links[i]

        const div = document.createElement('div')
        div.setAttribute('id', 'item')   

        // 🔥 clique para abrir YouTube
        div.onclick = function () {
            if (link) {
                window.open(link, "_blank")
            }
        }
        
        const h3 = document.createElement('h3')
        h3.textContent = desenho

        const img = document.createElement('img')

        img.setAttribute('src', url)

        div.appendChild(h3)
        div.appendChild(img)

        divLista.appendChild(div)
    }
}

function salvarLocalStorage() {
    window.localStorage.setItem('desenhos', JSON.stringify(desenhos))
    window.localStorage.setItem('urls', JSON.stringify(urls))
    window.localStorage.setItem('links', JSON.stringify(links))    
}

function recarregarLocalStorage() {
    if (window.localStorage.getItem('desenhos')){
        desenhos = JSON.parse(window.localStorage.getItem('desenhos'))
        urls = JSON.parse(window.localStorage.getItem('urls'))
        links = JSON.parse(window.localStorage.getItem('links'))
    }
}
recarregarLocalStorage()
mostrarDesenhaNaPagina()           
mostraEscondeMensagem()