const request = require('supertest'); //importando supertest
const { expect } = require('chai'); // importando chai
require(dotenv).config(); //importando dotenv
const { obterToken } = require('../helpers/autenticacao'); //importando a funcao de autenticação

describe ('Transferencias', () => {
    describe ('POST /transferencias', () => {
        let token; //variavel global para armazenar o token


        beforeEach(async() => {
            token = await obterToken('julio.lima', '123456'); 
        }) //chamando a funcao

        it ('Deve retornar 201 quando o valor da transferencia for igual ou acima de 10 reais', async () => {
            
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