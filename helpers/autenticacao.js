const request = require('supertest'); //chamo o supertest

const obterToken = async (usuario, senha) => { //crio uma funcao anonima que recebe usuario e senha como parametros
    const respostaLogin = await request(process.env.BASE_URL) //faz a requisicao pra a api/ localhost e guarda em resposta
        .post('/login')//chamada para a url /login, no metodo POST / bate no post/login
        .set('Content-Type', 'application/json')//NO SWAGGER DIZ QUE TEM QUE MANndar um content-type do tipo json
        .send({//aqui envio o body
            username: usuario,
            senha: senha
        });

     return respostaLogin.body.token;

    module.exports = { obterToken }; //essa funcao vai poder ser utilizada por outros arquivos

}
            senha: '123456'
        });

    const token = respostaLogin.body.token;

    module.exports = { obterToken }; //essa funcao vai poder ser utilizada por outros arquivos

}