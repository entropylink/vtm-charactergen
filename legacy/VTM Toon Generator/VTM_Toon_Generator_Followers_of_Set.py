import random
import VTM_Lists

#BASIC INFO
sect = 'Independent'
clan = 'Followers of Set'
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
#Physical
attrib_strength = 1
attrib_dexterity = 1
attrib_stamina = 1

physical_attributes = [attrib_strength,attrib_dexterity,attrib_stamina]
#print('str, dex, stam:', physical_attributes)


#Social
attrib_charisma = 1
attrib_manipulation = 1
attrib_appearance = 1

social_attributes = [attrib_charisma,attrib_manipulation,attrib_appearance]
#print('cha, man, app:', social_attributes)


#Mental
attrib_perception = 1
attrib_intelligence = 1
attrib_wits = 1

mental_attributes = [attrib_perception,attrib_intelligence,attrib_wits]
#print('cha, man, app:', mental_attributes)


#Randomize good, mid and bad Attributes
attributes = ['physical', 'social', 'mental']

good_attrib = random.choice(attributes)
attributes.remove(good_attrib)

mid_attrib = random.choice(attributes)
attributes.remove(mid_attrib)

bad_attrib = random.choice(attributes)

if good_attrib == 'physical':
    physical_ranks = 7
elif good_attrib == 'social':
    social_ranks = 7
elif good_attrib == 'mental':
    mental_ranks = 7

if mid_attrib == 'physical':
    physical_ranks = 5
elif mid_attrib == 'social':
    social_ranks = 5
elif mid_attrib == 'mental':
    mental_ranks = 5

if bad_attrib == 'physical':
    physical_ranks = 3
elif bad_attrib == 'social':
    social_ranks = 3
elif bad_attrib == 'mental':
    mental_ranks = 3


#Repartir puntitos random-mente
while physical_ranks!=0:
    randomize_phy_ranks = random.randint(0,2)
    if physical_attributes[randomize_phy_ranks] <= 4: 
        physical_attributes[randomize_phy_ranks]+=1
        physical_ranks-=1
    #print(physical_attributes)
    

while social_ranks!=0:
    randomize_social_ranks = random.randint(0,2)
    if social_attributes[randomize_social_ranks] <= 4: 
        social_attributes[randomize_social_ranks]+=1
        social_ranks-=1
    #print(social_attributes)


while mental_ranks!=0:
    randomize_mental_ranks = random.randint(0,2)
    if mental_attributes[randomize_mental_ranks] <= 4:
        mental_attributes[randomize_mental_ranks]+=1
        mental_ranks-=1
    #print(mental_attributes)





#ABILITIES

#Talents
talent_alertness = 0
talent_athletics = 0
talent_brawl = 0
talent_empathy = 0
talent_expression = 0
talent_intimidation = 0
talent_leadership = 0
talent_streetwise = 0
talent_subterfuge = 0

talents = [talent_alertness,talent_athletics,talent_brawl,talent_empathy,talent_expression,talent_intimidation,talent_leadership,talent_streetwise,talent_subterfuge]
#print('Alertness, Athletics, Brawl, Empathy, Expression, Intimidation, Leadership, Streetwise, Subterfuge:', talents)


#Skills
skill_animalken = 0
skill_crafts = 0
skill_drive = 0
skill_etiquette = 0
skill_firearms = 0
skill_melee = 0
skill_performance = 0
skill_security = 0
skill_stealth = 0
skill_survival = 0

skills = [skill_animalken,skill_crafts,skill_drive,skill_etiquette,skill_firearms,skill_melee,skill_performance,skill_security,skill_stealth,skill_survival]
#print('Animal Ken, Crafts, Drive, Etiquette, Firearms, Melee, Performance, Security, Stealth, Survival', skills)


#Knowledges
knowledges_academics = 0
knowledges_computer = 0
knowledges_finance = 0
knowledges_investigation = 0
knowledges_law = 0
knowledges_linguistics = 0
knowledges_medicine = 0
knowledges_occult = 0
knowledges_politics = 0
knowledges_science = 0

knowledges = [knowledges_academics,knowledges_computer,knowledges_finance,knowledges_investigation,knowledges_law,knowledges_linguistics,knowledges_medicine,knowledges_occult,
knowledges_politics,knowledges_science]
#print('Academics, Computer, Finance, Investigation, Law, Linguistics, Medicine, Occult, Politics, Science:', knowledges)


#Randomize good, mid and bad Abilities
abilities = ['talents', 'skills', 'knowledges']

good_ability = random.choice(abilities)
abilities.remove(good_ability)

mid_ability = random.choice(abilities)
abilities.remove(mid_ability)

bad_ability = random.choice(abilities)

if good_ability == 'talents':
    talent_ranks = 13
elif good_ability == 'skills':
    skill_ranks = 13
elif good_ability == 'knowledges':
    knowledges_ranks = 13

if mid_ability == 'talents':
    talent_ranks = 9
elif mid_ability == 'skills':
    skill_ranks = 9
elif mid_ability == 'knowledges':
    knowledges_ranks = 9

if bad_ability == 'talents':
    talent_ranks = 5
elif bad_ability == 'skills':
    skill_ranks = 5
elif bad_ability == 'knowledges':
    knowledges_ranks = 5


#Repartir puntitos random-mente
while talent_ranks!=0:
    randomize_phy_ranks = random.randint(0,8)
    if talents[randomize_phy_ranks] <= 3: 
        talents[randomize_phy_ranks]+=1
        talent_ranks-=1
    #print(talents)
    

while skill_ranks!=0:
    randomize_social_ranks = random.randint(0,9)
    if skills[randomize_social_ranks] <= 3: 
        skills[randomize_social_ranks]+=1
        skill_ranks-=1
    #print(skills)


while knowledges_ranks!=0:
    randomize_mental_ranks = random.randint(0,9)
    if knowledges[randomize_mental_ranks] <= 3:
        knowledges[randomize_mental_ranks]+=1
        knowledges_ranks-=1
    #print(knowledges)





#DISCIPLINES

#Definir Disciplinas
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


#Lista de Disciplinas específicas de cada clan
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

disciplines = [obfuscate,presence,serpentis,'Obfuscate','Presence','Serpentis']
discipline_ranks = 9 #Change the number of total ranks for Disciplines

#Repartir puntitos random-mente
while discipline_ranks!=0:
    randomize_disc_ranks = random.randint(0,2)
    if disciplines[randomize_disc_ranks] <= 3: #Change the max rank limit for Disciplines
        disciplines[randomize_disc_ranks]+=1
        discipline_ranks-=1
    #print(disciplines)

    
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
    #print(virtues)



#Save Toon on 'VTM Random Toons file'
with open('VTM Random Toons Followers of Set.txt', 'a') as f:
#Print Basic Info
    print("------------------------------------------",file=f)
    print("---------Basic Info---------",file=f)
    print("Name:", name, last_name,file=f)
    print("Gender:", gender,file=f)
    print("Concept:", concept,file=f)
    print("Nature:", nature,file=f)
    print("Demeanor:", demeanor,file=f)
    print("Sect:", sect,file=f)
    print("Clan:", clan,file=f)
    print("Generation:", generation,file=f)

    #Print Attributes
    print("---------Attributes---------",file=f)
    print("Good Attrib:", good_attrib,file=f)
    print("Mid Attrib:", mid_attrib,file=f)
    print("Bad Attrib:", bad_attrib,file=f)

    print('physical---> str, dex, stam:', physical_attributes,file=f)
    print('social---> cha, man, app:', social_attributes,file=f)
    print('mental---> per, int, wits:', mental_attributes,file=f)

    #Print Abilities
    print("---------Abilities---------",file=f)
    print("Good ability:", good_ability,file=f)
    print("Mid ability:", mid_ability,file=f)
    print("Bad ability:", bad_ability,file=f)

    print('talents---> Alertness, Athletics, Brawl, Empathy, Expression, Intimidation, Leadership, Streetwise, Subterfuge:', talents,file=f)
    print('skills---> Animal Ken, Crafts, Drive, Etiquette, Firearms, Melee, Performance, Security, Stealth, Survival', skills,file=f)
    print('knowledges---> Academics, Computer, Finance, Investigation, Law, Linguistics, Medicine, Occult, Politics, Science:', knowledges,file=f)

    #Print Disciplines
    print("---------Disciplines---------",file=f)
    print('Disciplines---> ', disciplines,file=f)

    #Print Virtues
    print("---------Virtues---------",file=f)
    print('Virtues---> ', virtues,file=f)
    print("------------------------------------------",file=f)


#Print en la consola
'''if True:
#Print Basic Info
    print("------------------------------------------")
    print("---------Basic Info---------")
    print("Name:", name, last_name)
    print("Gender:", gender)
    print("Concept:", concept)
    print("Nature:", nature)
    print("Demeanor:", demeanor)
    print("Sect:", sect)
    print("Clan:", clan)
    print("Generation:", generation)

    #Print Attributes
    print("---------Attributes---------")
    print("Good Attrib:", good_attrib)
    print("Mid Attrib:", mid_attrib)
    print("Bad Attrib:", bad_attrib)

    print('physical---> str, dex, stam:', physical_attributes)
    print('social---> cha, man, app:', social_attributes)
    print('mental---> per, int, wits:', mental_attributes)

    #Print Abilities
    print("---------Abilities---------")
    print("Good ability:", good_ability)
    print("Mid ability:", mid_ability)
    print("Bad ability:", bad_ability)

    print('talents---> Alertness, Athletics, Brawl, Empathy, Expression, Intimidation, Leadership, Streetwise, Subterfuge:', talents)
    print('skills---> Animal Ken, Crafts, Drive, Etiquette, Firearms, Melee, Performance, Security, Stealth, Survival', skills)
    print('knowledges---> Academics, Computer, Finance, Investigation, Law, Linguistics, Medicine, Occult, Politics, Science:', knowledges)

    #Print Disciplines
    print("---------Disciplines---------")
    print('Disciplines---> ', disciplines)

    #Print Virtues
    print("---------Virtues---------")
    print('Virtues---> ', virtues)
    #print("------------------------------------------")'''