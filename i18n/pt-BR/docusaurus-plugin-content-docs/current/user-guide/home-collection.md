---
sidebar_position: 22
slug: /user-guide/home-collection
title: Visitas domiciliares, rotas e o celular
description: "Coleta domiciliar no LabFlow: uma visita sem sucesso não é uma cancelada, o endereço fica em um só aparelho, e a tela do flebotomista funciona sem sinal."
keywords:
  - coleta domiciliar
  - coleta móvel
  - otimização de rotas
  - registro de dados sem conexão
  - privacidade do endereço do paciente
image: /img/labflow-social-card.png
---

# Visitas domiciliares, rotas e o celular

## Sem sucesso não é cancelada {/* #unsuccessful-is-not-cancelled */}

**`/home-collection`**: todas as visitas e a etapa a que cada uma chegou.

Uma visita **cancelada** foi desmarcada antes de alguém sair. Uma visita **sem sucesso** quer dizer que um flebotomista foi até lá e voltou sem amostra: ninguém em casa, uma recusa ou uma coleta que não deu certo. A solução é uma nova visita, e alguém precisa marcá-la. Juntar as duas em "não feita" perde o único fato que gera trabalho.

Há nove situações em um só vocabulário, e o portal do paciente mostra palavras mais amigáveis sobre os mesmos valores, em vez de manter um segundo modelo que vai se afastando do primeiro.

## O endereço está em um aparelho, e em mais nenhum lugar {/* #the-address-is-on-one-device-and-nowhere-else */}

Este é o único dado que identifica diretamente onde alguém mora em todo o LabFlow, e é tratado como tal.

Ele é armazenado na **visita**, nunca no registro do paciente. Nunca aparece em uma lista, nunca em um endereço da web, nem na página da própria visita: um gerente que revisa uma lista de trabalho não precisa dele, e cada tela que o mostra é mais um lugar por onde ele pode vazar.

A única forma de lê-lo é no celular do flebotomista **designado para aquela visita**, e só enquanto a visita está de fato em andamento. Não o colega do outro turno. Não o gerente que vê todo o resto do agendamento. **Cada leitura bem-sucedida é registrada**, então um gerente vê *que* o endereço foi lido, e quantas vezes, sem nunca ver a linha em si.

## A página de rotas mostra a distância, nunca o lugar {/* #the-routes-page-shows-how-far-never-where */}

**`/home-collection/routes`**: as rondas do dia como uma lista ordenada de paradas, com um esquema ao lado.

A lista é a especificação; o esquema é a ilustração. Ele mostra a forma de uma ronda (quantas paradas, quais foram feitas, em que ordem) e, se os dois discordarem, quem está certa é a lista.

**De propósito, não é um mapa de onde as pessoas moram.** Um alfinete em uma rua é um endereço em outra forma, e esta é uma página de gerente. As distâncias e os tempos de percurso que você vê são medidos pelo aparelho do próprio flebotomista, que já tem os endereços por direito; o gerente recebe os números sem os locais.

## O otimizador propõe; uma pessoa aceita {/* #the-optimiser-proposes-a-person-accepts */}

Ele não tem como saber que o paciente das 10:00 faz diálise às 11. Por isso, uma nova ordem que economiza nove minutos é uma sugestão com o raciocínio à mostra, nunca uma mudança que acontece na manhã de alguém enquanto a pessoa dirige.

Quando não há nada que valha a pena propor, os botões **somem**, em vez de ficar apagados. Um "Aceitar a nova ordem" desativado dá a entender que existe uma proposta. Recusar uma sugestão também é registrado: ela continua visível, porque o motivo da recusa pode não valer amanhã.

## O celular funciona sem sinal {/* #the-phone-works-with-no-signal */}

**`/home-collection/mobile-capture`**: uma parada por vez, com uma mão só, desenhada para 320 a 390 pixels e não para um computador. É a única tela do LabFlow feita assim, e é por isso que as ações são botões de largura inteira ao alcance do polegar.

**Sem conexão é o estado normal, não o estado de erro.** Um flebotomista na escada de um prédio não tem sinal e continua trabalhando. Cada toque é gravado primeiro no aparelho e sincronizado depois, então a faixa informa uma *fila* e não uma falha, e nada na tela é desativado porque a rede caiu.

Cada evento da fila leva **a hora em que de fato aconteceu**, não a hora do envio: uma parada registrada às 08:41 e sincronizada às 09:20 fica no registro como 08:41. Apertar o mesmo botão duas vezes registra um só evento, e uma sincronização interrompida e refeita não grava nada a mais.

A fila fica à vista, de propósito. É a diferença entre confiar no aparelho e refazer trabalho no fim do turno porque ninguém sabia dizer se as três últimas paradas tinham sido salvas.

O que o flebotomista registra no celular está descrito em [registros em campo](./field-captures.md), e o aplicativo em si, na [página do Android](../getting-started/android-app.md). Depois o tubo se junta aos outros no [registro de amostras](./accessioning.md).
