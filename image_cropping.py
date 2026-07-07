import os
from PIL import Image

folder_path = "assets/walkup_frames"

x1, y1 = 229, 218
x2, y2 = 1196, 218 + 730

def crop_image(directory, x1, y1, x2, y2):
    # Takes all images from directory and crops them from (x1,y1) upper left to (x2, y2) lower right
    for filename in os.listdir(directory):
        path = os.path.join(directory, filename)
        with Image.open(path) as img:
            cropped_img = img.crop((x1,y1,x2,y2))
            cropped_img.save(path)
    print("cropping done")

crop_image(folder_path,x1,y1,x2,y2)