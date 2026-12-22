---
slug: /user-guide/platform-administration
title: Administração da plataforma
description: "A área de administração do LabFlow: laboratórios e suspensão, pessoas e funções, ver como outra conta, planos e limites, manutenção e a fila de análise."
keywords:
  - administração de LIMS
  - administração de vários laboratórios
  - limites do plano
  - modo de manutenção
  - análise da verificação de identidade
  - análise da candidatura do laboratório
image: /img/labflow-social-card.png
---

# Administração da plataforma

A área **`/admin`** é para os administradores da plataforma, a equipe do LabFlow, e não para a equipe de um laboratório. Um proprietário ou gerente de laboratório é recusado em todas as rotas de administração. A administração da plataforma é uma função da **conta**, separada de qualquer função em um laboratório.

Toda mudança feita aqui é gravada com um motivo e registrada na trilha de auditoria, com o valor de antes e o de depois quando um valor mudou.

## As páginas {/* #the-pages */}

| Endereço | O que é |
|---|---|
| `/admin` | *"Todos os laboratórios, e o que espera por você."* Contagens, e os itens que esperam há mais tempo |
| `/admin/tenants` | Laboratórios: suspender e reativar |
| `/admin/users` | Pessoas, funções na plataforma, capacidades e "Ver como". As contas aparecem como `a-NNNN`, nunca pelo nome |
| `/admin/plans` | Planos, limites, concessões e exceções |
| `/admin/advanced` · `/admin/modules` | Configurações da plataforma, modo de manutenção, aplicação dos limites, módulos e o programa de indicação |
| `/admin/id-verifications` · `/admin/lab-applications` | A fila de análise, e um caso em `/:id` |
| `/admin/reports` · `/admin/revenue` · `/admin/performance` | Análises da plataforma, em três abas |

`/admin/panel` redireciona para `/admin`, e `/admin/permissions`, para `/admin/users`.

## Laboratórios e suspensão {/* #laboratories-and-suspension */}

**Suspender** um laboratório interrompe o trabalho novo e mantém tudo: ninguém consegue entrar nele, nenhum pedido é aceito e nenhum resultado é liberado. Cada amostra, resultado, laudo e linha de auditoria fica como estava, e **Reativar** desfaz a suspensão. Não é uma exclusão. Quem impõe isso é o servidor: um laboratório suspenso sai de todas as verificações de vínculo. No login, um membro vê o laboratório na lista, mas não consegue entrar nele.

## Pessoas, funções e "Ver como" {/* #people-roles-and-view-as */}

`/admin/users` mantém separados dois tipos de função: uma função de laboratório pertence a um vínculo; a de administrador da plataforma pertence a uma conta. Um administrador pode conceder ou retirar a função da plataforma com um motivo, mas **não na própria conta**.

**Ver como** abre uma visão **somente para leitura** dos laboratórios de uma conta, com a função e a situação em cada um. Uma faixa diz qual é a conta, que a visão é só para leitura e quando termina, e a sessão se encerra sozinha depois de **30 minutos**. Você continua conectado como você mesmo, e nada pode ser alterado por essa visão.

## Planos e limites {/* #plans-and-limits */}

`/admin/plans` é *onde os planos são de fato administrados*: cinco capacidades, cada uma auditada:

1. **Criar um plano.** Os limites começam vazios, o que quer dizer ilimitado.
2. **Editar os limites de um plano.**
3. **Colocar um laboratório em um plano**; uma concessão precisa de uma data de término.
4. **Abrir uma exceção nos limites de um laboratório.**
5. **Desativar um plano**, nunca excluí-lo.

A tabela de histórico mostra de onde veio cada concessão. Um plano pago com cartão aparece como vindo de um pagamento, e uma concessão em vigor feita por um administrador vale mais que ele.

**Pagamentos com cartão** define se um laboratório pode pagar com cartão, por qual provedor, e qual produto do provedor compra qual plano. Toda mudança aqui é auditada e precisa de um motivo. As assinaturas de teste não concedem nada quando o ambiente é o de produção. A receita fica com o provedor de pagamentos e não é copiada para cá.

**A aplicação dos limites do plano tem a sua própria chave, desligada por padrão.** Passar de um limite nunca exclui nada; a página Plano e cobrança do próprio laboratório diz quais registros ficariam só para leitura.

## Configurações da plataforma e manutenção {/* #platform-settings-and-maintenance */}

- **Módulos**: Interoperabilidade, Pesquisa e biobancos, Telemedicina, Saúde populacional. Um módulo desligado fica indisponível para todos, inclusive para laboratórios cujo plano o inclui, e as entradas dele somem do menu. Isso é para um módulo com defeito ou retirado, não para vender acesso.
- **Modo de manutenção**: salvo com um motivo e um horário opcional de *retorno previsto*. Todos os que não são administradores da plataforma veem a tela **`/maintenance`**, e o servidor recusa os pedidos deles até o modo ser desligado. Os administradores continuam trabalhando.
- **Programa de indicação**: veja [Programa de indicação](./referral-programme.md#what-an-administrator-controls).

## A fila de análise {/* #the-review-queue */}

Verificações de identidade, candidaturas de laboratórios, pedidos de exclusão e mensagens de contato são uma só fila, porque são uma só situação: alguém está esperando, você lê o que a pessoa enviou e decide com um motivo. Um caso sem comprovação só pode ser respondido pedindo o que falta.

A abertura de um documento enviado (um documento de identidade ou o certificado de acreditação de uma candidatura) é feita no servidor e registrada. Um caso decidido identifica quem decidiu como `a-NNNN`.

## Análises da plataforma {/* #platform-analytics */}

Três abas (Atividade, Faturamento dos laboratórios e Telemetria), filtradas por um período de no máximo um ano e por laboratório. **Faturamento dos laboratórios** é o que os laboratórios cobraram dos seus próprios pacientes e convênios; está identificado como não sendo receita do LabFlow. **A receita da plataforma aparece como "não calculada"**, porque ela fica com o provedor de pagamento e não é copiada para cá.

**Relacionado:** [Listar um laboratório](./listing-and-my-lab.md) · [Conformidade e auditoria](./compliance-and-audit.md)
