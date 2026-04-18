from PIL import Image
import os

output_dir = r"c:\Users\Pichau\app_tech\assets\store\amazon"
os.makedirs(output_dir, exist_ok=True)

phone_sources = [
    r"c:\Users\Pichau\app_tech\assets\store\screenshot-1.png",
    r"c:\Users\Pichau\app_tech\assets\store\screenshot-2.png",
    r"c:\Users\Pichau\app_tech\assets\store\screenshot-3.png",
]

tablet_sources = [
    r"c:\Users\Pichau\app_tech\assets\store\tablet-10in-1.png",
    r"c:\Users\Pichau\app_tech\assets\store\tablet-10in-2.png",
    r"c:\Users\Pichau\app_tech\assets\store\tablet-10in-3.png",
]

def resize_cover(img, target_w, target_h):
    img_ratio = img.width / img.height
    target_ratio = target_w / target_h
    if img_ratio > target_ratio:
        new_h = target_h
        new_w = int(img.width * target_h / img.height)
    else:
        new_w = target_w
        new_h = int(img.height * target_w / img.width)
    img = img.resize((new_w, new_h), Image.LANCZOS)
    left = (new_w - target_w) // 2
    top = (new_h - target_h) // 2
    return img.crop((left, top, left + target_w, top + target_h))

for i, src in enumerate(phone_sources, 1):
    img = Image.open(src).convert("RGB")
    if img.height > img.width:
        resized = resize_cover(img, 720, 1280)
        out = os.path.join(output_dir, f"phone-portrait-{i}.png")
        resized.save(out, "PNG")
        print(f"OK {out} {resized.size}")
        resized2 = resize_cover(img, 1080, 1920)
        out2 = os.path.join(output_dir, f"phone-portrait-hd-{i}.png")
        resized2.save(out2, "PNG")
        print(f"OK {out2} {resized2.size}")
    else:
        resized = resize_cover(img, 1280, 720)
        out = os.path.join(output_dir, f"phone-landscape-{i}.png")
        resized.save(out, "PNG")
        print(f"OK {out} {resized.size}")

for i, src in enumerate(tablet_sources, 1):
    img = Image.open(src).convert("RGB")
    if img.height > img.width:
        resized = resize_cover(img, 1200, 1920)
        out = os.path.join(output_dir, f"tablet-portrait-{i}.png")
    else:
        resized = resize_cover(img, 1920, 1200)
        out = os.path.join(output_dir, f"tablet-landscape-{i}.png")
    resized.save(out, "PNG")
    print(f"OK {out} {resized.size}")

print("Todos os screenshots gerados!")
