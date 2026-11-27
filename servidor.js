const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();

const PORT = 3000;


app.use(cors());
app.use(express.json());
app.use(express.static("."));



const banco = "database.json";
const configArquivo = "config.json";
const chaveArquivo = "chaveamento.json";



function lerArquivo(nome){

    return JSON.parse(
        fs.readFileSync(nome)
    );

}



function salvarArquivo(nome,dados){

    fs.writeFileSync(
        nome,
        JSON.stringify(dados,null,2)
    );

}






if(!fs.existsSync(banco))
    salvarArquivo(banco,[]);



if(!fs.existsSync(configArquivo))
    salvarArquivo(configArquivo,{

        inscricoesAbertas:true,

        limiteVagas:32

    });



if(!fs.existsSync(chaveArquivo))
    salvarArquivo(chaveArquivo,{

        fase:"quartas",

        jogos:[],

        campeao:null

    });







app.get("/",(req,res)=>{

    res.sendFile(__dirname+"/index.html");

});








// INSCRIÇÕES


app.post("/inscrever",(req,res)=>{


    const config =
    lerArquivo(configArquivo);



    const inscritos =
    lerArquivo(banco);



    const navegador =
    req.body.navegador;



    const jaInscrito =
    inscritos.find(
        x=>x.navegador === navegador
    );



    if(jaInscrito){

        return res.json({

            sucesso:false,

            mensagem:"Este navegador já possui uma inscrição"

        });

    }





    if(!config.inscricoesAbertas){

        return res.json({

            sucesso:false,

            mensagem:"Inscrições encerradas"

        });

    }



    if(inscritos.length >= config.limiteVagas){


        return res.json({

            sucesso:false,

            mensagem:"Todas as vagas foram preenchidas"

        });


    }




    inscritos.push({

        id:Date.now(),

        navegador:navegador,

        capitao:req.body.capitao,

        jogador2:req.body.jogador2,

        discordCapitao:req.body.discordCapitao,

        discordJogador2:req.body.discordJogador2,

        data:new Date().toLocaleString("pt-BR")

    });



    salvarArquivo(
        banco,
        inscritos
    );



    res.json({

        sucesso:true

    });


});







app.get("/inscritos",(req,res)=>{


    res.json(
        lerArquivo(banco)
    );


});









// CONFIG


app.get("/config",(req,res)=>{


    res.json(
        lerArquivo(configArquivo)
    );


});





app.post("/config",(req,res)=>{


    const configAtual =
    lerArquivo(configArquivo);



    const novaConfig = {


        inscricoesAbertas:
        req.body.inscricoesAbertas,


        limiteVagas:
        req.body.limiteVagas || configAtual.limiteVagas


    };



    salvarArquivo(

        configArquivo,

        novaConfig

    );



    res.json({

        sucesso:true,

        config:novaConfig

    });


});









// EXCLUIR INSCRITO


app.delete("/inscritos/:id",(req,res)=>{


    let inscritos =
    lerArquivo(banco);



    inscritos =
    inscritos.filter(

        x=>x.id != req.params.id

    );



    salvarArquivo(

        banco,

        inscritos

    );



    res.json({

        sucesso:true

    });


});// GERAR PRIMEIRO CHAVEAMENTO


app.post("/chaveamento/gerar",(req,res)=>{


    let inscritos =
    lerArquivo(banco);



    inscritos.sort(
        ()=>Math.random()-0.5
    );



    let jogos=[];



    for(let i=0;i<inscritos.length;i+=2){


        if(inscritos[i+1]){


            jogos.push({

                id:jogos.length+1,

                dupla1:inscritos[i],

                dupla2:inscritos[i+1],

                vencedor:null

            });


        }


    }




    const chave = {

        fase:"quartas",

        jogos:jogos,

        campeao:null

    };



    salvarArquivo(

        chaveArquivo,

        chave

    );



    res.json(jogos);


});









// PEGAR CHAVEAMENTO


app.get("/chaveamento",(req,res)=>{


    res.json(

        lerArquivo(chaveArquivo)

    );


});









// SALVAR VENCEDOR


app.post("/chaveamento/vencedor",(req,res)=>{


    let chave =
    lerArquivo(chaveArquivo);



    let jogo =
    chave.jogos.find(

        j=>j.id == req.body.jogo

    );



    if(jogo){


        jogo.vencedor =
        req.body.vencedor;


    }




    salvarArquivo(

        chaveArquivo,

        chave

    );



    res.json({

        sucesso:true

    });


});









// GERAR PRÓXIMA FASE


app.post("/chaveamento/proxima",(req,res)=>{


    let chave =
    lerArquivo(chaveArquivo);



    const terminou =

    chave.jogos.length > 0 &&

    chave.jogos.every(

        j=>j.vencedor

    );



    if(!terminou){


        return res.json({

            erro:"Finalize todos os jogos primeiro"

        });


    }






    let vencedores=[];



    chave.jogos.forEach(j=>{


        if(j.vencedor == 1){

            vencedores.push(j.dupla1);

        }else{

            vencedores.push(j.dupla2);

        }


    });






    if(vencedores.length === 1){


        chave.campeao =
        vencedores[0];


        salvarArquivo(

            chaveArquivo,

            chave

        );



        return res.json(chave);


    }







    let novosJogos=[];



    for(let i=0;i<vencedores.length;i+=2){



        novosJogos.push({

            id:novosJogos.length+1,

            dupla1:vencedores[i],

            dupla2:vencedores[i+1],

            vencedor:null


        });


    }






    if(chave.fase==="quartas"){

        chave.fase="semifinal";


    }

    else if(chave.fase==="semifinal"){

        chave.fase="final";


    }

    else if(chave.fase==="final"){


        chave.fase="encerrado";


    }




    chave.jogos = novosJogos;



    salvarArquivo(

        chaveArquivo,

        chave

    );



    res.json(chave);


});









app.listen(PORT,()=>{


    console.log(

        "Servidor rodando em http://localhost:"+PORT

    );


});