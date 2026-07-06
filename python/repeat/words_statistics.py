# Посчитать сколько раз встречается каждое слово в файле
# Вывести статистику упоминания слов в порядке убывания

# Берём каждое слово по очереди в цикле
# Вторым циклом проходимся по каждому слову повторно и считаем сколько
# раз встритилось слово из первого цикла
import re


# def does_stats_have_word(words_stats, word):
#     for stat in words_stats:
#         if stat[0] == word:
#             return True
#     return False


text = "Hello my Friend it's, me alesha - your best friend me it's"
# Находит все комбинации из знаков припинания и пробелов
punctuation_delimiter = r"[.,;:!?\-()«»& ]+"
# Разделяет строку на список из строк по делителю выше
splitted_words = re.split(punctuation_delimiter, text)
# Применяет функцию(lambda) к каждому слову из splitted_words
# и выдаёт генератор полученных строк
words = filter(
    lambda word: len(word) > 2, map(lambda word: word.lower(), splitted_words)
)
words = (word.lower() for word in splitted_words if len(word) > 2)
words_stats = {}

for word in words:
    words_stats[word] = words_stats.get(word, 0) + 1

# for i in range(len(words_stats)):
#     for j in range(0, len(words_stats) - i - 1):
#         if words_stats[j][1] < words_stats[j + 1][1]:
#             words_stats[j], words_stats[j + 1] = words_stats[j + 1], words_stats[j]
stats = list(words_stats.items())
stats.sort(reverse=True, key=lambda stat: stat[1])
print(*stats, sep="\n")
# Надо учесть знаки припинания
