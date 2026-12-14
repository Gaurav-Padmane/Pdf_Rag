
from src.llms.nvidia import llm
from src.prompts.templates import get_chat_prompt
from langchain_core.output_parsers import StrOutputParser,JsonOutputParser
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.runnables import RunnableParallel # added the runable interface

def get_study_chain():

    parser = StrOutputParser()

    # Notes prompt
    notes_prompt = ChatPromptTemplate.from_template(
        """
        Generate detailed study notes about {topic}.
        Use simple language and examples.
        """
    )

    # Key points prompt
    points_prompt = ChatPromptTemplate.from_template(
        """
        Generate five important key points about {topic}.
        """
    )

    # Individual chains
    notes_chain = notes_prompt | llm | parser

    points_chain = points_prompt | llm | parser

    # Execute both chains in parallel
    study_chain = RunnableParallel(
        notes=notes_chain,
        key_points=points_chain
    )

    return study_chain

# connect to the output parser and made a chain
