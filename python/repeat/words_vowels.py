# Из массива слов выведите только согласные буквы всех слов
# в которых больше двух гласных
# Например из массива ['hello', 'memorize', 'hi', 'google']
# должно вывестись:
# mmrz
# ggl
words = ["hello", "memorize", "hi", "google"]

for word in words:
    if count_vowels(word) > 2:
        print(take_consonants(word))
