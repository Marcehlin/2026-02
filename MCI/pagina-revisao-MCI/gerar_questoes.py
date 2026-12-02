"""Gera questoes.js a partir de banco_questoes.json.

Rode de novo sempre que editar o JSON:
    python gerar_questoes.py
O site lê os dados de questoes.js (window.BANCO = ...) porque, abrindo o
index.html direto do disco (file://), o navegador não deixa carregar o JSON.
"""
import json
from pathlib import Path

aqui = Path(__file__).resolve().parent
banco = json.loads((aqui / "banco_questoes.json").read_text(encoding="utf-8"))
js = "// Gerado por gerar_questoes.py a partir de banco_questoes.json. Não edite à mão.\n"
js += "window.BANCO = " + json.dumps(banco, ensure_ascii=False, indent=1) + ";\n"
(aqui / "questoes.js").write_text(js, encoding="utf-8")
print(f"questoes.js gerado com {len(banco['questoes'])} questões.")
