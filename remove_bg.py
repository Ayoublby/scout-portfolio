from PIL import Image
import os

def remove_white_background(image_path):
    try:
        img = Image.open(image_path).convert("RGBA")
        datas = img.getdata()

        newData = []
        for item in datas:
            # Change all white (also shades of whites)
            # to transparent
            if item[0] > 200 and item[1] > 200 and item[2] > 200:
                newData.append((255, 255, 255, 0))
            else:
                newData.append(item)

        img.putdata(newData)
        img.save(image_path, "PNG")
        print(f"Processed {image_path}")
    except Exception as e:
        print(f"Error processing {image_path}: {e}")

images = [
    "/home/ubuntu/scout_portfolio/client/public/images/badge_about.png",
    "/home/ubuntu/scout_portfolio/client/public/images/badge_projects.png",
    "/home/ubuntu/scout_portfolio/client/public/images/badge_skills.png",
    "/home/ubuntu/scout_portfolio/client/public/images/badge_contact.png"
]

for img_path in images:
    if os.path.exists(img_path):
        remove_white_background(img_path)
    else:
        print(f"File not found: {img_path}")
