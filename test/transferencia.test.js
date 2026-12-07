const request = require('supertest'); //importando supertest
const { expect } = require('chai'); // importando chai
require(dotenv).config(); //importando dotenv

describe ('Transferencias', () => {
    describe ('POST /transferencias', () => {
        it ('Deve retornar 201 quando o valor da transferencia for igual ou acima de 10 reais', async () => {
            
            const respostaLogin = await request(process.env.BASE_URL) //faz a requisicao pra localhost e guarda em resposta
                .post('/login')//chamada para a url /login, no metodo POST
                .set('Content-Type', 'application/json')//NO SWAGGER DIZ QUE TEM QUE MANndar um content-type do tipo json
                .send({//aqui envio o body
                    username: 'julio.lima',
                    senha: '123456'
                });
            const token = respostaLogin.body.token;

            const resposta = await request(process.env.BASE_URL)
                .post('/transferencias')
                .set('Content-Type', 'application/json')
                .set('Authorization', `Bearer ${token}`)
                .send({
                    'contaOrigem': 1, 
                    'contaDestino': 2, 
                    'valor': 11, 
                    'token': ""

                })

                expect(resposta.status).to.equal(201);
                console.log(resposta.body);
        })

        
        it ('Deve retornar falha com 422 quando o valor da transferencia for abaixo de 10 reais', async () => {

            const respostaLogin = await request(process.env.BASE_URL) //faz a requisicao pra localhost e guarda em resposta
                .post('/login')//chamada para a url /login, no metodo POST
                .set('Content-Type', 'application/json')//NO SWAGGER DIZ QUE TEM QUE MANndar um content-type do tipo json
                .send({//aqui envio o body
                    username: 'julio.lima',
                    senha: '123456'
                });
            const token = respostaLogin.body.token;

            const resposta = await request(process.env.BASE_URL)
                .post('/transferencias')
                .set('Content-Type', 'application/json')
                .set('Authorization', `Bearer ${token}`)
                .send({
                    'contaOrigem': 1, 
                    'contaDestino': 2, 
                    'valor': 9, 
                    'token': ""

                })

                expect(resposta.status).to.equal(422);
                console.log(resposta.body);
        
        })
    })

})