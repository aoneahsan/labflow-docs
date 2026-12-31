---
sidebar_position: 2
slug: /user-guide/patients
sidebar_label: "Pacientes"
title: "Registros de pacientes, prontuários e duplicados"
description: "O registro do paciente no LabFlow: a busca, os campos que decidem um intervalo de referência, os prontuários por laboratório, os alertas e a mesclagem."
keywords:
  - registro do paciente
  - número do prontuário
  - emissão de prontuários
  - mesclagem de pacientes
  - gestão de pacientes no LIMS
image: /img/labflow-social-card.png
---

# Pacientes

**`/patients`** lista os pacientes do laboratório. **`/patients/:patientId`** é um registro, e **`/patients/:patientId/edit`** é o formulário por trás dele.

Um paciente é uma **pessoa, não uma visita**. Um só registro traz todos os pedidos que ela já teve.

## Encontrar um paciente {/* #finding-a-patient */}

A caixa de busca escreve no endereço o que você digitou (`?q=`), então uma busca pode ser compartilhada, salva nos favoritos e reaberta onde você parou.

O identificador que aparece no endereço é interno. **É o único identificador que aparece em um endereço do LabFlow, e é seguro ali porque não significa nada fora deste banco de dados**: não é um nome, nem um prontuário, nem um número nacional.

## O número do prontuário {/* #the-medical-record-number */}

A emissão de prontuários é uma **escolha de cada laboratório**, guardada nas configurações dele:

- **Automática**: deixe o campo em branco e o LabFlow emite um número. O formulário só diz isso quando a emissão automática está ligada neste laboratório, porque uma promessa não cumprida é pior do que promessa nenhuma.
- **Digitada**: você informa o número. Um prontuário que vem do sistema de um hospital é digitado aqui para que os dois sistemas concordem.

Mudar um prontuário **muda a etiqueta de toda amostra futura e não muda as já impressas**. As etiquetas que já estão nos tubos ficam como foram impressas.

## O número nacional de saúde {/* #the-national-health-number */}

O número que o próprio sistema do hospital usa para o paciente é informado na página de edição do registro. É opcional, com no máximo 32 caracteres, e **um paciente por número dentro de um laboratório**: um número que já está em outro registro é recusado, sem dizer de quem é o registro. Cada mudança (adicionado, alterado, apagado) é escrita no histórico do registro; o histórico diz que mudou, não qual era.

## Os campos que fazem trabalho clínico {/* #the-fields-that-do-clinical-work */}

A maior parte do registro é cadastral. Quatro campos são lidos pelo resto do sistema:

| Campo | O que o lê |
|---|---|
| **Data de nascimento** | Define a faixa etária de que se lê cada intervalo de referência. A idade é calculada a partir dela, nunca digitada |
| **Sexo** | Usado só para definir os intervalos de referência |
| **Gravidez** | Tem precedência sobre a faixa etária enquanto estiver marcada: TSH, creatinina e hemoglobina têm intervalos que variam por trimestre |
| **Profissional solicitante** | Nome e consultório. É a quem chega um laudo liberado e a quem se escala um resultado crítico, e por isso uma inicial e um sobrenome não bastam |

Enfermaria e leito são texto livre, porque a lista muda de um lugar para outro e uma lista fixa fica velha na primeira vez que uma enfermaria troca de nome. Em branco para um paciente externo, e **em branco é o valor honesto, não um traço**.

Os contatos do próprio paciente são para falar com o paciente. Eles **nunca são usados para enviar um resultado**: um resultado vai para um profissional de saúde.

**Enviar SMS** e **Enviar pelo WhatsApp** abrem o seu próprio aplicativo de mensagens com uma mensagem curta já escrita. Você lê e você envia; o LabFlow não envia nada. A mensagem **não traz resultado, nome de exame nem nome do laboratório**. O WhatsApp também funciona no computador. O link não aparece quando não dá para saber de que país é o número.

## Mãe, pai ou responsável {/* #a-parent-or-guardian */}

Quando um paciente tem menos de 18 anos, a recepção, o gerente do laboratório ou o proprietário pode usar **Adicionar mãe, pai ou responsável** na visão geral do paciente. Confira antes o documento da pessoa: a página pede que você confirme que fez isso e guarda o seu nome. O responsável lê pela própria conta os laudos que o seu laboratório liberou. O acesso **termina sozinho no dia em que o paciente faz 18 anos**, e você pode interromper antes.

## De outros laboratórios {/* #from-other-laboratories */}

Quando um paciente tem resultados em outro laboratório no LabFlow, você pode pedir para ler. **Pedir com um ID do LabFlow**, no registro do paciente, recebe o ID que o paciente mostra, digitado ou lido com um leitor de mão, e um motivo. A recepção, o gerente do laboratório ou o proprietário pode enviar, até cinquenta por dia. Você não fica sabendo se um ID pertence a alguém nem se o paciente recusou. Um pedido sem resposta termina em sete dias.

Se o paciente aceitar, técnicos, técnicos seniores, patologistas, gerentes do laboratório e o proprietário podem abrir os laudos liberados das seções escolhidas. Cada um traz o nome do laboratório que o fez e mantém os intervalos de referência dele. **Esses valores não entram nos seus próprios resultados, e nenhuma variação é calculada com eles.** Cada abertura fica anotada, e o paciente a vê. Se o LabFlow avisar que o nome ou a data de nascimento é diferente, confirme que é a mesma pessoa antes de confiar em um laudo. **Remover deste registro** encerra o acesso do seu lado.

## Alertas do paciente {/* #patient-alerts */}

Um alerta é uma linha, lida de relance, com um tom: aviso ou erro. Ele registra **quem o adicionou e o que ele muda**, porque é isso que impede o próximo leitor de apagá-lo por não saber se ainda vale.

## Mesclar um duplicado {/* #merging-a-duplicate */}

Dois registros para a mesma pessoa acontecem. A mesclagem pergunta qual registro **fica**; o outro passa a ser o duplicado dele.

A nota da mesclagem é **guardada nos dois registros para sempre**, e a orientação no formulário é escrever *o que você conferiu*, não *que você conferiu*. Nenhum dos registros é excluído: um registro mesclado continua podendo ser consultado, porque um resultado registrado nele precisa continuar apontando para uma linha que existe.

Com o registro pronto, a próxima página é [pedir um exame para esse paciente](./orders.md). As perguntas de admissão são definidas em [formulários que o seu laboratório cria](./forms.md), e a visão do próprio paciente é [o portal do paciente](./patient-portal.md).
