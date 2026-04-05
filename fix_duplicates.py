import re

files = ['seguranca.js', 'bancoDados.js', 'linguagens.js']
for fname in files:
    path = f'c:/Users/Pichau/app_tech/data/{fname}'
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()
    before = content.count('nivel:')
    # Remove a segunda linha consecutiva de nivel: '...',
    fixed = re.sub(r"(    nivel: '[^']+',\n)(    nivel: '[^']+',\n)", r'\1', content)
    after = fixed.count('nivel:')
    with open(path, 'w', encoding='utf-8') as f:
        f.write(fixed)
    print(f"{fname}: {before} nivel -> {after} nivel | duplicatas removidas: {before - after}")
