const request = require('supertest'); //importando supertest
const { expect } = require('chai'); // importando chai
require(dotenv).config(); //importando dotenv
const { obterToken } = require('../helpers/autenticacao'); //importando a funcao de autenticação
const postTransferencias = require('../fixtures/postTransferencias.json'); //importando o arquivo json com os dados da transferencia

describe ('Transferencias', () => {
    describe ('POST /transferencias', () => {
        let token; //variavel global para armazenar o token


        beforeEach(async() => {
            token = await obterToken('julio.lima', '123456'); 
        }) //chamando a funcao

        const bodyTransferencias = {...postTransferencias}; //copiando o objeto do arquivo json para a variavel bodyTransferencia    
        
        it ('Deve retornar 201 quando o valor da transferencia for igual ou acima de 10 reais', async () => {
            
            const resposta = await request(process.env.BASE_URL)
                .post('/transferencias')
                .set('Content-Type', 'application/json')
                .set('Authorization', `Bearer ${token}`)
                .send(bodyTransferencias)

                expect(resposta.status).to.equal(201);
                console.log(resposta.body);
        })

        
        it ('Deve retornar falha com 422 quando o valor da transferencia for abaixo de 10 reais', async () => {
            
            const bodyTransferencias = {...postTransferencias};
            bodyTransferencias.valor = 9; //alterando o valor da transferencia para 9 reais
            
            const resposta = await request(process.env.BASE_URL)
                .post('/transferencias')
                .set('Content-Type', 'application/json')
                .set('Authorization', `Bearer ${token}`)
                .send(bodyTransferencias)
})

                expect(resposta.status).to.equal(422);
                console.log(resposta.body);
        })
    })

})