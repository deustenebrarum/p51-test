import time


# def my_map(transformer, sequence):
#     count = 0
#     for item in sequence:
#         print(count)
#         count += 1
#         yield transformer(item)


def my_map(transformer, sequence):
    return (transformer(item) for item in sequence)


def make_counter():
    count = 0
    while True:
        yield count
        count += 1


text = "Hello my Friend it's, me alesha - your best friend me it's"
words = my_map(lambda x: x.lower(), text.split(" "))
time.sleep(1)
print(next(words))
time.sleep(1)
print(next(words))

# for count in make_counter():
#     print(count)
#     time.sleep(0.5)
