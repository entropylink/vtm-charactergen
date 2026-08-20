import random

#DISCIPLINES

#Talents
animalism = 0
auspex = 0
celerity = 0
chimerstry = 0
dementation = 0
dominate = 0
fortitude = 0
necromancy = 0
obfuscate = 0
obtenebration = 0
potence = 0
presence = 0
protean = 0
quietus = 0
serpentis = 0
thaumaturgy = 0
vicissitude = 0

assamite_disciplines = [celerity,obfuscate,quietus,'Celerity','Obfuscate','Quietus']
brujah_disciplines = [celerity,potence,presence,'Celerity','Potence','Presence']
followers_of_set_disciplines = [obfuscate,presence,serpentis,'Obfuscate','Presence','Serpentis']
gangrel_disciplines = [animalism,fortitude,protean,'Animalism','Fortitude','Protean']
giovanni_disciplines = [dominate,necromancy,potence,'Dominate','Necromancy','Potence']
lasombra_disciplines = [dominate,obtenebration,potence,'Dominate','Obtenebration','Potence']
malkavian_disciplines = [auspex,dementation,obfuscate,'Auspex','Dementation','Obfuscate']
nosferatu_disciplines =[animalism,obfuscate,potence,'Animalism','Obfuscate','Potence']
ravnos_disciplines = [animalism,chimerstry,fortitude,'Animalism','Chimerstry','Fortitude']
toreador_disciplines = [auspex,celerity,presence,'Auspex','Celerity','Presence']
tremere_disciplines = [auspex,dominate,thaumaturgy,'Auspex','Dominate','Thaumaturgy']
tzimisce_disciplines = [animalism,auspex,vicissitude,'Animalism','Auspex','Vicissitude']
ventrue_disciplines = [dominate,fortitude,presence,'Dominate','Fortitude','Presence']

disciplines = []

#clans = ['Brujah','Gangrel','Malkavian','Nosferatu','Toreador','Tremere','Ventrue','Lasombra','Tzimisce','Assamite','Followers of Set','Giovanni','Ravnos']

#Pide input para elegir la secta o que sea random
clan = input('input clan: ')

if clan == 'Assamite':
    disciplines = assamite_disciplines
elif clan == 'Brujah':
    disciplines = brujah_disciplines
elif clan == 'Followers':
    disciplines = followers_of_set_disciplines
elif clan == 'Gangrel':
    disciplines = gangrel_disciplines
elif clan == 'Giovanni':
    disciplines = giovanni_disciplines
elif clan == 'Lasombra':
    disciplines = lasombra_disciplines
elif clan == 'Malkavian':
    disciplines = malkavian_disciplines
elif clan == 'Nosferatu':
    disciplines = nosferatu_disciplines
elif clan == 'Ravnos':
    disciplines = ravnos_disciplines
elif clan == 'Toreador':
    disciplines = toreador_disciplines
elif clan == 'Tremere':
    disciplines = tremere_disciplines
elif clan == 'Tzimisce':
    disciplines = tzimisce_disciplines
elif clan == 'Ventrue':
    disciplines = ventrue_disciplines

discipline_ranks = 10

#Repartir puntitos random-mente
while discipline_ranks!=0:
    randomize_disc_ranks = random.randint(0,2)
    if disciplines[randomize_disc_ranks] <= 3: 
        disciplines[randomize_disc_ranks]+=1
        discipline_ranks-=1
    print(disciplines)

    
print("---Disciplines---")
print("Clan:", clan)

print('Disciplines---> ', disciplines)