// comando node --no-warnings --watch server.mjs

import { createServer } from 'http';

/*
 Response
  A response é um objeto do tipo ServerResponse 
  que possui propriedades e métodos para interagir com a resposta 
  que será dada pelo servidor.

  Request
  Temos no request um objeto do tipo IncomingMessage 
  com propriedades e métodos para obter dados da requisição. 
  Com essas informações podemos identificar a rota passada pelo usuário 
  e servir as informações corretas.
*/

const server = createServer((request, response) => {
  response.setHeader('Content-Type', 'text/plain; charset=utf-8');
  if (request.method === 'GET' && request.url === '/') {
    response.statusCode = 200;
    response.end('Home.');
  } else if (request.method === 'POST' && request.url === '/produto') {
    response.statusCode = 201;
    response.end('Produto criado.');
  } else {
    response.statusCode = 404;
    response.end('Não encontrada.');
  }
});

server.listen(3000, () => {
  console.log('Server: http://localhost:3000');
});
