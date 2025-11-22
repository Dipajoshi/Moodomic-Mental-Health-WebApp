import torch
from transformers import DistilBertTokenizerFast, DistilBertForSequenceClassification

MODEL_DIR = "./saved_models/thought"
LABELS = {0: "Negative", 1: "Neutral", 2: "Positive"}

class ThoughtClassifier:
    def __init__(self):
        self.device = torch.device("cpu")
        self.tokenizer = DistilBertTokenizerFast.from_pretrained(MODEL_DIR)
        self.model = DistilBertForSequenceClassification.from_pretrained(MODEL_DIR)
        self.model.to(self.device)
        self.model.eval()

    def predict(self, description: str):
        inputs = self.tokenizer(description, return_tensors="pt", truncation=True, padding=True)
        inputs = {k: v.to(self.device) for k, v in inputs.items()}
        with torch.no_grad():
            outputs = self.model(**inputs)
            pred = torch.argmax(outputs.logits, dim=-1).item()
        return LABELS[pred]
