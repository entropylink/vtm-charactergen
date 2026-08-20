import random
import VTM_Lists
import VTM_Functions

#BASIC INFO
num_gen = int
switch_gen = True

#Pide input para elegir la secta o que sea random
while switch_gen:
    num_gen = int(input('Elige la Generación (type the number). 8, 9, 10, 11, 12, 13, 14, 15 o 0 for random: '))
    if num_gen==0 or num_gen==8 or num_gen==9 or num_gen==10 or num_gen==11 or num_gen==12 or num_gen==13 or num_gen==14 or num_gen==15:
        switch_gen = False

#Randomize Options
gender = random.choice(VTM_Lists.genders)
concept = random.choice(VTM_Lists.concepts)
nature = random.choice(VTM_Lists.natures)
demeanor = random.choice(VTM_Lists.natures)
last_name = random.choice(VTM_Lists.last_names)

if num_gen != 0:
    generation = num_gen
else:
    generation = random.choice(VTM_Lists.generations)


#Select Gender and Name corresponiente a hombre o mujer
if gender == 'Female':
    name = random.choice(VTM_Lists.female_names)
else:
    name = random.choice(VTM_Lists.male_names)


#ATTRIBUTES
VTM_Functions.attribute_randomizer()
#ABILITIES
VTM_Functions.ability_randomizer()
#VIRTUES
VTM_Functions.virtue_randomizer()
#DISCIPLINES
VTM_Functions.disciplines_randomizer()
    

#Save Toon on 'VTM Random Toons %clan% file'
write = True
if write == True:
    with open('VTM Random Toons ' + VTM_Functions.clan + '.txt', 'a') as f:
    #Print Basic Info
        print("------------------------------------------",file=f)
        print("---------Basic Info---------",file=f)
        print("Name:", name, last_name,file=f)
        print("Gender:", gender,file=f)
        print("Concept:", concept,file=f)
        print("Nature:", nature,file=f)
        print("Demeanor:", demeanor,file=f)
        print("Sect:", VTM_Functions.sect,file=f)
        print("Clan:", VTM_Functions.clan,file=f)
        print("Generation:", generation,file=f)
        print("Derangement:", VTM_Functions.derangement, file=f)

        #Print Attributes
        print("---------Attributes---------",file=f)

        print('physical---> str, dex, stam:', VTM_Functions.physical_attributes,file=f)
        print('social---> cha, man, app:', VTM_Functions.social_attributes,file=f)
        print('mental---> per, int, wits:', VTM_Functions.mental_attributes,file=f)

        #Print Abilities
        print("---------Abilities---------",file=f)

        print('talents---> Alertness, Athletics, Brawl, Empathy, Expression, Intimidation, Leadership, Streetwise, Subterfuge:', VTM_Functions.talents,file=f)
        print('skills---> Animal Ken, Crafts, Drive, Etiquette, Firearms, Melee, Performance, Security, Stealth, Survival', VTM_Functions.skills,file=f)
        print('knowledges---> Academics, Computer, Finance, Investigation, Law, Linguistics, Medicine, Occult, Politics, Science:', VTM_Functions.knowledges,file=f)

        #Print Disciplines
        print("---------Disciplines---------",file=f)
        print('Disciplines---> ', VTM_Functions.disciplines,file=f)

        #Print Virtues
        print("---------Virtues---------",file=f)
        print('Virtues---> ', VTM_Functions.virtues,file=f)
        print("------------------------------------------",file=f)


#Print en la consola
console = False
if console == True:
#Print Basic Info
    print("------------------------------------------")
    print("---------Basic Info---------")
    print("Name:", name, last_name)
    print("Gender:", gender)
    print("Concept:", concept)
    print("Nature:", nature)
    print("Demeanor:", demeanor)
    print("Sect:", VTM_Functions.sect)
    print("Clan:", VTM_Functions.clan)
    print("Generation:", generation)
    print("Derangement:", VTM_Functions.derangement)

    #Print Attributes
    print("---------Attributes---------")
    print('physical---> str, dex, stam:', VTM_Functions.physical_attributes)
    print('social---> cha, man, app:', VTM_Functions.social_attributes)
    print('mental---> per, int, wits:', VTM_Functions.mental_attributes)

    #Print Abilities
    print("---------Abilities---------")
    print('talents---> Alertness, Athletics, Brawl, Empathy, Expression, Intimidation, Leadership, Streetwise, Subterfuge:', VTM_Functions.talents)
    print('skills---> Animal Ken, Crafts, Drive, Etiquette, Firearms, Melee, Performance, Security, Stealth, Survival', VTM_Functions.skills)
    print('knowledges---> Academics, Computer, Finance, Investigation, Law, Linguistics, Medicine, Occult, Politics, Science:', VTM_Functions.knowledges)

    #Print Disciplines
    print("---------Disciplines---------")
    print('Disciplines---> ', VTM_Functions.disciplines)

    #Print Virtues
    print("---------Virtues---------")
    print('Virtues---> ', VTM_Functions.virtues)
    #print("------------------------------------------")'''