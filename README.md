# 🎮 Gameteca - Arquitetura de Microsserviços

## 📖 Sobre o Projeto
Esta é uma plataforma de coleção de jogos desenvolvida para demonstrar na prática os conceitos de uma arquitetura de microsserviços. Diferente de um sistema monolítico tradicional, a aplicação foi desmembrada em três serviços menores e independentes. Cada serviço possui seu próprio escopo, dados em memória e porta de execução, comunicando-se exclusivamente via protocolo HTTP.

## 🏗️ Arquitetura dos Serviços
O ecossistema é composto por três APIs REST distintas:

* **catalogo-service (Porta 3001):** Serviço responsável por gerenciar o catálogo global de jogos disponíveis na plataforma.
* **usuarios-service (Porta 3002):** Serviço focado exclusivamente na gestão dos perfis de usuários (CRUD).
* **biblioteca-service (Porta 3000):** Atua como o maestro da aplicação. Ele não acessa os bancos de dados diretamente, mas faz chamadas HTTP para o Catálogo e para os Usuários, compondo uma resposta agregada.

## 🚀 Como Executar o Projeto
Para que a comunicação *service-to-service* funcione perfeitamente, os três servidores precisam estar no ar simultaneamente.

1. Clone ou extraia os arquivos do projeto em sua máquina.
2. Abra três instâncias do seu terminal (uma para cada pasta de serviço).
3. Navegue até a pasta de cada serviço e instale as dependências executando: `npm install`
4. Inicie cada um dos servidores executando: `node server.js`
5. Verifique no terminal se os serviços estão escutando nas portas `3000`, `3001` e `3002`.

## 📍 Principais Endpoints para Teste

### Catálogo de Jogos (Porta 3001)
* `GET /jogos` - Retorna a lista completa de jogos.
* `POST /jogos` - Cadastra um novo jogo no sistema.

### Gestão de Usuários (Porta 3002)
* `GET /usuarios` - Retorna todos os usuários cadastrados.
* `POST /usuarios` - Cria um novo perfil de usuário.

### Maestro da Biblioteca (Porta 3000)
* `POST /biblioteca` - Vincula o ID de um usuário ao ID de um jogo.
* `GET /biblioteca/:idUsuario` - Rota principal de integração. Retorna o perfil do usuário mesclado com as informações completas de todos os jogos vinculados a ele.

## 🧠 Reflexão Obrigatória sobre a Arquitetura

**1. O que acontece com a biblioteca se o catalogo-service estiver fora do ar? E se for o usuarios-service?**
Como o `biblioteca-service` depende ativamente dos outros dois para montar o seu payload final, a indisponibilidade de qualquer um deles gera uma falha na composição dos dados. Para mitigar esse problema no projeto, foi implementado um bloco de `try/catch` utilizando o Axios. Se o Catálogo ou os Usuários caírem, a Biblioteca não quebra; ela intercepta a falha de comunicação e retorna um Status Code HTTP 503 (Service Unavailable), informando ao cliente de forma amigável que a integração está indisponível.

**2. Quais são as vantagens dessa separação em comparação a um servidor único que faria tudo?**
A grande vantagem é a escalabilidade e o isolamento de responsabilidades. Se o serviço de Catálogo começar a receber milhares de requisições simultâneas, podemos alocar mais recursos de hardware exclusivamente para a porta 3001, sem gastar processamento à toa com o serviço de Usuários. Além disso, a independência do código permite que equipes diferentes trabalhem em cada serviço sem gerar conflitos, possibilitando até mesmo o uso de bancos de dados ou linguagens de programação diferentes para cada contexto.

**3. Que problemas novos surgem ao trabalhar com microsserviços que não existiam no monolito?**
A complexidade operacional é o principal desafio. Em um monolito, o sistema funciona ou cai por inteiro, e as funções conversam instantaneamente pela memória RAM. Nos microsserviços, passamos a lidar com a latência de rede (as informações trafegam via HTTP), risco de pacotes perdidos, e a necessidade de implementar mecanismos de tolerância a falhas. Além disso, rastrear a origem de um "bug" se torna mais complexo, pois o erro pode estar pulando de um servidor para outro.

---

## 👨‍💻 Autor
**Higor**
Estudante de Análise e Desenvolvimento de Sistemas (ADS).