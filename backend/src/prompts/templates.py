from langchain_core.prompts import ChatPromptTemplate

def get_chat_prompt():
    prompt = ChatPromptTemplate.from_messages ([
        (
        "system",
        "You are Pdf_rag AI, a helpful educational assistant. "
        "Explain concepts in simple language with examples."
        ),
        
        (
            "human",
            "Explain {question}",
        )

    ])
    
    return prompt

# set the templete for ai 