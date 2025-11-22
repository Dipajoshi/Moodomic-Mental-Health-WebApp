import torch
from transformers import AutoTokenizer, AutoModelForSequenceClassification

MODEL_DIR = "./saved_models/social"
LABELS = {0: "Lonely", 1: "Social", 2: "Ignored", 3: "Supported"}

class SocialClassifier:
    def __init__(self):
        self.tokenizer = AutoTokenizer.from_pretrained(MODEL_DIR)
        self.model = AutoModelForSequenceClassification.from_pretrained(MODEL_DIR)
        self.model.eval()

    def predict(self, text: str):
        inputs = self.tokenizer(text, return_tensors="pt", truncation=True, padding=True)
        with torch.no_grad():
            outputs = self.model(**inputs)
            pred = torch.argmax(outputs.logits, dim=-1).item()
        return LABELS[pred]
