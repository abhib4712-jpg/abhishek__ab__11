def fact(n):
    factorial = 1
    for i in range(1, n):
        if i == 1:
            print(i, "", "\n")
        else:
            print(i, "*", "\n")
            factorial = factorial * i
        n = int(input("enter a number :"))
        ans = fact(n)
        print("=", ans)
