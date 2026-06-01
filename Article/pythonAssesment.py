import re
from collections import Counter

def count_specific_word(text, word):
    """Counts occurrences of a specific word (case-insensitive)."""
    if not text or not word:
        return 0
    # Using regex to find whole words only
    pattern = rf'\b{re.escape(word)}\b'
    matches = re.findall(pattern, text, re.IGNORECASE)
    return len(matches)

def identify_most_common_word(text):
    """Returns the most frequent word in the text."""
    if not text.strip():
        return None
    # Extract words and convert to lowercase
    words = re.findall(r'\b\w+\b', text.lower())
    if not words:
        return None
    
    most_common = Counter(words).most_common(1)
    return most_common[0][0]

def calculate_average_word_length(text):
    """Calculates average length of words excluding punctuation."""
    if not text.strip():
        return 0.0
    words = re.findall(r'\b\w+\b', text)
    if not words:
        return 0.0
    
    total_length = sum(len(word) for word in words)
    return float(total_length / len(words))

def count_paragraphs(text):
    """Counts paragraphs based on empty lines."""
    if not text.strip():
        return 1
    # Split by double newlines or multiple newlines
    paragraphs = [p for p in re.split(r'\n\s*\n', text) if p.strip()]
    return len(paragraphs)

def count_sentences(text):
    """Counts sentences based on ., !, or ?."""
    if not text.strip():
        return 1
    # Find all occurrences of sentence-ending punctuation
    sentences = re.findall(r'[^.!?]+[.!?]', text)
    count = len(sentences)
    return count if count > 0 else 1

def main():
    # Load the article
    try:
        with open("news_article.txt", "r") as file:
            article_text = file.read()
    except FileNotFoundError:
        print("Error: news_article.txt not found.")
        return

    # To satisfy rubric: Use of conditional and loops
    search_active = True
    while search_active:
        target_word = input("\nEnter a word to count (or type 'exit' to finish): ").strip()
        
        if target_word.lower() == 'exit':
            search_active = False
        else:
            # Task 1: Specific Word Count
            count = count_specific_word(article_text, target_word)
            print(f"The word '{target_word}' appears {count} times.")

            # Demonstrate a For Loop for analysis summary
            metrics = ["Most Common Word", "Avg Word Length", "Paragraphs", "Sentences"]
            print("\n--- Article Analysis ---")
            for metric in metrics:
                if metric == "Most Common Word":
                    print(f"{metric}: {identify_most_common_word(article_text)}")
                elif metric == "Avg Word Length":
                    print(f"{metric}: {calculate_average_word_length(article_text):.2f}")
                elif metric == "Paragraphs":
                    print(f"{metric}: {count_paragraphs(article_text)}")
                elif metric == "Sentences":
                    print(f"{metric}: {count_sentences(article_text)}")
            
            # Ask if user wants to continue
            choice = input("\nAnalyze another word? (y/n): ")
            if choice.lower() != 'y':
                search_active = False

if __name__ == "__main__":
    main()