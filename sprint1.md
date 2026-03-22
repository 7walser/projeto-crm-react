BACKEND

Atue como um Desenvolvedor Backend Sênior (Node.js/TypeScript). Com base na Sprint 0 (Fundação), desenvolva agora o módulo da Sprint 1: Gestão de Clientes e Pipeline de Vendas para o sistema da CRIU STUDIUN. O código deve seguir os princípios de Clean Architecture e SOLID.
Especificações Funcionais (Baseadas nos Requisitos do Negócio):
Cadastro de Clientes: Implemente o CRUD completo de Clientes incluindo os campos: I.D., Razão Social/Empresa, CNPJ (com validação), Endereço completo, Contato principal, Telefones (1 e 2), E-mail, Redes Sociais (Site, LinkedIn, Instagram) e Local de Entrega
.
Pipeline de Vendas (Kanban): Crie uma entidade 'Opportunity' (Oportunidade) vinculada ao cliente com os seguintes status de fluxo: PROSPECÇÃO, RAPPORT, BRIEFING, EM_DESENVOLVIMENTO, PROPOSTA_ENVIADA, VENDA_EM_ANDAMENTO, PEDIDO_CONFIRMADO e CANCELADO
.
Lógica de Negócio:
Implemente um serviço para transição de status no pipeline.
Cada oportunidade deve ter campos para: Mecânica (Ação), Temperatura (Frio, Morno, Quente), Data de Entrega Prevista, Valor Unitário, Quantidade e Valor Total
.
Integração com Google Drive (Mock): Crie uma camada de serviço (Service Layer) que, ao criar um projeto, gere um placeholder para a 'Pasta do Projeto' no Drive para armazenamento de fotos, logos e briefings
.
Requisitos Técnicos e Boas Práticas:
ORM: Use Prisma para as migrações e consultas ao PostgreSQL.
Validação: Use Zod para validar os payloads de entrada (especialmente o formato de CNPJ e e-mail)
.
Design Patterns: Utilize Repository Pattern para abstrair o banco de dados e Use Cases para a lógica de negócio isolada.
Segurança: Garanta que apenas usuários com as roles ADMIN ou SALES (definidas na Sprint 0) possam criar ou editar oportunidades.
Documentação: Atualize o Swagger com os novos endpoints de clientes e oportunidades.
O que deve ser entregue:
Atualização do schema.prisma com as novas tabelas e relacionamentos.
Entities, Repositories e Use Cases para Client e Opportunity.
Controllers e as rotas correspondentes (ex: POST /clients, PATCH /opportunities/:id/status).
Middleware de tratamento de erros atualizado para as novas regras."


FRONTEND

"Atue como um Engenheiro Frontend Sênior (React/TypeScript). Com base na base técnica da Sprint 0 (Vite, Tailwind, Shadcn/ui), desenvolva as funcionalidades da Sprint 1: Módulo de Clientes e Pipeline de Vendas para o sistema da CRIU STUDIUN.
Requisitos Funcionais (Baseados nos Fluxos da Empresa):
Módulo de Clientes:
Desenvolva uma tela de listagem (tabela com filtros) e um formulário de cadastro/edição utilizando React Hook Form e Zod.
Campos obrigatórios: I.D., Empresa (Razão Social), CNPJ (com máscara e validação), Endereço, Contato Principal, Telefones (1 e 2), E-mail, Redes Sociais (Site, LinkedIn, Instagram) e Local de Entrega
.
Pipeline de Vendas (Kanban):
Crie um Board Kanban interativo para gerenciar as oportunidades de vendas.
Colunas (Status): 1. Prospecção, 2. Rapport, 3. Briefing, 4. Em Desenvolvimento, 5. Proposta Enviada, 6. Venda em Andamento, 7. Aprovado/Pedido Confirmado e 8. Perdido/Cancelado
.
Cartões (Cards): Devem exibir o nome do cliente, a 'Mecânica/Ação' (ex: Copa do Mundo, Black Friday), Valor Total e a Temperatura (Frio, Morno, Quente - usar cores para distinção)
.
Integração Visual com Drive:
Nos detalhes da oportunidade, inclua um botão/link para a 'Pasta do Projeto' (Google Drive), onde ficam fotos e briefings
.
Especificações Técnicas e Boas Práticas:
Gerenciamento de Estado: Use TanStack Query (React Query) para as requisições à API e sincronização do board após arrastar cartões (drag-and-drop).
Biblioteca de Drag-and-Drop: Sugestão de uso de @hello-pangea/dnd ou dnd-kit para o Kanban.
Componentização (Atomic Design): Separe os componentes em CustomerForm, KanbanBoard, OpportunityCard e StatusBadge.
Feedback ao Usuário: Implemente 'skeletons' de carregamento e 'toasts' de sucesso/erro para as ações de CRUD e mudança de status.
Responsividade: O board deve ser navegável em diferentes resoluções, tratando o scroll lateral de forma fluida.
O que deve ser gerado:
Estrutura de pastas dentro de src/features/sales e src/features/customers.
Interfaces TypeScript detalhadas para Client e Opportunity.
Código-fonte dos componentes principais e hooks customizados para consumo da API.
Configuração de rotas no React Router para as novas telas."
