"""
Adiciona o campo `nivel: 'Médio' | 'Superior'` a cada card nos arquivos de dados.
"""
import re
import os

BASE_DIR = os.path.join(os.path.dirname(__file__), 'data')

# ──────────────────────────────────────────────────────────────────────────────
# Classificações: card_id → 'Médio' | 'Superior'
# ──────────────────────────────────────────────────────────────────────────────

CLASSIFICATIONS = {
    # ── redes.js ──────────────────────────────────────────────────────────────
    'redes_001':'Médio',  'redes_002':'Médio',  'redes_003':'Médio',
    'redes_004':'Superior','redes_005':'Superior','redes_006':'Médio',
    'redes_007':'Médio',  'redes_008':'Médio',  'redes_009':'Superior',
    'redes_010':'Superior','redes_011':'Médio',  'redes_012':'Médio',
    'redes_013':'Médio',  'redes_014':'Médio',  'redes_015':'Superior',
    'redes_016':'Superior','redes_017':'Médio',  'redes_018':'Médio',
    'redes_019':'Superior','redes_020':'Médio',  'redes_021':'Médio',
    'redes_022':'Médio',  'redes_023':'Superior','redes_024':'Superior',
    'redes_025':'Médio',  'redes_026':'Médio',  'redes_027':'Superior',
    'redes_028':'Superior','redes_029':'Médio',  'redes_030':'Médio',
    'redes_031':'Superior','redes_032':'Médio',  'redes_033':'Superior',
    'redes_034':'Médio',  'redes_035':'Superior','redes_036':'Médio',
    'redes_037':'Superior','redes_038':'Superior','redes_039':'Superior',
    'redes_040':'Médio',  'redes_041':'Superior','redes_042':'Médio',
    'redes_043':'Médio',  'redes_044':'Superior','redes_045':'Médio',
    'redes_046':'Superior','redes_047':'Médio',  'redes_048':'Superior',
    'redes_049':'Superior','redes_050':'Superior','redes_051':'Superior',
    'redes_052':'Médio',  'redes_053':'Superior','redes_054':'Médio',
    'redes_055':'Superior','redes_056':'Superior','redes_057':'Superior',
    'redes_058':'Médio',  'redes_059':'Médio',  'redes_060':'Superior',
    'redes_061':'Superior','redes_062':'Médio',  'redes_063':'Médio',
    'redes_064':'Superior','redes_065':'Superior','redes_066':'Médio',
    'redes_067':'Médio',  'redes_068':'Superior','redes_069':'Médio',
    'redes_070':'Superior','redes_071':'Superior','redes_072':'Médio',
    'redes_073':'Médio',  'redes_074':'Médio',  'redes_075':'Superior',
    'redes_076':'Médio',  'redes_077':'Médio',  'redes_078':'Médio',
    'redes_079':'Superior','redes_080':'Médio',  'redes_081':'Superior',
    'redes_082':'Superior','redes_083':'Médio',  'redes_084':'Superior',
    'redes_085':'Médio',  'redes_086':'Superior','redes_087':'Superior',
    'redes_088':'Superior','redes_089':'Superior','redes_090':'Médio',
    'redes_091':'Médio',  'redes_092':'Médio',  'redes_093':'Superior',
    'redes_094':'Médio',  'redes_095':'Superior','redes_096':'Médio',
    'redes_097':'Superior','redes_098':'Médio',  'redes_099':'Médio',
    'redes_100':'Superior','redes_101':'Superior','redes_102':'Superior',
    'redes_103':'Superior','redes_104':'Médio',  'redes_105':'Superior',
    'redes_106':'Médio',  'redes_107':'Superior','redes_108':'Médio',
    'redes_109':'Médio',  'redes_110':'Superior',

    # ── seguranca.js ───────────────────────────────────────────────────────────
    'seg_001':'Superior', 'seg_002':'Superior', 'seg_003':'Superior',
    'seg_004':'Médio',    'seg_005':'Médio',    'seg_006':'Superior',
    'seg_007':'Médio',    'seg_008':'Médio',    'seg_009':'Superior',
    'seg_010':'Médio',    'seg_011':'Médio',    'seg_012':'Superior',
    'seg_013':'Médio',    'seg_014':'Médio',    'seg_015':'Superior',
    'seg_016':'Médio',    'seg_017':'Médio',    'seg_018':'Médio',
    'seg_019':'Superior', 'seg_020':'Superior', 'seg_021':'Médio',
    'seg_022':'Superior', 'seg_023':'Médio',    'seg_024':'Médio',
    'seg_025':'Médio',    'seg_026':'Médio',    'seg_027':'Superior',
    'seg_028':'Médio',    'seg_029':'Superior', 'seg_030':'Médio',
    'seg_031':'Superior', 'seg_032':'Superior', 'seg_033':'Médio',
    'seg_034':'Médio',    'seg_035':'Médio',    'seg_036':'Superior',
    'seg_037':'Superior', 'seg_038':'Médio',    'seg_039':'Superior',
    'seg_040':'Superior', 'seg_041':'Superior', 'seg_042':'Médio',
    'seg_043':'Superior', 'seg_044':'Superior', 'seg_045':'Médio',
    'seg_046':'Médio',    'seg_047':'Superior', 'seg_048':'Superior',
    'seg_049':'Médio',    'seg_050':'Médio',

    # ── bancoDados.js ──────────────────────────────────────────────────────────
    'bd_001':'Superior',  'bd_002':'Superior',  'bd_003':'Superior',
    'bd_004':'Médio',     'bd_005':'Médio',     'bd_006':'Médio',
    'bd_007':'Médio',     'bd_008':'Médio',     'bd_009':'Médio',
    'bd_010':'Médio',     'bd_011':'Superior',  'bd_012':'Superior',
    'bd_013':'Médio',     'bd_014':'Médio',     'bd_015':'Médio',
    'bd_016':'Médio',     'bd_017':'Superior',  'bd_018':'Superior',
    'bd_019':'Superior',  'bd_020':'Médio',     'bd_021':'Médio',
    'bd_022':'Superior',  'bd_023':'Médio',     'bd_024':'Superior',
    'bd_025':'Superior',  'bd_026':'Superior',  'bd_027':'Médio',
    'bd_028':'Superior',  'bd_029':'Médio',     'bd_030':'Médio',
    'bd_031':'Superior',  'bd_032':'Médio',     'bd_033':'Superior',
    'bd_034':'Médio',     'bd_035':'Médio',     'bd_036':'Médio',
    'bd_037':'Superior',  'bd_038':'Médio',     'bd_039':'Superior',
    'bd_040':'Médio',     'bd_041':'Superior',  'bd_042':'Superior',
    'bd_043':'Superior',  'bd_044':'Médio',     'bd_045':'Superior',

    # ── so.js ──────────────────────────────────────────────────────────────────
    'so_001':'Médio',   'so_002':'Médio',   'so_003':'Médio',
    'so_004':'Médio',   'so_005':'Médio',   'so_006':'Médio',
    'so_007':'Médio',   'so_008':'Médio',   'so_009':'Superior',
    'so_010':'Médio',   'so_011':'Superior','so_012':'Superior',
    'so_013':'Médio',   'so_014':'Superior','so_015':'Superior',
    'so_016':'Médio',   'so_017':'Superior','so_018':'Médio',
    'so_019':'Médio',   'so_020':'Médio',   'so_021':'Superior',
    'so_022':'Médio',   'so_023':'Médio',   'so_024':'Médio',
    'so_025':'Médio',   'so_026':'Médio',   'so_027':'Médio',
    'so_028':'Médio',   'so_029':'Médio',   'so_030':'Médio',
    'so_031':'Médio',   'so_032':'Médio',   'so_033':'Superior',
    'so_034':'Superior','so_035':'Médio',   'so_036':'Médio',
    'so_037':'Médio',   'so_038':'Superior','so_039':'Médio',
    'so_040':'Superior','so_041':'Superior','so_042':'Médio',
    'so_043':'Médio',   'so_044':'Superior','so_045':'Médio',
    'so_046':'Superior','so_047':'Médio',   'so_048':'Médio',
    'so_049':'Superior','so_050':'Médio',   'so_051':'Superior',
    'so_052':'Superior','so_053':'Médio',   'so_054':'Médio',
    'so_055':'Médio',   'so_056':'Superior','so_057':'Superior',
    'so_058':'Superior','so_059':'Médio',   'so_060':'Superior',
    'so_061':'Médio',   'so_062':'Superior','so_063':'Médio',
    'so_064':'Médio',   'so_065':'Médio',   'so_066':'Superior',
    'so_067':'Superior','so_068':'Superior','so_069':'Médio',
    'so_070':'Superior','so_071':'Médio',   'so_072':'Superior',
    'so_073':'Superior','so_074':'Médio',   'so_075':'Médio',
    'so_076':'Médio',   'so_077':'Médio',   'so_078':'Superior',
    'so_079':'Superior','so_080':'Médio',   'so_081':'Médio',
    'so_082':'Superior','so_083':'Médio',   'so_084':'Médio',
    'so_085':'Médio',   'so_086':'Médio',   'so_087':'Superior',
    'so_088':'Médio',   'so_089':'Médio',   'so_090':'Superior',
    'so_091':'Médio',   'so_092':'Superior','so_093':'Superior',
    'so_094':'Superior','so_095':'Médio',   'so_096':'Superior',
    'so_097':'Superior','so_098':'Médio',   'so_099':'Médio',
    'so_100':'Médio',   'so_101':'Superior','so_102':'Superior',
    'so_103':'Superior','so_104':'Superior','so_105':'Superior',
    'so_106':'Superior','so_107':'Superior','so_108':'Superior',
    'so_109':'Superior','so_110':'Superior',

    # ── engSoftware.js ─────────────────────────────────────────────────────────
    'es_001':'Médio',    'es_002':'Médio',    'es_003':'Médio',
    'es_004':'Médio',    'es_005':'Superior', 'es_006':'Médio',
    'es_007':'Médio',    'es_008':'Médio',    'es_009':'Superior',
    'es_010':'Superior', 'es_011':'Superior', 'es_012':'Superior',
    'es_013':'Superior', 'es_014':'Superior', 'es_015':'Médio',
    'es_016':'Superior', 'es_017':'Superior', 'es_018':'Superior',
    'es_019':'Superior', 'es_020':'Médio',    'es_021':'Superior',
    'es_022':'Superior', 'es_023':'Médio',    'es_024':'Superior',
    'es_025':'Superior', 'es_026':'Médio',    'es_027':'Médio',
    'es_028':'Superior', 'es_029':'Médio',    'es_030':'Superior',
    'es_031':'Superior', 'es_032':'Superior', 'es_033':'Médio',
    'es_034':'Superior', 'es_035':'Médio',    'es_036':'Superior',
    'es_037':'Superior', 'es_038':'Superior', 'es_039':'Superior',
    'es_040':'Superior', 'es_041':'Médio',    'es_042':'Superior',
    'es_043':'Médio',    'es_044':'Médio',    'es_045':'Médio',
    'es_046':'Superior', 'es_047':'Superior', 'es_048':'Superior',
    'es_049':'Superior', 'es_050':'Superior', 'es_051':'Superior',
    'es_052':'Médio',    'es_053':'Superior', 'es_054':'Superior',
    'es_055':'Superior', 'es_056':'Superior', 'es_057':'Superior',
    'es_058':'Médio',    'es_059':'Médio',    'es_060':'Superior',
    'es_061':'Superior', 'es_062':'Médio',    'es_063':'Médio',
    'es_064':'Superior', 'es_065':'Superior', 'es_066':'Superior',
    'es_067':'Superior', 'es_068':'Médio',    'es_069':'Superior',
    'es_070':'Médio',    'es_071':'Superior', 'es_072':'Médio',
    'es_073':'Superior', 'es_074':'Superior', 'es_075':'Superior',
    'es_076':'Superior', 'es_077':'Superior', 'es_078':'Médio',
    'es_079':'Superior', 'es_080':'Médio',    'es_081':'Médio',
    'es_082':'Superior', 'es_083':'Superior', 'es_084':'Médio',
    'es_085':'Superior', 'es_086':'Superior', 'es_087':'Superior',
    'es_088':'Médio',    'es_089':'Superior', 'es_090':'Superior',
    'es_091':'Superior', 'es_092':'Superior', 'es_093':'Médio',
    'es_094':'Superior', 'es_095':'Médio',    'es_096':'Superior',
    'es_097':'Médio',    'es_098':'Médio',    'es_099':'Superior',
    'es_100':'Superior', 'es_101':'Superior', 'es_102':'Superior',
    'es_103':'Superior', 'es_104':'Superior', 'es_105':'Superior',
    'es_106':'Superior', 'es_107':'Superior', 'es_108':'Superior',
    'es_109':'Superior', 'es_110':'Superior',

    # ── linguagens.js ──────────────────────────────────────────────────────────
    'lang_001':'Médio',   'lang_002':'Médio',   'lang_003':'Médio',
    'lang_004':'Médio',   'lang_005':'Médio',   'lang_006':'Superior',
    'lang_007':'Médio',   'lang_008':'Médio',   'lang_009':'Médio',
    'lang_010':'Médio',   'lang_011':'Superior','lang_012':'Superior',
    'lang_013':'Superior','lang_014':'Médio',   'lang_015':'Superior',
    'lang_016':'Superior','lang_017':'Médio',   'lang_018':'Superior',
    'lang_019':'Médio',   'lang_020':'Médio',   'lang_021':'Superior',
    'lang_022':'Médio',   'lang_023':'Superior','lang_024':'Superior',
    'lang_025':'Superior','lang_026':'Superior','lang_027':'Superior',
    'lang_028':'Superior','lang_029':'Superior','lang_030':'Médio',
    'lang_031':'Superior','lang_032':'Superior','lang_033':'Superior',
    'lang_034':'Superior','lang_035':'Superior','lang_036':'Superior',
    'lang_037':'Superior','lang_038':'Superior','lang_039':'Médio',
    'lang_040':'Superior',

    # ── algoritmos.js ──────────────────────────────────────────────────────────
    'alg_001':'Médio',   'alg_002':'Médio',   'alg_003':'Médio',
    'alg_004':'Superior','alg_005':'Médio',   'alg_006':'Médio',
    'alg_007':'Médio',   'alg_008':'Médio',   'alg_009':'Superior',
    'alg_010':'Médio',   'alg_011':'Médio',   'alg_012':'Médio',
    'alg_013':'Médio',   'alg_014':'Superior','alg_015':'Superior',
    'alg_016':'Médio',   'alg_017':'Superior','alg_018':'Médio',
    'alg_019':'Superior','alg_020':'Superior','alg_021':'Superior',
    'alg_022':'Superior','alg_023':'Superior','alg_024':'Superior',
    'alg_025':'Superior','alg_026':'Superior','alg_027':'Médio',
    'alg_028':'Médio',   'alg_029':'Superior','alg_030':'Superior',
    'alg_031':'Superior','alg_032':'Médio',   'alg_033':'Superior',
    'alg_034':'Superior','alg_035':'Superior','alg_036':'Superior',
    'alg_037':'Superior','alg_038':'Superior','alg_039':'Superior',
    'alg_040':'Médio',   'alg_041':'Superior','alg_042':'Médio',
    'alg_043':'Médio',   'alg_044':'Superior','alg_045':'Superior',
    'alg_046':'Superior','alg_047':'Médio',   'alg_048':'Superior',
    'alg_049':'Superior','alg_050':'Médio',   'alg_051':'Médio',
    'alg_052':'Médio',   'alg_053':'Superior','alg_054':'Superior',
    'alg_055':'Superior','alg_056':'Médio',   'alg_057':'Superior',
    'alg_058':'Superior','alg_059':'Superior','alg_060':'Superior',
    'alg_061':'Superior','alg_062':'Médio',   'alg_063':'Superior',
    'alg_064':'Médio',   'alg_065':'Superior','alg_066':'Superior',
    'alg_067':'Superior','alg_068':'Superior','alg_069':'Superior',
    'alg_070':'Médio',   'alg_071':'Médio',   'alg_072':'Médio',
    'alg_073':'Superior','alg_074':'Superior','alg_075':'Superior',
    'alg_076':'Médio',   'alg_077':'Superior','alg_078':'Superior',
    'alg_079':'Superior','alg_080':'Médio',   'alg_081':'Superior',
    'alg_082':'Superior','alg_083':'Superior','alg_084':'Superior',
    'alg_085':'Superior','alg_086':'Superior','alg_087':'Superior',
    'alg_088':'Superior','alg_089':'Superior','alg_090':'Superior',
}


def add_nivel_to_content(content: str, card_id: str, nivel: str) -> str:
    """
    Insere `nivel: 'Xxx',` após o campo `dificuldade` do card identificado por card_id.
    Suporta os dois formatos dos arquivos:
      - compacto:   { id:'ID', ..., dificuldade:'X', ...
      - multi-linha:{ \n  id: 'ID',\n  ...\n  dificuldade: 'X',\n},
    """
    # Localiza o card pelo id
    id_pattern = re.compile(
        r"id\s*:\s*['\"]" + re.escape(card_id) + r"['\"]"
    )
    id_match = id_pattern.search(content)
    if not id_match:
        return content  # card não está neste arquivo

    search_start = id_match.start()
    # Janela de busca razoável para o card atual (até ~3000 chars)
    search_window = content[search_start: search_start + 3000]

    # Verifica se nivel já foi adicionado (busca na janela inteira)
    if re.search(r'\bnivel\b', search_window):
        return content  # já processado

    # Encontra dificuldade dentro da janela
    diff_match = re.search(
        r"dificuldade\s*:\s*'[^']+',",
        search_window
    )
    if not diff_match:
        print(f"  ATENÇÃO: dificuldade não encontrado para {card_id}")
        return content

    # Posição absoluta no conteúdo original após a vírgula de dificuldade
    abs_insert = search_start + diff_match.end()

    # Descobre indentação olhando a linha onde está dificuldade
    diff_abs_start = search_start + diff_match.start()
    line_start = content.rfind('\n', 0, diff_abs_start) + 1
    raw_indent = content[line_start: diff_abs_start]
    indent = ''
    for ch in raw_indent:
        if ch in (' ', '\t'):
            indent += ch
        else:
            break

    # Monta a inserção
    insertion = f"\n{indent}nivel: '{nivel}',"

    return content[:abs_insert] + insertion + content[abs_insert:]


def process_file(filepath: str) -> None:
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    original = content
    for card_id, nivel in CLASSIFICATIONS.items():
        content = add_nivel_to_content(content, card_id, nivel)

    if content != original:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"  Atualizado: {os.path.basename(filepath)}")
    else:
        print(f"  Sem alterações: {os.path.basename(filepath)}")


def main():
    files = [
        'redes.js',
        'seguranca.js',
        'bancoDados.js',
        'so.js',
        'engSoftware.js',
        'linguagens.js',
        'algoritmos.js',
    ]
    print("=== Adicionando campo nivel aos cards ===")
    for filename in files:
        filepath = os.path.join(BASE_DIR, filename)
        if os.path.exists(filepath):
            process_file(filepath)
        else:
            print(f"  ARQUIVO NÃO ENCONTRADO: {filepath}")

    # Verifica quantos cards foram processados
    total = len(CLASSIFICATIONS)
    medio = sum(1 for v in CLASSIFICATIONS.values() if v == 'Médio')
    superior = sum(1 for v in CLASSIFICATIONS.values() if v == 'Superior')
    print(f"\nTotal de cards: {total} | Médio: {medio} | Superior: {superior}")


if __name__ == '__main__':
    main()
