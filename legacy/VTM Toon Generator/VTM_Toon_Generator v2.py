import random
from re import U

#BASIC INFO
female_names = ['Olivia','Emma','Ava','Charlotte','Sophia','Amelia','Isabella','Mia','Evelyn','Harper','Camilla','Gianna','Abigail','Luna','Ella','Elizabeth',
'Sofia','Emily','Avery','Mila','Scarlett','Eleanor','Madison','Layla','Penelope','Aria','Chloe','Grace','Ellie','Nora','Hazel','Zoey',
'Riley','Victoria','Lily','Aurora','Violet','Nova','Hannah','Emilia','Zoe','Stella','Everly','Isla','Leah','Lillian','Addison','Willow',
'Lucy','Paisley','Natalie','Naomi','Eliana','Brooklyn','Elena','Aubrey','Claire','Ivy','Kinsley','Audrey','Maya','Genesis','Skylar','Bella',
'Aaliyah','Madelyn','Savannah','Anna','Delilah','Serenity','Caroline','Kennedy','Valentina','Ruby','Sophie','Alice','Gabriella','Sadie','Ariana','Allison',
'Hailey','Autumn','Nevaeh','Natalia','Quinn','Josephine','Sarah','Cora','Emery','Samantha','Piper','Leilani','Eva','Everleigh','Madeline','Lydia',
'Jade','Peyton','Brielle','Adeline','Jessica']

male_names = ['Liam','Noah','Oliver','Elijah','William','James','Benjamin','Lucas','Henry','Alexander','Mason','Michael','Ethan','Daniel','Jacob',
'Logan','Jackson','Levi','Sebastian','Mateo','Jack','Owen','Theodore','Aiden','Samuel','Joseph','John','David','Wyatt','Matthew','Luke',
'Asher','Carter','Julian','Grayson','Leo','Jayden','Gabriel','Isaac','Lincoln','Anthony','Hudson','Dylan','Ezra','Thomas','Charles','Christopher',
'Jaxon','Maverick','Josiah','Isaiah','Andrew','Elias','Joshua','Nathan','Caleb','Ryan','Adrian','Miles','Eli','Nolan','Christian','Aaron',
'Cameron','Ezekiel','Colton','Luca','Landon','Hunter','Jonathan','Santiago','Axel','Easton','Cooper','Jeremiah','Angel','Roman','Connor','Jameson',
'Robert','Greyson','Jordan','Ian','Carson','Jaxson','Leonardo','Nicholas','Dominic','Austin','Everett','Brooks','Xavier','Kai','Jose','Parker',
'Adam','Jace','Wesley','Kayden','Silas']

last_names = ['Elsher','Solace','Levine','Thatcher','Raven','Bardot','St. James','Hansley','Cromwell','Ashley','Monroe','West','Langley','Daughtler','Madison',
'Marley','Ellis','Hope','Cassidy','Lopez','Jenkins','Poverly','McKenna','Gonzales','Keller','Collymore','Stoll','Verlice','Adler','Huxley','Ledger','Hayes',
'Ford','Finnegan','Beckett','Gatlin','Pierce','Zimmerman','Dawson','Wilson','Adair','Gray','Curran','Crassus','Anderson','Adams','Carter','Hendrix',
'Lennon','Gasper','Barlowe','Caddel','Hart','Katz','Laurier','Madden','Elrod','Whitlock','Ashford','Amos','Fleet','Moses','Singh','Remington','Sharpe','Beam',
'Spade','Driscoll','Undergrove','Finch','Crawford','Finch','Cyprus','Dagon','Lightfoot','Mintz','Ashbluff','Marblemaw','Bozzelli','Fellowes','Windward',
'Yarrow','Yearwood','Wixx','Humblecut','Dustfinger','Biddercombe','Kicklighter','Vespertine','October','Gannon','Truthbelly','Woodgrip','Gorestriker',
'Caskcut','Oatrun','Sagespark','Strongblossom','Hydrafist','Snakeleaf']

genders = ['Male', 'Female']

concepts = ['Criminal', 'Drifter', 'Entertainer', 'Innocent','Intellectual', 'Investigator', 'Kid', 'Outsider', 'Politician', 'Reporter', 
'Scenester', 'Socialite', 'Soldier', 'Worker']

natures = ['Anarchist', 'Architect', 'Autocrat', 'Bon Vivant', 'Bravo', 'Capitalist', 'Caregiver', 'Celebrant', 'Chameleon', 'Child', 
'Competitor', 'Conformist', 'Conniver', 'Creep Show', 'Critic', 'Curmudgeon', 'Dabbler', 'Deviant', 'Director', 'Enigma', 
'Eye of the Storm', 'Fanatic', 'Gallant', 'Guru', 'Idealist', 'Judge', 'Loner', 'Martyr', 'Masochist', 'Monster', 
'Nihilist', 'Pedagogue', 'Penitent', 'Perfectionist', 'Rebel', 'Rogue', 'Sadist', 'Scientist', 'Sociopath', 'Soldier', 
'Survivor', 'Thrill-Seeker', 'Traditionalist', 'Trickster', 'Visionary']

camarilla = ['Brujah','Gangrel','Malkavian','Nosferatu','Toreador','Tremere','Ventrue']
sabatt = ['Lasombra','Tzimisce']
anarchs = ['Brujah','Gangrel','Malkavian','Nosferatu','Toreador','Tzimisce']
independent = ['Assamite','Followers of Set','Giovanni','Ravnos']
all_clans = sorted(list(set(camarilla) | set(sabatt) | set(anarchs) | set(independent)))

generations = ['8th','9th','10th','11th','12th','13th','14th','15th']

sects = ['Camarilla', 'Sabbat', 'Independent', 'Anarchs']
num_sect = int
switch_sectas = True
switch_select_clan = True
switch_select_secta = True

#Pide input para elegir la secta o que sea random
while switch_sectas:
    num_sect = int(input('Elige el núm de secta. 1-Camarilla, 2-Sabatt, 3-Independiente, 4-Anarchs, 5-Random, 6-Select: '))
    if num_sect==1 or num_sect==2 or num_sect==3 or num_sect==4 or num_sect==5 or num_sect==6:
        switch_sectas = False

#Randomize Options
gender = random.choice(genders)
concept = random.choice(concepts)
nature = random.choice(natures)
demeanor = random.choice(natures)
generation = random.choice(generations)
last_name = random.choice(last_names)

#Randomize clan de acuerdo al input ingresado de secta
if num_sect == 1:
    clan = random.choice(camarilla)
    sect = 'Camarilla'
elif num_sect == 2:
    clan = random.choice(sabatt)
    sect = 'Sabatt'
elif num_sect == 3:
    clan = random.choice(independent)
    sect = 'Independent'
elif num_sect == 4:
    clan = random.choice(anarchs)
    sect = 'Anarch'
elif num_sect == 5:
    sect = random.choice(sects)
    if sect == 'Camarilla':
        clan = random.choice(camarilla)
    elif sect == 'Sabatt':
        clan = random.choice(sabatt)
    elif sect == 'Independent':
        clan = random.choice(independent)
    else:
        clan = random.choice(anarchs)
elif num_sect == 6:
    while switch_select_secta:
        print(sects)
        sect = input('Elige una secta: ')
        if sect == 'Camarilla' or 'Sabatt' or 'Anarch' or 'Independent':
            switch_select_secta = False

    while switch_select_clan:
        print(all_clans)
        clan = input('Elige el clan: ')
        if clan == 'Brujah' or 'Gangrel' or 'Malkavian' or 'Nosferatu' or 'Toreador' or 'Tremere' or 'Ventrue' or 'Lasombra' or 'Tzimisce' or 'Assamite' or 'Followers of Set' or 'Giovanni' or 'Ravnos':
            switch_select_clan = False

            

#Select Gender and Name corresponiente a hombre o mujer
if gender == 'Female':
    name = random.choice(female_names)
else:
    name = random.choice(male_names)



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

disciplines = []

#Asignar Disciplinas a cada Clan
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
with open('VTM Random Toons.txt', 'a') as f:
#Print Basic Info
    print("------------------------------------------",file=f)
    print("---------BASIC INFO---------",file=f)
    print("Name:", name, last_name,file=f)
    print("Gender:", gender,file=f)
    print("Concept:", concept,file=f)
    print("Nature:", nature,file=f)
    print("Demeanor:", demeanor,file=f)
    print("Sect:", sect,file=f)
    print("Clan:", clan,file=f)
    print("Generation:", generation,file=f)

    #Print Attributes
    print("---------ATTRIBUTES---------",file=f)
    print("Good Attrib:", good_attrib,file=f)
    print("Mid Attrib:", mid_attrib,file=f)
    print("Bad Attrib:", bad_attrib,file=f)

    print('physical---> str, dex, stam:', physical_attributes,file=f)
    print('social---> cha, man, app:', social_attributes,file=f)
    print('mental---> per, int, wits:', mental_attributes,file=f)

    #Print Abilities
    print("---------ABILITIES---------",file=f)
    print("Good ability:", good_ability,file=f)
    print("Mid ability:", mid_ability,file=f)
    print("Bad ability:", bad_ability,file=f)

    print('talents---> Alertness, Athletics, Brawl, Empathy, Expression, Intimidation, Leadership, Streetwise, Subterfuge:', talents,file=f)
    print('skills---> Animal Ken, Crafts, Drive, Etiquette, Firearms, Melee, Performance, Security, Stealth, Survival', skills,file=f)
    print('knowledges---> Academics, Computer, Finance, Investigation, Law, Linguistics, Medicine, Occult, Politics, Science:', knowledges,file=f)

    #Print Disciplines
    print("---------DISCIPLINES---------",file=f)
    print('Disciplines---> ', disciplines,file=f)

    #Print Virtues
    print("---------VIRTUES---------",file=f)
    print('Virtues---> ', virtues,file=f)
    print("------------------------------------------",file=f)


'''#Print en la consola
if True:
#Print Basic Info
    print("------------------------------------------")
    print("----------------------------")
    print("---------BASIC INFO---------")
    print("Name:", name, last_name)
    print("Gender:", gender)
    print("Concept:", concept)
    print("Nature:", nature)
    print("Demeanor:", demeanor)
    print("Sect:", sect)
    print("Clan:", clan)
    print("Generation:", generation)

    #Print Attributes
    print("----------------------------")
    print("---------ATTRIBUTES---------")
    
    
    #print("Good Attrib:", good_attrib)
    #print("Mid Attrib:", mid_attrib)
    #print("Bad Attrib:", bad_attrib)
    

    print('physical---> str, dex, stam:', physical_attributes)
    print('social---> cha, man, app:', social_attributes)
    print('mental---> per, int, wits:', mental_attributes)

    #Print Abilities
    print("----------------------------")
    print("---------ABILITIES---------")
    
    
    #print("Good ability:", good_ability)
    #print("Mid ability:", mid_ability)
    #print("Bad ability:", bad_ability)
    

    print('talents---> Alertness, Athletics, Brawl, Empathy, Expression, Intimidation, Leadership, Streetwise, Subterfuge:', talents)
    print('skills---> Animal Ken, Crafts, Drive, Etiquette, Firearms, Melee, Performance, Security, Stealth, Survival', skills)
    print('knowledges---> Academics, Computer, Finance, Investigation, Law, Linguistics, Medicine, Occult, Politics, Science:', knowledges)

    #Print Disciplines
    print("----------------------------")
    print("---------DISCIPLINES---------")
    print('Disciplines---> ', disciplines)

    #Print Virtues
    print("----------------------------")
    print("---------VIRTUES---------")
    print('Virtues---> ', virtues)
    print("------------------------------------------")'''