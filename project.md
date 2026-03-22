Sprint 0

PROMPT BACKEND

Atue como um Desenvolvedor Backend Sênior especializado em Node.js e TypeScript. Preciso que você gere a estrutura inicial (Sprint 0) de um sistema de automação comercial e industrial. O objetivo é criar uma fundação robusta seguindo as melhores práticas de mercado (Clean Architecture e SOLID).
Especificações Técnicas:
Runtime: Node.js com TypeScript.
Framework: Express ou Fastify.
Banco de Dados: PostgreSQL utilizando Prisma ORM.
Autenticação: JWT (JSON Web Token) com Refresh Token.
Segurança: Implementação de RBAC (Role-Based Access Control) com os níveis: ADMIN, SALES, SUPPLIES (Suprimentos), FINANCIAL e PRODUCTION.
Validação: Zod para validação de esquemas de entrada.
Documentação: Swagger (OpenAPI 3.0).
O que deve ser gerado no código:
Estrutura de Pastas: Organize em src/modules, src/shared, src/config e subpastas para controllers, services, repositories (Pattern) e middlewares.
Schema Prisma: Defina as tabelas User, Role e uma tabela inicial de Client (para persistência de dados básica).
Middlewares Essenciais:
Middleware de Autenticação (verificação de token).
Middleware de Autorização (verificação de Role).
Middleware de Tratamento de Erros Global.
Logger: Configuração básica com Winston ou Pino.
Boilerplate de API: Uma rota de 'Login' e uma rota protegida 'Profile' que retorne os dados do usuário e sua Role.
Regras de Negócio e Boas Práticas:
Utilize Variáveis de Ambiente (.env) para segredos e portas.
Garanta que as senhas sejam hasheadas com BCrypt.
O código deve ser modular para permitir a adição futura dos fluxos de 'Solicitação de Orçamento' e 'Ficha Técnica'
.
Inclua comentários explicativos em decisões arquiteturais críticas."

PROMPT FRONTEND

Atue como um Desenvolvedor Frontend Sênior especializado em React e TypeScript. Preciso que você gere o boilerplate e a estrutura inicial (Sprint 0) de um sistema de gestão industrial e comercial. O objetivo é criar uma base robusta seguindo as melhores práticas de mercado (Atomic Design, Clean Code e Performance).
Especificações Técnicas:
Framework: React com Vite e TypeScript.
Estilização: Tailwind CSS para design responsivo e ágil.
Gerenciamento de Estado: Context API (para autenticação) e TanStack Query (React Query) para gerenciamento de estados de servidor e cache.
Navegação: React Router DOM com suporte a rotas protegidas.
Formulários: React Hook Form integrado com Zod para validação de esquemas.
Componentes de UI: Utilize Lucide React para ícones e uma biblioteca de base como Radix UI ou Shadcn/ui.
O que deve ser gerado no código:
Arquitetura de Pastas: Organize em src/components (comuns), src/features (módulos específicos como Sales, Supplies, Finance), src/hooks, src/services (APIs) e src/layouts.
Sistema de Layout:
Um MainLayout que contenha uma Sidebar lateral de navegação e um Navbar superior.
A Sidebar deve refletir os departamentos da empresa: Vendas (Pipeline), Suprimentos (Produtos/Fornecedores), Produção (Fichas Técnicas) e Financeiro
.
Telas Iniciais:
Página de Login com validação de campos (E-mail e Senha).
Um Dashboard (Home) inicial com placeholders para indicadores de saúde do cliente e status de produção
.
Tematização: Configure o arquivo tailwind.config.js com uma paleta de cores profissional (sugestão: azuis e cinzas corporativos) e suporte a Dark Mode.
Configurações de API: Crie um cliente Axios pré-configurado com interceptores para anexar o token JWT em cada requisição automaticamente.
Boas Práticas Requisitadas:
Uso rigoroso de TypeScript Interfaces para todos os objetos de dados (ex: User, Client, Order).
Componentes funcionais com Memoização onde necessário (useMemo, useCallback).
Configuração de Eslint e Prettier para consistência de código.
Documentação básica de como rodar o projeto e a finalidade de cada pasta no README.md."
