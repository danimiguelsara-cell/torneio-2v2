const formulario = document.getElementById("formulario");


const chaveNavegador =
"id_navegador";




// CRIAR ID DO NAVEGADOR

function pegarIdNavegador(){


    let id =
    localStorage.getItem(chaveNavegador);



    if(!id){


        id =
        crypto.randomUUID();



        localStorage.setItem(
            chaveNavegador,
            id
        );


    }



    return id;


}






// ATUALIZAR STATUS

async function verificarStatus(){


    const config =
    await fetch("/config")
    .then(res=>res.json());



    const inscritos =
    await fetch("/inscritos")
    .then(res=>res.json());



    const formulario =
    document.getElementById("formulario");


    const telaFechada =
    document.getElementById("inscricaoFechada");


    const totalFechado =
    document.getElementById("totalFechado");



    const quantidade =
    document.getElementById("quantidade");


    const vagas =
    document.getElementById("vagas");



    if(quantidade){

        quantidade.innerHTML =
        inscritos.length;

    }



    if(vagas){

        vagas.innerHTML =
        (config.limiteVagas - inscritos.length)
        + " vagas restantes";

    }





    if(!config.inscricoesAbertas){


        formulario.style.display =
        "none";


        telaFechada.style.display =
        "block";


        totalFechado.innerHTML =
        inscritos.length;



        return false;


    }




    formulario.style.display =
    "block";


    telaFechada.style.display =
    "none";



    return true;


}








// CARREGAR PÁGINA

window.onload = function(){


    verificarStatus();


};








// FAZER INSCRIÇÃO


if(formulario){


formulario.addEventListener("submit", async function(e){


    e.preventDefault();




    const aberto =
    await verificarStatus();



    if(!aberto){

        return;

    }






    const dados = {


        navegador:
        pegarIdNavegador(),



        capitao:
        document.getElementById("capitao").value,


        jogador2:
        document.getElementById("jogador2").value,


        discordCapitao:
        document.getElementById("discordCapitao").value,


        discordJogador2:
        document.getElementById("discordJogador2").value


    };








    const resposta =
    await fetch("/inscrever",{


        method:"POST",


        headers:{


            "Content-Type":"application/json"

        },


        body:JSON.stringify(dados)


    });







    const resultado =
    await resposta.json();







    if(resultado.sucesso){



        document.getElementById("mensagem").innerHTML =

        "✅ Inscrição realizada com sucesso!";



        formulario.reset();



        verificarStatus();



    }else{



        document.getElementById("mensagem").innerHTML =

        "❌ " + resultado.mensagem;



    }





});

}