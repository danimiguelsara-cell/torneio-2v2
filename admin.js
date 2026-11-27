const senhaCorreta = "admin123";



// LOGIN

function login(){

    const senha =
    document.getElementById("senha").value;


    if(senha === senhaCorreta){


        document.getElementById("loginArea").style.display="none";

        document.getElementById("painel").style.display="block";


        carregarInscritos();

        atualizarStatus();

        carregarChaveamento();


    }else{


        document.getElementById("loginMensagem").innerHTML =
        "❌ Senha incorreta";


    }

}







// INSCRITOS

async function carregarInscritos(){


    const inscritos =
    await fetch("/inscritos")
    .then(res=>res.json());



    const lista =
    document.getElementById("lista");



    const pesquisa =
    document.getElementById("pesquisa")
    .value
    .toLowerCase();



    lista.innerHTML="";



    let total=0;



    inscritos.forEach((dupla,index)=>{


        const texto =

        (
            dupla.capitao+
            dupla.jogador2+
            dupla.discordCapitao+
            dupla.discordJogador2

        )
        .toLowerCase();




        if(texto.includes(pesquisa)){


            total++;



            lista.innerHTML += `

            <tr>


            <td>${index+1}</td>


            <td>${dupla.capitao}</td>


            <td>${dupla.jogador2}</td>



            <td>

            ${dupla.discordCapitao}

            <br>

            ${dupla.discordJogador2}

            </td>



            <td>

            ${dupla.data}

            </td>



            <td>

            <button onclick="excluir(${dupla.id})">

            🗑️

            </button>


            </td>


            </tr>


            `;


        }


    });



    document.getElementById("contador").innerHTML =
    total;


}








// STATUS

async function atualizarStatus(){


    const config =
    await fetch("/config")
    .then(res=>res.json());



    const inscritos =
    await fetch("/inscritos")
    .then(res=>res.json());



    document.getElementById("limite").innerHTML =
    config.limiteVagas;



    document.getElementById("restantes").innerHTML =
    config.limiteVagas - inscritos.length;



    document.getElementById("status").innerHTML =


    config.inscricoesAbertas

    ?

    "🟢 Aberto"

    :

    "🔴 Fechado";


}







// ABRIR / FECHAR INSCRIÇÕES

async function alterarStatus(){


    const config =
    await fetch("/config")
    .then(res=>res.json());



    const novaConfig = {


        inscricoesAbertas:
        !config.inscricoesAbertas,


        limiteVagas:
        config.limiteVagas


    };



    await fetch("/config",{


        method:"POST",


        headers:{


            "Content-Type":"application/json"

        },


        body:JSON.stringify(novaConfig)


    });



    atualizarStatus();


}








// GERAR CHAVEAMENTO

async function gerarChaveamento(){


    await fetch("/chaveamento/gerar",{

        method:"POST"

    });



    carregarChaveamento();


}








// GERAR PRÓXIMA FASE

async function gerarProximaFase(){


    await fetch("/chaveamento/proxima",{

        method:"POST"

    });



    carregarChaveamento();


}








// CARREGAR CHAVEAMENTO

async function carregarChaveamento(){


    const chave =
    await fetch("/chaveamento")
    .then(res=>res.json());



    document.getElementById("faseAtual").innerHTML =

    "🏆 Fase: " + chave.fase;



    if(chave.campeao){


        document.getElementById("campeao").innerHTML =


        `

        <h1>
        👑 CAMPEÃO DO TORNEIO
        </h1>


        <h2>

        ${chave.campeao.capitao}

        e

        ${chave.campeao.jogador2}

        🏆

        </h2>


        `;


    }



    mostrarChaveamento(
        chave.jogos || []
    );


}








// MOSTRAR JOGOS

function mostrarChaveamento(jogos){


    const area =
    document.getElementById("chaveamento");



    area.innerHTML="";



    jogos.forEach(j=>{


        area.innerHTML += `

        <div class="card">

        <h2>
        🏆 Jogo ${j.id}
        </h2>


        <p>

        ${j.dupla1.capitao}

        e

        ${j.dupla1.jogador2}


        <br>

        🆚

        <br>


        ${j.dupla2.capitao}

        e

        ${j.dupla2.jogador2}


        </p>



        <button onclick="vencedor(${j.id},1)">

        🥇 ${j.dupla1.capitao}
        e ${j.dupla1.jogador2}
        venceu

        </button>



        <button onclick="vencedor(${j.id},2)">

        🥇 ${j.dupla2.capitao}
        e ${j.dupla2.jogador2}
        venceu

        </button>



        ${
            j.vencedor ?

            "<p>✅ Resultado salvo</p>"

            :

            ""

        }


        </div>

        `;


    });


}








// SALVAR VENCEDOR

async function vencedor(jogo,dupla){


    await fetch("/chaveamento/vencedor",{


        method:"POST",


        headers:{

            "Content-Type":"application/json"

        },


        body:JSON.stringify({

            jogo:jogo,

            vencedor:dupla

        })


    });



    carregarChaveamento();


}








// EXPORTAR

async function exportarLista(){


    const inscritos =
    await fetch("/inscritos")
    .then(res=>res.json());



    let csv =
    "Capitao,Jogador2,Discord1,Discord2,Data\n";



    inscritos.forEach(d=>{


        csv +=

        `${d.capitao},${d.jogador2},${d.discordCapitao},${d.discordJogador2},${d.data}\n`;


    });



    const blob =
    new Blob([csv]);



    const link =
    document.createElement("a");


    link.href =
    URL.createObjectURL(blob);


    link.download =
    "inscritos.csv";


    link.click();


}








// EXCLUIR

async function excluir(id){


    if(confirm("Excluir esta dupla?")){


        await fetch("/inscritos/"+id,{

            method:"DELETE"

        });



        carregarInscritos();

        atualizarStatus();


    }


}







// SAIR

function sair(){


    document.getElementById("painel").style.display="none";


    document.getElementById("loginArea").style.display="block";


}