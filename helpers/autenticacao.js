const request = require('supertest'); //chamo o supertest
const postLogin = require('../fixtures/postLogin.json'); //importando o arquivo json com os dados do login

const obterToken = async (usuario, senha) => { //crio uma funcao anonima que recebe usuario e senha como parametros
    const bodyLogin = {...postLogin}; //copiando o objeto do arquivo json para a variavel bodyLogin
    bodyLogin.username = usuario;
    bodyLogin.senha = senha;

    const respostaLogin = await request(process.env.BASE_URL) //faz a requisicao pra a api/ localhost e guarda em resposta
        .post('/login')//chamada para a url /login, no metodo POST / bate no post/login
        .set('Content-Type', 'application/json')//NO SWAGGER DIZ QUE TEM QUE MANndar um content-type do tipo json
        .send(bodyLogin);   
        };

     return respostaLogin.body.token;

    module.exports = { obterToken }; //essa funcao vai poder ser utilizada por outros arquivos

}
            senha: '123456'
        });

    const token = respostaLogin.body.token;

    module.exports = { obterToken }; //essa funcao vai poder ser utilizada por outros arquivos

}