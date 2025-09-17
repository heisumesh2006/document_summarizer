from transformers import AutoTokenizer, AutoModelForSeq2SeqLM

# Load PRIMERA model
tokenizer = AutoTokenizer.from_pretrained("allenai/primera")
model = AutoModelForSeq2SeqLM.from_pretrained("allenai/primera")

def summarize_texts(text_list):
    """
    text_list: list of strings from PDFs, Excel, OCR, image captions
    """
    combined_text = " ".join(text_list)
    inputs = tokenizer(combined_text, return_tensors="pt", truncation=True, max_length=4096)
    summary_ids = model.generate(inputs["input_ids"], max_length=512, min_length=100, length_penalty=2.0, num_beams=4)
    summary = tokenizer.decode(summary_ids[0], skip_special_tokens=True)
    return summary

if __name__ == "__main__":
    sample_texts = [
        "Text extracted from PDF page 1...",
        "Text extracted from Excel table...",
        "OCR text from scanned image...",
        "Image caption: A diagram showing the workflow..."
    ]
    summary = summarize_texts(sample_texts)
    print("Summary:\n", summary)
