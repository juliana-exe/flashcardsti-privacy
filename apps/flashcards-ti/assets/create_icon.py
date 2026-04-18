from PIL import Image
import os

# Abrir a imagem original
img = Image.open('icon.png')

# Converter para RGBA (se não for já)
if img.mode != 'RGBA':
    img = img.convert('RGBA')

# Redimensionar com boa qualidade
img_114 = img.resize((114, 114), Image.Resampling.LANCZOS)

# Salvar
img_114.save('icon-114.png', 'PNG', quality=95)

print(f'Sucesso! icon-114.png criado com sucesso')
print(f'Dimensões: {img_114.size}')
print(f'Tamanho do arquivo: {os.path.getsize("icon-114.png")} bytes')
