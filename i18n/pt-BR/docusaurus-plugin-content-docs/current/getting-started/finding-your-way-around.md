---
sidebar_position: 3
slug: /getting-started/finding-your-way-around
title: Como se orientar
description: "Como se orientar no LabFlow: o menu lateral feito para a sua função, a gaveta no celular, os nove ajustes de aparência, os tours e os endereços das telas."
keywords:
  - navegação do LabFlow
  - estrutura do LabFlow
  - aparência do LabFlow
  - interface do LabFlow
image: /img/labflow-social-card.png
---

# Como se orientar

Depois do login, o LabFlow é uma estrutura só: um menu lateral à esquerda, uma barra superior e a página.

## O menu lateral {/* #the-navigation-rail */}

O menu é **feito para a sua função**. Um técnico vê os grupos de bancada, qualidade e referência; um recepcionista vê a recepção; um gerente de laboratório vê visão geral, operações, o laboratório e interoperabilidade; um responsável pela qualidade vê qualidade, conformidade e procedimento; um assistente de faturamento vê cobrança e estoque; o proprietário de um laboratório vê Meu laboratório, Solicitações e Conta. Pacientes e profissionais de saúde têm as suas próprias estruturas (o [portal do paciente](../user-guide/patient-portal.md) e o [portal do profissional de saúde](../user-guide/clinician-portal.md)), e os administradores da plataforma têm [a plataforma](../user-guide/platform-administration.md).

**Ele só mostra o que esta pessoa pode de fato abrir.** Um grupo com todos os itens ocultos nem é desenhado, em vez de sobrar como um título vazio. Um item de um módulo que um administrador da plataforma desligou também fica oculto, e o endereço dele é recusado.

Cada tela também tem um endereço, e o [guia do usuário](../user-guide/overview.md) cita todos, então dá para criar um link direto para uma página que não está no seu menu. O acesso continua sendo verificado quando ela abre.

Abaixo de 1024px, o menu dá lugar a um botão que abre uma gaveta com os mesmos itens. É o mesmo aplicativo em qualquer largura, não uma versão reduzida.

## A barra superior {/* #the-top-bar */}

A barra superior traz a busca do laboratório, o controle de aparência e o menu da sua conta, que é por onde você sai.

**A caixa de busca** encontra pacientes pelo nome ou pelo número do prontuário, amostras pelo número da amostra e pedidos pelo número do pedido, sempre só no seu laboratório. Digite três caracteres; a lista abaixo da caixa mostra até cinco de cada tipo. As setas percorrem a lista, e Enter abre o registro destacado. O que você digita nunca vai para a barra de endereços. A página Pacientes pesquisa o cadastro inteiro.

## O controle de aparência {/* #the-theme-control */}

Um controle, um painel, **nove ajustes**: claro e escuro, tratamento de cor, arredondamento dos cantos, densidade, tamanho do texto, tipo de letra, estilo das superfícies, movimento e som. O ponteiro é sempre o do seu navegador. Todos são aplicados antes da primeira imagem na tela, então o tema errado nunca pisca, e a escolha fica guardada no seu aparelho.

Ele está disponível com ou sem login.

## Tours das páginas {/* #page-tours */}

Logo antes do controle de aparência fica **Fazer um tour desta página**: o mesmo botão, no mesmo lugar, em toda página que tem um tour. Veja [Tours das páginas e Como o LabFlow funciona](./tours-and-walkthrough.md).

## Caminhos e links entre registros {/* #breadcrumbs-and-record-links */}

Os registros levam uns aos outros em vez de obrigar você a navegar. Um resultado cita o paciente; um pedido cita o paciente para quem foi feito; uma amostra cita o pedido de que veio. Seguir esses links costuma ser mais rápido do que qualquer menu.

## O que vai em um endereço, e o que não vai {/* #what-travels-in-a-url-and-what-does-not */}

**Nenhum nome, e-mail ou matrícula aparece em um endereço do LabFlow.** Uma pessoa é indicada por uma referência imprimível (`u-1001`), não por algo que a identifique.

A busca de pacientes é a exceção, de propósito: a caixa de busca escreve o que você digitou em `?q=`, para que a busca possa ser compartilhada, salva nos favoritos e reaberta. É uma decisão tomada com o custo conhecido; veja em [arquitetura](../architecture/overview.md) o que resulta dela.

Se você prefere ver a ler, [faça o tour de uma página](./tours-and-walkthrough.md). Quando já conhecer o caminho, o [guia do usuário](../user-guide/overview.md) tem uma página para cada área, e as escolhas que valem para todo o laboratório estão em [configurações](../user-guide/settings.md).
