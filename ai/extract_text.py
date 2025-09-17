import pdfplumber
import pandas as pd
import pytesseract
from PIL import Image
import os

# -------- PDF Extraction --------
def extract_text_from_pdf(pdf_path):
    text = ""
    with pdfplumber.open(pdf_path) as pdf:
        for page in pdf.pages:
            text += page.extract_text() + "\n"
    return text

# -------- Excel Extraction --------
def extract_text_from_excel(excel_path):
    text = ""
    df = pd.read_excel(excel_path)
    for col in df.columns:
        for val in df[col].astype(str):
            text += f"{col}: {val}\n"
    return text

# -------- Image OCR Extraction --------
def extract_text_from_image(image_path):
    image = Image.open(image_path)
    text = pytesseract.image_to_string(image)
    return text

# -------- Main Function --------
if __name__ == "__main__":
    pdf_text = extract_text_from_pdf("sample.pdf")
    excel_text = extract_text_from_excel("sample.xlsx")
    image_text = extract_text_from_image("sample.png")

    combined_text = pdf_text + "\n" + excel_text + "\n" + image_text
    print(combined_text[:1000])  # print first 1000 chars
