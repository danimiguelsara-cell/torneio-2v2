async function carregarChaveamento(){


    const resposta =
    await fetch("/chaveamento");


    const chave =
    await resposta.json();





    document.getElementById("fase").innerHTML =

    "🏆 Fase atual: " + chave.fase;







    const jogos =
    document.getElementById("jogos");



    jogos.innerHTML = "";





    chave.jogos.forEach(jogo=>{


        let vencedor = "";



        if(jogo.vencedor){


            if(jogo.vencedor == 1){

                vencedor =

                `

                <p>
                ✅ Vencedor:
                ${jogo.dupla1.capitao}
                e
                ${jogo.dupla1.jogador2}

                </p>

                `;


            }else{


                vencedor =

                `

                <p>
                ✅ Vencedor:
                ${jogo.dupla2.capitao}
                e
                ${jogo.dupla2.jogador2}

                </p>

                `;


            }


        }







        jogos.innerHTML +=


        `

        <div class="card">


        <h2>

        🏆 Jogo ${jogo.id}

        </h2>




        <h3>

        ${jogo.dupla1.capitao}

        e

        ${jogo.dupla1.jogador2}


        </h3>



        <h2>

        🆚

        </h2>



        <h3>

        ${jogo.dupla2.capitao}

        e

        ${jogo.dupla2.jogador2}


        </h3>




        ${vencedor}



        </div>


        `;



    });







    if(chave.campeao){



        document.getElementById("campeao").innerHTML =


        `

        <div class="card">


        <h1>
        👑 CAMPEÃO DO TORNEIO
        </h1>



        <h2>

        ${chave.campeao.capitao}

        e

        ${chave.campeao.jogador2}

        🏆


        </h2>


        </div>


        `;



    }


}








carregarChaveamento();





setInterval(()=>{


    carregarChaveamento();


},5000);