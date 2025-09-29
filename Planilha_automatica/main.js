    const inputPedido = document.getElementById("pedido")
    const inputNF = document.getElementById("NF")

    //NOME, REFERENCIA, COR
    const inputNome = document.getElementById("nome")
    const inputRef = document.getElementById("ref")
    const inputCor = document.getElementById("cor")
    const inputTamQtd = document.querySelector(".qtd")


    //TAMANHOS
    const btnLetra = document.getElementById("letra")
    const btnNumero = document.getElementById("numero")
    const btnSapato = document.getElementById("sapato")
    const btnMeia = document.getElementById("meia")

    //SUBMIT
    const btnSubmit = document.getElementById("submit")

    //PAINEIS
    const painelLetra = document.getElementById("painelLetra")
    const painelNumero = document.getElementById("painelNumero")
    const painelSapato = document.getElementById("painelSapato")
    const painelMeia = document.getElementById("painelMeia")

    //CORES
    const cinza = "#393939ff"
    const preto = "#000000ff"
    const branco = "#f0f8ffff"

    //TEMPLATE
    const template = document.getElementById("template")




    function trocaTamanho() {

        // terao as 4 abas de numeros representada por aba
        // se aba for 0 exibe apenas Letra
        // se aba for 1 exibe apenas Numero
        // se aba for 2 exibe apenas Sapato
        // se aba for 3 exibe apenas Meia

        //cada botao troca o valor de aba
        //aba começa em 0 = letra

        let aba = 1

        btnLetra.addEventListener("click", () => {
            aba = 1
            console.log(aba)
            
            if(aba === 1) {
                painelLetra.style.display = "flex"
                btnLetra.style.backgroundColor = cinza
                btnLetra.style.color = branco

                painelNumero.style.display = "none"
                btnNumero.style.backgroundColor = "transparent"
                btnNumero.style.color = preto

                painelSapato.style.display = "none"
                btnSapato.style.backgroundColor = "transparent"
                btnSapato.style.color = preto

                painelMeia.style.display = "none"
                btnMeia.style.backgroundColor = "transparent"
                btnMeia.style.color = preto

            }
        })
        btnNumero.addEventListener("click", () => {
            aba = 2
            console.log(aba)
            if(aba === 2) {
                painelLetra.style.display = "none"
                btnLetra.style.backgroundColor = "transparent"
                btnLetra.style.color = preto

                painelNumero.style.display = "flex"
                btnNumero.style.backgroundColor = cinza
                btnNumero.style.color = branco

                painelSapato.style.display = "none"
                btnSapato.style.backgroundColor = "transparent"
                btnSapato.style.color = preto

                painelMeia.style.display = "none"
                btnMeia.style.backgroundColor = "transparent"
                btnMeia.style.color = preto
            }
        })
        btnSapato.addEventListener("click", () => {
            aba = 3
            console.log(aba)
            if(aba === 3) {
                painelLetra.style.display = "none"
                btnLetra.style.backgroundColor = "transparent"
                btnLetra.style.color = preto

                painelNumero.style.display = "none"
                btnNumero.style.backgroundColor = "transparent"
                btnNumero.style.color = preto

                painelSapato.style.display = "flex"
                btnSapato.style.backgroundColor = cinza
                btnSapato.style.color = branco

                painelMeia.style.display = "none"
                btnMeia.style.backgroundColor = "transparent"
                btnMeia.style.color = preto
            }
        })
        btnMeia.addEventListener("click", () => {
            aba = 4
            console.log(aba)
            if(aba === 4) {
                painelLetra.style.display = "none"
                btnLetra.style.backgroundColor = "transparent"
                btnLetra.style.color = preto

                painelNumero.style.display = "none"
                btnNumero.style.backgroundColor = "transparent"
                btnNumero.style.color = preto

                painelSapato.style.display = "none"
                btnSapato.style.backgroundColor = "transparent"
                btnSapato.style.color = preto

                painelMeia.style.display = "flex"
                btnMeia.style.backgroundColor = cinza
                btnMeia.style.color = branco
            }
        })
    }

    function enviaInfo() {
        let numerospan = 0
        btnSubmit.addEventListener("click", (e) => {
            numerospan++
            e.preventDefault()

            //CRIA O TEMPLATE
            const espec = document.createElement("span" + numerospan);

            espec.innerHTML = `
                =========================== <br>
                Nome: <span class="recebeNome"></span> <br>
                Ref: <span class="recebeRef"></span> <br>
                Cor: <span class="recebeCor"></span> <br>
                Tam: <span class="recebeTam"></span> <br>
            `

            espec.querySelector(".recebeNome").innerText = inputNome.value;
            espec.querySelector(".recebeCor").innerText  = inputCor.value;
            espec.querySelector(".recebeRef").innerText  = inputRef.value;
            
            template.appendChild(espec)


            //INFOS

            const recebePed = document.getElementById("recebePed")
            const recebeNf = document.getElementById("recebeNF")

            const recebeNome = document.querySelector(".recebeNome")
            const recebeCor = document.querySelector(".recebeCor")
            const recebeRef = document.querySelector(".recebeRef")
            const recebeTam = document.querySelector(".recebeTam")

            //RECEBE AS INFOS

            recebePed.innerText = inputPedido.value
            recebeNf.innerText = inputNF.value
            
            // pegar o valor de cada input label
            // pegar o valor de cada input class

            //usar querySelector para pegar os valores 

            const tamanho = document.querySelector(".tam")
            const qtdTam = document.querySelector(".qtd")

            let listaTamanhos = []
            let tamanhoEQuantidade = tamanho.value + "--" + qtdTam.value
            listaTamanhos.push(tamanhoEQuantidade)
            recebeTam.innerText = listaTamanhos
            
            // recebeTamanho recebe listaTamanhos
            // pega id do tamanho label e input
            // concatena (tamanho + "--" + qtdtam)
            // coloca na listaTamanhos
            
            
            
        })
    }

document.addEventListener("DOMContentLoaded", () => {
    enviaInfo()
    trocaTamanho()
})