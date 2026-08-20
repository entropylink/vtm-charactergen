import random

#VIRTUES

#Difinir Virtues
conscience = 1
self_control = 1
courage = 1

virtues = [conscience,self_control,courage,'Conscience/Conviction','Self_control/Instinct','Courage']

virtues_ranks = 7

#Repartir puntitos random-mente
while virtues_ranks!=0:
    randomize_virtues_ranks = random.randint(0,2)
    if virtues[randomize_virtues_ranks] <= 3: 
        virtues[randomize_virtues_ranks]+=1
        virtues_ranks-=1
    print(virtues)

print("---Virtues---")
print('Virtues---> ', virtues)