# process_document.py
import sys
import json
import re
from transformers import pipeline
from PyPDF2 import PdfReader

# Load summarization model
summarizer = pipeline("summarization", model="sshleifer/distilbart-cnn-12-6")

def clean_text(text):
    # Remove multiple newlines and excessive spaces
    text = re.sub(r'\n+', ' ', text)
    text = re.sub(r'\s+', ' ', text)
    return text

def chunk_text(text, max_tokens=500):
    words = text.split()
    chunks = []
    for i in range(0, len(words), max_tokens):
        chunks.append(' '.join(words[i:i+max_tokens]))
    return chunks

def summarize_text(text):
    chunks = chunk_text(text)
    summary = ""
    for chunk in chunks:
        try:
            chunk_summary = summarizer(chunk, max_length=150, min_length=50, do_sample=False)[0]['summary_text']
            summary += chunk_summary + " "
        except Exception as e:
            print("Error summarizing chunk:", e)
    return summary.strip()

def extract_text_from_pdf(pdf_path):
    reader = PdfReader(pdf_path)
    full_text = ""
    for page in reader.pages:
        full_text += page.extract_text() + " "
    return clean_text(full_text)

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python process_document.py <pdf_path>")
        sys.exit(1)
    
    pdf_path = sys.argv[1]
    text = extract_text_from_pdf(pdf_path)
    summary = summarize_text(text)
    
    # Output JSON
    output = {
        "pdf_file": pdf_path,
        "summary": summary
    }
    print(json.dumps(output, indent=2))
