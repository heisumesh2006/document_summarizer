import pdfplumber
import pandas as pd
from PIL import Image
import pytesseract
from transformers import AutoTokenizer, AutoModelForSeq2SeqLM
from transformers import Blip2Processor, Blip2ForConditionalGeneration

# ---------------------------
# Load PRIMERA
tokenizer_sum = AutoTokenizer.from_pretrained("allenai/primera")
model_sum = AutoModelForSeq2SeqLM.from_pretrained("allenai/primera")

# Load BLIP-2 for image captioning
processor_blip = Blip2Processor.from_pretrained("Salesforce/blip2-flan-t5-xl")
model_blip = Blip2ForConditionalGeneration.from_pretrained("Salesforce/blip2-flan-t5-xl")

# ---------------------------
# PDF extraction
def extract_text_from_pdf(pdf_path):
    texts = []
    with pdfplumber.open(pdf_path) as pdf:
        for page in pdf.pages:
            texts.append(page.extract_text())
    return texts

# Excel extraction
def extract_text_from_excel(excel_path):
    df = pd.read_excel(excel_path)
    return [f"{col}: {val}" for _, row in df.iterrows() for col, val in row.items()]

# OCR from images
def extract_text_from_image(image_path):
    image = Image.open(image_path)
    return pytesseract.image_to_string(image)

# Image captioning using BLIP-2
def caption_image(image_path):
    image = Image.open(image_path)
    inputs = processor_blip(images=image, return_tensors="pt")
    out = model_blip.generate(**inputs)
    caption = processor_blip.decode(out[0], skip_special_tokens=True)
    return caption

# Multi-document summarization
def summarize_texts(text_list):
    combined_text = " ".join(text_list)
    inputs = tokenizer_sum(combined_text, return_tensors="pt", truncation=True, max_length=4096)
    summary_ids = model_sum.generate(inputs["input_ids"], max_length=512, min_length=100, length_penalty=2.0, num_beams=4)
    return tokenizer_sum.decode(summary_ids[0], skip_special_tokens=True)

# ---------------------------
# Example usage
pdf_texts = extract_text_from_pdf("example.pdf")
excel_texts = extract_text_from_excel("example.xlsx")
ocr_texts = extract_text_from_image("diagram.png")
caption_text = caption_image("diagram.png")

all_texts = pdf_texts + excel_texts + [ocr_texts, caption_text]
summary = summarize_texts(all_texts)
print("Final Summary:\n", summary)
