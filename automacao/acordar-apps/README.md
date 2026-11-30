# Acordar apps do portfólio

Mantém no ar os apps do portfólio publicados no **Streamlit Community Cloud** e no **Hugging Face Spaces**, para que quem abrir o link não encontre o app dormindo.

## Por que existe

O Streamlit Community Cloud coloca um app para dormir depois de cerca de **12 horas sem acesso**, e não há configuração nem plano pago que mude isso. O Hugging Face, no plano gratuito, também hiberna Spaces sem uso. Para acordá-los, alguém precisa abrir a página e clicar em *Yes, get this app back up!* (Streamlit) ou *Restart this Space* (Hugging Face). Uma requisição HTTP comum não resolve: o servidor responde 200 com o app ainda dormindo.

## Como funciona

O workflow [`acordar-apps.yml`](../../.github/workflows/acordar-apps.yml) roda **a cada 6 horas** e também pode ser disparado manualmente. Para cada app listado em [`apps.json`](apps.json), o script [`acordar_apps.py`](acordar_apps.py):

1. abre o app num Chromium sem interface (Playwright);
2. clica no botão de acordar, se ele aparecer;
3. no Hugging Face, acompanha o estágio do Space pela API pública (`/api/spaces/<space>/runtime`) até ficar `RUNNING` e então abre o app Gradio no domínio dele;
4. só considera sucesso quando o app carregou conteúdo visível e não mostra erro na tela;
5. tenta de novo uma vez se falhar.

Cada execução escreve um resumo na aba **Actions** do repositório:

| Situação | Significado |
|---|---|
| 🟢 no ar | o app já estava acordado |
| 🟡 acordado | estava dormindo e foi acordado nesta execução |
| 🔴 falhou | não carregou; a execução fica vermelha e o GitHub avisa por e-mail |

Não usa IA nem custa nada: em repositório público, os minutos do GitHub Actions são gratuitos, e cada execução leva cerca de um minuto.

## Manutenção

- **Incluir ou tirar um app:** editar `apps.json`, sem mexer no código. O campo `plataforma` é `streamlit` ou `huggingface`; no Hugging Face, informe também `space` (`usuario/nome`).
- **Rodar agora:** aba *Actions* → *Acordar apps do portfólio* → *Run workflow*.
- **Rodar localmente:**
  ```powershell
  pip install -r automacao/acordar-apps/requirements.txt
  python -m playwright install chromium
  python automacao/acordar-apps/acordar_apps.py
  ```
- **Se começar a falhar sempre:** a plataforma pode ter mudado a página de acordar. Os textos e seletores que o script procura estão no topo de `acordar_apps.py`, em `app_carregado()` (Streamlit) e em `visitar_hf()` (Hugging Face).
- **60 dias sem commits:** o GitHub pausa workflows agendados em repositórios sem atividade nesse período e avisa por e-mail. Para retomar, basta clicar em *Enable workflow* na aba *Actions*.
