import torch
from transformers import DistilBertTokenizerFast, DistilBertForSequenceClassification

MODEL_DIR = "./saved_models/emotion"

class EmotionClassifier:
    def __init__(self):
        self.device = torch.device("cpu")
        self.tokenizer = DistilBertTokenizerFast.from_pretrained(MODEL_DIR)
        self.model = DistilBertForSequenceClassification.from_pretrained(MODEL_DIR)
        self.model.to(self.device)
        self.model.eval()

    def predict(self, primaryMood, subMood, intensity, description):
        prompt = (f"Primary mood is {primaryMood}. "
                  f"Submood is {subMood}. "
                  f"Intensity is {intensity} out of 5. "
                  f"Journal says: {description}")
        inputs = self.tokenizer(prompt, return_tensors="pt", truncation=True, padding=True)
        inputs = {k: v.to(self.device) for k, v in inputs.items()}
        with torch.no_grad():
            outputs = self.model(**inputs)
            pred = torch.argmax(outputs.logits, dim=-1).item()
        return self.model.config.id2label[pred]
