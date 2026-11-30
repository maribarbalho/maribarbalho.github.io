# Acordar apps do Streamlit

Mantém no ar os apps do portfólio publicados no **Streamlit Community Cloud**, para que quem abrir o link não encontre a tela "This app has gone to sleep".

## Por que existe

O Community Cloud coloca um app para dormir depois de cerca de **12 horas sem acesso**. Não há configuração nem plano pago que mude isso. Para acordá-lo, alguém precisa abrir a página e clicar em *Yes, get this app back up!*. Uma requisição HTTP comum não resolve: o servidor responde 200 com o app ainda dormindo.

## Como funciona

O workflow [`acordar-apps.yml`](../../.github/workflows/acordar-apps.yml) roda **a cada 6 horas** e também pode ser disparado manualmente. Para cada app listado em [`apps.json`](apps.json), o script [`acordar_apps.py`](acordar_apps.py):

1. abre o app num Chromium sem interface (Playwright);
2. clica no botão de acordar, se ele aparecer;
3. só considera sucesso quando o app carregou conteúdo visível e não mostra erro na tela;
4. tenta de novo uma vez se falhar.

Cada execução escreve um resumo na aba **Actions** do repositório:

| Situação | Significado |
|---|---|
| 🟢 no ar | o app já estava acordado |
| 🟡 acordado | estava dormindo e foi acordado nesta execução |
| 🔴 falhou | não carregou; a execução fica vermelha e o GitHub avisa por e-mail |

Não usa IA nem custa nada: em repositório público, os minutos do GitHub Actions são gratuitos, e cada execução leva cerca de um minuto.

## Manutenção

- **Incluir ou tirar um app:** editar `apps.json`, sem mexer no código.
- **Rodar agora:** aba *Actions* → *Acordar apps do Streamlit* → *Run workflow*.
- **Rodar localmente:**
  ```powershell
  pip install -r automacao/acordar-apps/requirements.txt
  python -m playwright install chromium
  python automacao/acordar-apps/acordar_apps.py
  ```
- **Se começar a falhar sempre:** o Streamlit pode ter mudado a página de acordar. Os textos e seletores que o script procura estão no topo de `acordar_apps.py` e em `app_carregado()`.
- **60 dias sem commits:** o GitHub pausa workflows agendados em repositórios sem atividade nesse período e avisa por e-mail. Para retomar, basta clicar em *Enable workflow* na aba *Actions*.
