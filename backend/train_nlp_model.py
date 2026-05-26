import pandas as pd
from transformers import AutoTokenizer, AutoModelForSequenceClassification, Trainer, TrainingArguments
from datasets import Dataset

# 1. Create a dummy dataset (Resume Text -> Job Role)
data = {
    'text': [
        "Experienced with React, Node.js, HTML, CSS, JavaScript. Built multiple web apps.",
        "Deep knowledge of Python, Django, SQL, REST APIs.",
        "MERN stack developer, proficient in MongoDB, Express, React, Node.js.",
        "AI enthusiast, machine learning, TensorFlow, PyTorch, natural language processing.",
        "Frontend focus with React, Redux, Tailwind CSS, Next.js.",
        "Backend systems engineer using Java, Spring Boot, microservices architecture."
    ],
    'label': [
        2, # Full Stack Developer
        1, # Backend Developer
        2, # Full Stack Developer
        3, # AI Engineer
        0, # Frontend Developer
        1  # Backend Developer
    ]
}

# Labels map: 0: Frontend, 1: Backend, 2: Full Stack, 3: AI Engineer

df = pd.DataFrame(data)
dataset = Dataset.from_pandas(df)

# 2. Load tokenizer and model
model_name = "distilbert-base-uncased"
tokenizer = AutoTokenizer.from_pretrained(model_name)
model = AutoModelForSequenceClassification.from_pretrained(model_name, num_labels=4)

# 3. Tokenize data
def tokenize_function(examples):
    return tokenizer(examples["text"], padding="max_length", truncation=True)

tokenized_datasets = dataset.map(tokenize_function, batched=True)

# 4. Training Arguments
training_args = TrainingArguments(
    output_dir="./results",
    evaluation_strategy="epoch",
    learning_rate=2e-5,
    per_device_train_batch_size=2,
    num_train_epochs=3,
    weight_decay=0.01,
)

# 5. Trainer
trainer = Trainer(
    model=model,
    args=training_args,
    train_dataset=tokenized_datasets,
    eval_dataset=tokenized_datasets,
)

# 6. Train and Save
print("Starting training...")
trainer.train()

print("Saving model to ./nlp_model ...")
model.save_pretrained("./nlp_model")
tokenizer.save_pretrained("./nlp_model")
print("Training complete and model saved.")
