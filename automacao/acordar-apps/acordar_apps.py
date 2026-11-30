"""Mantém acordados os apps do portfólio publicados no Streamlit Community Cloud.

O Community Cloud coloca um app para dormir depois de um período sem acesso e,
para acordá-lo, alguém precisa abrir a página e clicar em "Yes, get this app back up!".
Uma requisição HTTP simples não basta: o servidor responde 200 com o app ainda dormindo.

Este script abre cada app num Chromium sem interface (Playwright), clica no botão de
acordar quando ele aparece e só considera sucesso quando o app termina de carregar
sem erro na tela. Sai com código 1 se algum app falhar, para o GitHub Actions marcar
a execução como falha e notificar por e-mail.

Uso: python acordar_apps.py [caminho/para/apps.json]
"""

from __future__ import annotations

import json
import os
import re
import sys
import time
from dataclasses import dataclass
from pathlib import Path

from playwright.sync_api import Error as PlaywrightError
from playwright.sync_api import Page, sync_playwright

CONFIG_PADRAO = Path(__file__).with_name("apps.json")
BOTAO_ACORDAR = re.compile(r"get this app back up", re.IGNORECASE)
TEMPO_CARREGAR_S = 240  # um app acordando pode levar alguns minutos para instalar dependências
TENTATIVAS = 2


@dataclass
class Resultado:
    nome: str
    url: str
    situacao: str  # "no ar" | "acordado" | "falhou"
    segundos: float
    detalhe: str = ""

    @property
    def ok(self) -> bool:
        return self.situacao != "falhou"


def app_carregado(page: Page) -> tuple[bool, str]:
    """O app roda dentro de um iframe; confere se o conteúdo do Streamlit apareceu sem exceção."""
    frame = page.frame_locator("iframe[title='streamlitApp']")
    try:
        frame.locator("[data-testid='stApp']").wait_for(state="attached", timeout=TEMPO_CARREGAR_S * 1000)
        # Espera conteúdo visível de verdade, não só o esqueleto da página. O filtro de
        # visibilidade importa: o primeiro bloco de markdown costuma ser um <style> (invisível).
        frame.locator("[data-testid='stMarkdownContainer']").locator("visible=true").first.wait_for(
            state="visible", timeout=TEMPO_CARREGAR_S * 1000)
    except PlaywrightError as e:
        return False, f"o conteúdo do app não carregou ({type(e).__name__})"
    if frame.locator("[data-testid='stException']").count() > 0:
        return False, "o app carregou, mas mostra um erro na tela"
    return True, ""


def visitar(page: Page, nome: str, url: str) -> Resultado:
    inicio = time.monotonic()
    page.goto(url, wait_until="domcontentloaded", timeout=90_000)

    acordou = False
    botao = page.get_by_role("button", name=BOTAO_ACORDAR)
    try:
        botao.wait_for(state="visible", timeout=15_000)
        botao.click()
        acordou = True
    except PlaywrightError:
        pass  # sem botão: o app já estava no ar (ou está iniciando)

    ok, detalhe = app_carregado(page)
    segundos = round(time.monotonic() - inicio, 1)
    if not ok:
        return Resultado(nome, url, "falhou", segundos, detalhe)
    return Resultado(nome, url, "acordado" if acordou else "no ar", segundos)


def resumo_markdown(resultados: list[Resultado]) -> str:
    icone = {"no ar": "🟢", "acordado": "🟡", "falhou": "🔴"}
    linhas = ["## Apps do portfólio no Streamlit Cloud", "",
              "| App | Situação | Tempo | Detalhe |", "|---|---|---|---|"]
    for r in resultados:
        linhas.append(f"| [{r.nome}]({r.url}) | {icone[r.situacao]} {r.situacao} | {r.segundos:.0f} s | {r.detalhe} |")
    linhas += ["", "🟢 já estava no ar · 🟡 estava dormindo e foi acordado · 🔴 não carregou"]
    return "\n".join(linhas) + "\n"


def main() -> int:
    config = Path(sys.argv[1]) if len(sys.argv) > 1 else CONFIG_PADRAO
    apps = json.loads(config.read_text(encoding="utf-8"))["apps"]
    resultados: list[Resultado] = []

    with sync_playwright() as p:
        navegador = p.chromium.launch()
        contexto = navegador.new_context(viewport={"width": 1280, "height": 900}, locale="pt-BR")
        for app in apps:
            resultado = None
            for tentativa in range(1, TENTATIVAS + 1):
                page = contexto.new_page()
                try:
                    resultado = visitar(page, app["nome"], app["url"])
                except PlaywrightError as e:
                    resultado = Resultado(app["nome"], app["url"], "falhou", 0.0, f"erro ao abrir a página ({type(e).__name__})")
                finally:
                    page.close()
                if resultado.ok:
                    break
                print(f"  tentativa {tentativa} falhou para {app['nome']}: {resultado.detalhe}")
            resultados.append(resultado)
            print(f"{resultado.situacao:>8} · {resultado.segundos:5.0f} s · {resultado.nome}")
        navegador.close()

    resumo = resumo_markdown(resultados)
    if os.environ.get("GITHUB_STEP_SUMMARY"):
        with open(os.environ["GITHUB_STEP_SUMMARY"], "a", encoding="utf-8") as f:
            f.write(resumo)

    falhas = [r for r in resultados if not r.ok]
    if falhas:
        print(f"\n{len(falhas)} app(s) não carregaram: " + ", ".join(r.nome for r in falhas))
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
