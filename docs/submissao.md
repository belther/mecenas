# Textos para a submissão no Hack Brasil 2026

Rascunho preparado em 26/11/2026 para o Nabo revisar e colar no formulário.
A senha das contas de demonstração **não** está aqui: ela vai só no formulário.

## Nome do projeto

Mecenas

## Trilha

Cultura & economia criativa

## Pitch (uma frase)

Mecenas é uma plataforma gratuita de encomenda de ilustrações em que o artista
nunca trabalha sem uma oferta aceita e paga, e a plataforma não cobra nada dele.

## Descrição

**Problema.** Ilustradores independentes no Brasil perdem trabalho e dinheiro
com clientes que somem, não pagam ou pedem "testes" gratuitos. Sites de
concurso fazem muitos artistas trabalharem de graça para que só um receba.

**Solução.** No Mecenas, o cliente descreve a ideia e define um valor por
artista. Os artistas apenas se candidatam: ninguém desenha antes de uma oferta
aceita. O cliente escolhe artistas e monta uma fila de reserva; cada oferta tem
24 horas de resposta e, se for recusada ou expirar, segue para o próximo da
fila. Quando o artista aceita, o cliente paga um Pix e o valor fica reservado
antes do primeiro traço.

A entrega vem com prévia com marca d'água e imagens do processo. O cliente tem
duas revisões e 72 horas para avaliar cada versão; sem resposta, a entrega é
aprovada automaticamente e o repasse é liberado. Na aprovação, o cliente baixa
o arquivo final com uma licença de uso escrita. Se o cliente suspeitar de uso
de IA, a contestação vai para revisão humana da plataforma, não para o
cliente: se for acolhida, o cliente é reembolsado e não fica com o arquivo; se
não, o artista recebe. Perfis mostram fatos de reputação (encomendas
concluídas, contestações acolhidas), não só estrelas. Taxa para artistas: zero.

**O que funciona hoje.** Todo o fluxo acima, em português, com dados
fictícios. Em ambiente de desenvolvimento, um Pix real em modo de teste da
AbacatePay foi confirmado pelo webhook do provedor, e uma contestação acolhida
terminou em reembolso confirmado no sandbox. Na demonstração pública, os
pagamentos são de demonstração e estão identificados na tela.

**Limites, com honestidade.** O repasse ao artista é simulado: no sandbox, o
reembolso não desfaz o split para a subconta, então não afirmamos custódia
real. Em produção, o Mecenas usaria um provedor de custódia licenciado.

**Tecnologia.** Next.js (App Router, TypeScript), Convex (banco, funções
agendadas para os prazos e armazenamento de arquivos), Vercel e AbacatePay em
modo de teste. Desenvolvido com agentes de IA e com o Anvil, o fluxo de
trabalho do autor, que não faz parte da aplicação.

## Link do repositório

https://github.com/belther/mecenas

## Link da demonstração

https://mecenas-azure.vercel.app

Para avaliar: abra https://mecenas-azure.vercel.app/painel e entre com uma das
contas abaixo. Senha: **[colar aqui só no formulário]**.

| Conta | Papel | O que ver |
| --- | --- | --- |
| `demo-cliente` | Cliente | Encomendas A–F: escolher artistas, avaliar entregas, baixar arquivo e licença |
| `demo-artista-iara` | Artista | Oferta para aceitar ou recusar; entrega em avaliação |
| `demo-artista-tomas` | Artista | Fila de reserva; entrega aprovada |
| `demo-artista-bento` | Artista | Entrega contestada por uso de IA |
| `demo-revisor` | Plataforma | Decidir a contestação de uso de IA |

**Antes de avaliar: exemplos compartilhados e prazos reais.** As contas e as
encomendas A–F são as mesmas para todos os avaliadores, e os prazos do produto
correm de verdade a partir da preparação dos dados:

- **B:** a oferta para Iara expira em 24 horas e segue para Tomás, na fila de
  reserva, que tem mais 24 horas. Depois disso, B fica sem oferta pendente.
- **D:** sem avaliação do cliente, a entrega é aprovada automaticamente em
  72 horas e o repasse simulado é liberado.
- Se outro avaliador já agiu (por exemplo, recusou a oferta de B ou decidiu a
  contestação de F), você vê o resultado dessa ação, não o estado inicial.

Isso é o produto funcionando: prazos e fila de reserva são regras centrais, e
os prazos aparecem na tela. Continuam interativos: **A** (escolher artistas e
montar a fila), **E** (baixar o arquivo final e a licença), **F** (decidir a
contestação, enquanto ninguém a decidiu) e **C** (mostra que o Pix está
desligado nesta demonstração). Para ver uma etapa que já passou, assista ao
vídeo (seção "Vídeo", abaixo), que mostra o fluxo completo desde o início.
Para ter uma cópia só sua, no estado inicial, siga o "Quick start for judges"
do README: `npm run demo:seed` recria A–F em poucos minutos.

Por segurança, cada conta aceita poucas entradas seguidas (depois, uma por
minuto). Se aparecer "Muitas tentativas", aguarde um minuto ou use outra conta.

## Vídeo

<!-- VIDEO-LINK: substituir a linha abaixo pelo link do vídeo final. -->
[link do vídeo final, quando gravado]
