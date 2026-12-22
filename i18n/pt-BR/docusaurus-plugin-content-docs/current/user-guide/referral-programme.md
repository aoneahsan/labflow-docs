---
slug: /user-guide/referral-programme
title: Programa de indicação
description: "Como funcionam as indicações do LabFlow: o seu link, quando uma indicação é confirmada, pontos e selos, e meses de plano guardados para um laboratório seu."
keywords:
  - programa de indicação
  - link de indicação
  - recompensas por indicação
  - meses de plano do LabFlow
image: /img/labflow-social-card.png
---

# Programa de indicação

**`/profile/referrals`**, a que se chega pelo botão **Indicações** do seu perfil. *"Compartilhe o seu link. Quando alguém cria uma conta no LabFlow por ele, a indicação é contada aqui. Você vê quantas pessoas entraram, nunca quem são."*

O LabFlow não envia nada em seu nome. O link é a única coisa que a página cria.

## O seu link {/* #your-link */}

O link tem a forma `/register?ref=CODE`. Ele só conta para uma conta **nova**, ligada no momento em que essa conta é criada e nunca mais de uma hora depois. Uma conta que já existia não pode ser indicada.

Uma indicação é **confirmada quando a conta é criada**: o login é pelo Google, então o endereço já está verificado. Uma indicação que depois se descobre vir de uma conta removida ou abusiva é marcada como **anulada**; ela continua contada em vez de sumir, e uma linha de correção retira o que ela somou.

## O que uma indicação confirmada soma {/* #what-a-confirmed-referral-adds */}

A página informa a regra atual em uma frase, montada com os números do administrador. As partes são:

- **Pontos** na sua conta, seja você dono de um laboratório ou não.
- **Um selo de indicação**, com data. Os selos se acumulam: um por indicação confirmada.
- **Meses de plano**, depois de certo número de indicações confirmadas. Eles ficam **guardados na sua conta**, não são aplicados automaticamente.

**Aplicar um mês de plano** é um passo à parte: escolha **um laboratório seu**. Ele vale só para esse laboratório, nunca para todos aqueles a que você pertence. Se você não é dono de nenhum, o mês fica guardado até ser. Um mês concedido estende um plano pago que você já tem, em vez de substituí-lo: ele passa a valer quando o seu plano atual termina.

Tudo o que foi ganho fica listado em uma tabela que **só recebe acréscimos**. Nada é editado depois de escrito; uma correção é uma linha própria.

## Quando o programa está em pausa {/* #when-the-programme-is-paused */}

O seu link continua funcionando e uma conta nova ainda é ligada a ele, mas **nada é concedido**. A página diz isso em uma frase.

## O que um administrador controla {/* #what-an-administrator-controls */}

Em **Programa de indicação**, nas configurações da plataforma (veja [Administração da plataforma](./platform-administration.md#platform-settings-and-maintenance)), cada número é um campo do administrador, lido pelo servidor quando uma indicação é confirmada:

| Campo | Observações |
|---|---|
| Ligado / desligado | Desligado interrompe todas as concessões |
| Pontos por indicação confirmada | |
| Selo | *Indicação (com data, acumula)* |
| Indicações confirmadas por concessão de plano | Pelo menos 1 |
| Meses concedidos · Plano concedido | Só planos pagos ativos |
| Teto de meses de plano por período móvel de um ano | Em branco quer dizer sem teto, que é o padrão. Acima do teto, os pontos e o selo continuam sendo dados; só o mês de plano para |

Uma mudança vale a partir da próxima indicação confirmada. **Nada que já foi concedido é reescrito.**
