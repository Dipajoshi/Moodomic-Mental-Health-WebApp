from fastapi import FastAPI
from pydantic import BaseModel
from typing import List

from classifiers.emotion import EmotionClassifier
from classifiers.energy import EnergyClassifier
from classifiers.thought import ThoughtClassifier
from classifiers.social import SocialClassifier
from classifiers.selftalk import SelfTalkClassifier

from fastapi import Body



import os
from dotenv import load_dotenv
import google.generativeai as genai

# Load .env variables
load_dotenv()

# Configure Gemini API using env variable
genai.configure(api_key=os.getenv("GOOGLE_API_KEY"))


from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Unified Mood Analyzer")

# Allow all origins, methods, and headers
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins
    allow_credentials=True,
    allow_methods=["*"],  # Allows all HTTP methods
    allow_headers=["*"],  # Allows all headers
)



# Load models
emotion_model = EmotionClassifier()
energy_model = EnergyClassifier()
thought_model = ThoughtClassifier()
social_model = SocialClassifier()
selftalk_model = SelfTalkClassifier()

# ----------- Schemas ------------

class Mood(BaseModel):
    primaryMood: str
    subMood: str
    intensity: int
    description: str

class MoodWithAllClasses(Mood):
    predictedEmotion: str
    energyClass: str
    thoughtClass: str
    socialClass: str
    selfTalkClass: str

class Journal(BaseModel):
    moods: List[str]
    text: str

class JournalWithClasses(Journal):
    predictedEmotion: str
    energyClass: str
    thoughtClass: str
    socialClass: str
    selfTalkClass: str

class Prompt(BaseModel):
    text: str

class PromptWithClasses(Prompt):
    predictedEmotion: str
    energyClass: str
    thoughtClass: str
    socialClass: str
    selfTalkClass: str

# ----------- Endpoints ------------

@app.post("/analyze_moods", response_model=List[MoodWithAllClasses])
def analyze_moods(moods: List[Mood]):
    results = []
    for mood in moods:
        prompt = (f"Primary mood is {mood.primaryMood}. "
                  f"Submood is {mood.subMood}. "
                  f"Intensity is {mood.intensity} out of 5. "
                  f"Journal says: {mood.description}")

        result = MoodWithAllClasses(
            **mood.dict(),
            predictedEmotion=emotion_model.predict(mood.primaryMood, mood.subMood, mood.intensity, mood.description),
            energyClass=energy_model.predict(mood.description),
            thoughtClass=thought_model.predict(mood.description),
            socialClass=social_model.predict(mood.description),
            selfTalkClass=selftalk_model.predict(prompt)
        )
        results.append(result)
    return results


@app.post("/analyze_journals", response_model=List[JournalWithClasses])
def analyze_journals(journals: List[Journal]):
    results = []
    for journal in journals:
        prompt = f"User is feeling {', '.join(journal.moods)}. Journal entry: {journal.text}"
        results.append(JournalWithClasses(
            **journal.dict(),
            predictedEmotion=emotion_model.predict("Mixed", "Mixed", 3, prompt),
            energyClass=energy_model.predict(prompt),
            thoughtClass=thought_model.predict(prompt),
            socialClass=social_model.predict(prompt),
            selfTalkClass=selftalk_model.predict(prompt)
        ))
    return results


@app.post("/analyze_prompts", response_model=List[PromptWithClasses])
def analyze_prompts(prompts: List[Prompt]):
    results = []
    for prompt in prompts:
        results.append(PromptWithClasses(
            **prompt.dict(),
            predictedEmotion=emotion_model.predict("Unknown", "Unknown", 3, prompt.text),
            energyClass=energy_model.predict(prompt.text),
            thoughtClass=thought_model.predict(prompt.text),
            socialClass=social_model.predict(prompt.text),
            selfTalkClass=selftalk_model.predict(prompt.text)
        ))
    return results






# Load Gemini model once
gemini_model = genai.GenerativeModel("gemini-1.5-flash")
@app.post("/advanced_mood_report")
def advanced_mood_report(moods: List[Mood]):
    enriched_moods = []

    # Step 1: Run all classifiers for each mood
    for mood in moods:
        predictedEmotion = emotion_model.predict(
            mood.primaryMood, mood.subMood, mood.intensity, mood.description
        )
        energyClass = energy_model.predict(mood.description)
        thoughtClass = thought_model.predict(mood.description)
        socialClass = social_model.predict(mood.description)
        selfTalkClass = selftalk_model.predict(mood.description)

        enriched_moods.append({
            "primaryMood": mood.primaryMood,
            "subMood": mood.subMood,
            "intensity": mood.intensity,
            "description": mood.description,
            "predictedEmotion": predictedEmotion,
            "energyClass": energyClass,
            "thoughtClass": thoughtClass,
            "socialClass": socialClass,
            "selfTalkClass": selfTalkClass
        })

    # Step 2: Build one unified Gemini prompt for all moods
    moods_text = ""
    for idx, m in enumerate(enriched_moods, start=1):
        moods_text += f"""
Mood {idx}:
Primary Mood: {m['primaryMood']}
Sub Mood: {m['subMood']}
Intensity: {m['intensity']}/5
Description: {m['description']}
Classifier Outputs:
- MoodClassifier: {m['predictedEmotion']}
- EnergyClassifier: {m['energyClass']}
- ThoughtClassifier: {m['thoughtClass']}
- SocialClassifier: {m['socialClass']}
- SelfTalkClassifier: {m['selfTalkClass']}
"""

    gemini_prompt = f"""
You are an advanced mental health analysis assistant integrated into the Moodomic platform.

You will receive multiple mood entries with classifier outputs.  
Your task is to:
1. Analyze all moods together to identify patterns, correlations, and contrasts.
2. Highlight recurring emotional themes, mood shifts, or notable anomalies.
3. Provide a compassionate, professional, and clear holistic report that reflects the overall emotional state across all entries.
4. Suggest tailored, actionable coping strategies and wellness improvements.

Mood Data:
{moods_text}

Report Format:
1. **Overall Emotional Summary**
2. **Patterns & Trends**
3. **Notable Contrasts or Anomalies**
4. **Possible Influencing Factors**
5. **Suggestions & Improvements**
6. **Personalized Wellness Action Plan**
"""

    # Step 3: One Gemini call for combined analysis
    combined_report_response = gemini_model.generate_content(gemini_prompt)

    # Step 4: Return classifier outputs + one combined report
    return {
        "moods": enriched_moods,
        "combinedReport": combined_report_response.text
    }

@app.post("/advanced_journal_report")
def advanced_journal_report(journals: List[Journal]):
    enriched_journals = []

    # Step 1: Classify each journal
    for journal in journals:
        prompt_text = f"User is feeling {', '.join(journal.moods)}. Journal entry: {journal.text}"
        enriched_journals.append({
            "moods": journal.moods,
            "text": journal.text,
            "predictedEmotion": emotion_model.predict("Mixed", "Mixed", 3, prompt_text),
            "energyClass": energy_model.predict(prompt_text),
            "thoughtClass": thought_model.predict(prompt_text),
            "socialClass": social_model.predict(prompt_text),
            "selfTalkClass": selftalk_model.predict(prompt_text)
        })

    # Step 2: Build combined journals text
    journals_text = ""
    for idx, j in enumerate(enriched_journals, start=1):
        journals_text += f"""
Journal {idx}:
Moods: {', '.join(j['moods'])}
Text: {j['text']}
Classifier Outputs:
- MoodClassifier: {j['predictedEmotion']}
- EnergyClassifier: {j['energyClass']}
- ThoughtClassifier: {j['thoughtClass']}
- SocialClassifier: {j['socialClass']}
- SelfTalkClassifier: {j['selfTalkClass']}   
"""

    # Step 3: Build Gemini prompt
    gemini_prompt = f"""
You are an advanced journaling insight generator for the Moodomic platform.

You will receive multiple journal entries with classifier outputs.  
Your task:
1. Analyze all journals together to identify recurring themes, emotional trends, and areas of growth.
2. Produce a reflective journal analysis report.

Report Format:
1. **Summary of Journal Entries**
2. **Emotional Landscape**
3. **Themes & Patterns**
4. **Tone & Social Context**
5. **Suggestions for Journaling**
6. **Personal Growth Opportunities**

Journal Data:
{journals_text}
"""

    # Step 4: Call Gemini once for all
    combined_report_response = gemini_model.generate_content(gemini_prompt)

    # Step 5: Return classifier outputs + holistic report
    return {
        "journals": enriched_journals,
        "combinedReport": combined_report_response.text
    }


@app.post("/advanced_prompt_report")
def advanced_prompt_report(prompts: List[Prompt]):
    enriched_prompts = []

    # Step 1: Classify each prompt
    for prompt in prompts:
        enriched_prompts.append({
            "text": prompt.text,
            "predictedEmotion": emotion_model.predict("Unknown", "Unknown", 3, prompt.text),
            "energyClass": energy_model.predict(prompt.text),
            "thoughtClass": thought_model.predict(prompt.text),
            "socialClass": social_model.predict(prompt.text),
            "selfTalkClass": selftalk_model.predict(prompt.text)
        })

    # Step 2: Build combined prompts text
    prompts_text = ""
    for idx, p in enumerate(enriched_prompts, start=1):
        prompts_text += f"""
Prompt {idx}:
Text: {p['text']}
Classifier Outputs:
- MoodClassifier: {p['predictedEmotion']}
- EnergyClassifier: {p['energyClass']}
- ThoughtClassifier: {p['thoughtClass']}
- SocialClassifier: {p['socialClass']}
- SelfTalkClassifier: {p['selfTalkClass']}
"""

    # Step 3: Build Gemini prompt
    gemini_prompt = f"""
You are an AI report generator for the Moodomic platform.

You will receive multiple user text entries with classifier outputs.  
Your task:
1. Analyze all prompts together.
2. Produce a well-structured general insight report.

Report Format:
1. **Summary**
2. **Emotional & Sentiment Analysis**
3. **Social & Contextual Observations**
4. **Key Topics**
5. **Suggestions & Next Steps**

Prompt Data:
{prompts_text}
"""

    # Step 4: Call Gemini once for all
    combined_report_response = gemini_model.generate_content(gemini_prompt)

    # Step 5: Return classifier outputs + holistic report
    return {
        "prompts": enriched_prompts,
        "combinedReport": combined_report_response.text
    }


# class MoodAndJournalRequest(BaseModel):
#     moods: List[Mood]
#     journals: List[Journal]

# @app.post("/generate_affirmation_cards")
# def generate_affirmation_cards(data: MoodAndJournalRequest):
#     enriched_moods = []
#     enriched_journals = []

#     # --- Step 1: Classify moods ---
#     for mood in data.moods:
#         enriched_moods.append({
#             "primaryMood": mood.primaryMood,
#             "subMood": mood.subMood,
#             "intensity": mood.intensity,
#             "description": mood.description,
#             "predictedEmotion": emotion_model.predict(mood.primaryMood, mood.subMood, mood.intensity, mood.description),
#             "energyClass": energy_model.predict(mood.description),
#             "thoughtClass": thought_model.predict(mood.description),
#             "socialClass": social_model.predict(mood.description),
#             "selfTalkClass": selftalk_model.predict(mood.description)
#         })

#     # --- Step 2: Classify journals ---
#     for journal in data.journals:
#         prompt_text = f"User is feeling {', '.join(journal.moods)}. Journal entry: {journal.text}"
#         enriched_journals.append({
#             "moods": journal.moods,
#             "text": journal.text,
#             "predictedEmotion": emotion_model.predict("Mixed", "Mixed", 3, prompt_text),
#             "energyClass": energy_model.predict(prompt_text),
#             "thoughtClass": thought_model.predict(prompt_text),
#             "socialClass": social_model.predict(prompt_text),
#             "selfTalkClass": selftalk_model.predict(prompt_text)
#         })

#     # --- Step 3: Build Gemini prompt ---
#     moods_text = "\n".join([
#         f"""
# Mood {i+1}:
# Primary Mood: {m['primaryMood']}
# Sub Mood: {m['subMood']}
# Intensity: {m['intensity']}/5
# Description: {m['description']}
# Classifier Outputs:
# - Emotion: {m['predictedEmotion']}
# - Energy: {m['energyClass']}
# - Thought: {m['thoughtClass']}
# - Social: {m['socialClass']}
# - SelfTalk: {m['selfTalkClass']}
# """
#         for i, m in enumerate(enriched_moods)
#     ])

#     journals_text = "\n".join([
#         f"""
# Journal {i+1}:
# Moods: {', '.join(j['moods'])}
# Text: {j['text']}
# Classifier Outputs:
# - Emotion: {j['predictedEmotion']}
# - Energy: {j['energyClass']}
# - Thought: {j['thoughtClass']}
# - Social: {j['socialClass']}
# - SelfTalk: {j['selfTalkClass']}
# """
#         for i, j in enumerate(enriched_journals)
#     ])

#     gemini_prompt = f"""
# You are a compassionate AI mental health support coach for the Moodomic platform.

# You are given:
# 1. Classified mood entries.
# 2. Classified journal entries.

# Your task is to create **exactly 5 unique affirmation cards** designed to uplift, motivate, and provide emotional support to the user.
# Each card should be short, positive, and relevant to the user's current emotional state based on the classifier outputs.

# **Tone:** Warm, encouraging, empathetic, and non-judgmental.
# **Style:** Direct and personal, as if speaking to the user.
# **Length per card:** 1-2 sentences max.

# Mood Data:
# {moods_text}

# Journal Data:
# {journals_text}

# Output Format (JSON):
# [
#   {{ "title": "Short encouraging title", "message": "Positive affirmation text" }},
#   ...
# ]
# """

#     # --- Step 4: Call Gemini ---
#     gemini_response = gemini_model.generate_content(gemini_prompt)

#     # --- Step 5: Return final cards ---
#     return {
#         "moods": enriched_moods,
#         "journals": enriched_journals,
#         "affirmationCards": gemini_response.text
#     }



import json
from pydantic import BaseModel
from typing import List

class MoodAndJournalRequest(BaseModel):
    moods: List[Mood]
    journals: List[Journal]

@app.post("/generate_affirmation_cards")
def generate_affirmation_cards(data: MoodAndJournalRequest):
    enriched_moods = []
    enriched_journals = []

    # --- Step 1: Classify moods ---
    for mood in data.moods:
        enriched_moods.append({
            "primaryMood": mood.primaryMood,
            "subMood": mood.subMood,
            "intensity": mood.intensity,
            "description": mood.description,
            "predictedEmotion": emotion_model.predict(mood.primaryMood, mood.subMood, mood.intensity, mood.description),
            "energyClass": energy_model.predict(mood.description),
            "thoughtClass": thought_model.predict(mood.description),
            "socialClass": social_model.predict(mood.description),
            "selfTalkClass": selftalk_model.predict(mood.description)
        })

    # --- Step 2: Classify journals ---
    for journal in data.journals:
        prompt_text = f"User is feeling {', '.join(journal.moods)}. Journal entry: {journal.text}"
        enriched_journals.append({
            "moods": journal.moods,
            "text": journal.text,
            "predictedEmotion": emotion_model.predict("Mixed", "Mixed", 3, prompt_text),
            "energyClass": energy_model.predict(prompt_text),
            "thoughtClass": thought_model.predict(prompt_text),
            "socialClass": social_model.predict(prompt_text),
            "selfTalkClass": selftalk_model.predict(prompt_text)
        })

    # --- Step 3: Gemini prompt for ONLY JSON output ---
    gemini_prompt = f"""
You are a compassionate AI mental health support coach for the Moodomic platform.

You are given:
1. Classified mood entries: {json.dumps(enriched_moods, ensure_ascii=False, indent=2)}
2. Classified journal entries: {json.dumps(enriched_journals, ensure_ascii=False, indent=2)}

Your task:
- Create exactly 5 unique affirmation cards for positivity, motivation, and emotional support.
- Each card must have a "title" and a "message".
- The "title" should be short and uplifting.
- The "message" should be 1–2 sentences of encouragement, directly addressing the user’s emotional state.

Rules:
- Respond ONLY with a JSON array.
- No extra text, explanations, markdown, or code fences — just pure JSON.
- Exactly 5 items in the array.

Example format:
[
  {{"title": "Stay Strong", "message": "You have overcome challenges before, and you can do it again."}},
  {{"title": "Gratitude Wins", "message": "Your appreciation for life will guide you to better days."}}
]
"""

    # --- Step 4: Call Gemini ---
    gemini_response = gemini_model.generate_content(gemini_prompt)
    raw_output = gemini_response.text.strip()

    # --- Step 5: Ensure valid JSON ---
    try:
        affirmation_cards = json.loads(raw_output)
    except json.JSONDecodeError:
        # If Gemini adds formatting, try to clean it
        cleaned_output = raw_output.strip("```json").strip("```").strip()
        affirmation_cards = json.loads(cleaned_output)

    return affirmation_cards
