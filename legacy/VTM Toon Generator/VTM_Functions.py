import random
import VTM_Lists

#----------------------------------------------------------------------------------------------------------------------#
#------------------------------------------------------ATTRIBUTES------------------------------------------------------#
#----------------------------------------------------------------------------------------------------------------------#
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
#print('per, int, wit:', mental_attributes)

#---------------------------------------------------------------------------------------------------------------------#
#------------------------------------------------------ABILITIES------------------------------------------------------#
#---------------------------------------------------------------------------------------------------------------------#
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

talent_ranks_high = 13 # <--- Change this to have more Ranks (default 13) #
talent_ranks_mid = 9 # <--- Change this to have more Ranks (default 9) #
talent_ranks_low = 5 # <--- Change this to have more Ranks (default 5) #

#-------------------------------------------------------------------------------------------------------------------#
#------------------------------------------------------VIRTUES------------------------------------------------------#
#-------------------------------------------------------------------------------------------------------------------#
#Difinir Virtues
conscience = 1
self_control = 1
courage = 1
virtues = [conscience,self_control,courage,'Conscience/Conviction','Self_control/Instinct','Courage']
virtues_ranks_master = 7 # <--- Change this to have more Ranks #

#-----------------------------------------------------------------------------------------------------------------------#
#------------------------------------------------------DISCIPLINES------------------------------------------------------#
#-----------------------------------------------------------------------------------------------------------------------#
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

discipline_ranks_master = 9 # <--- Change the number of total ranks for Disciplines #
disciplines = []

sect = ''
clan = ''
derangement = 'None'

def attribute_randomizer():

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

def ability_randomizer():

    #Randomize good, mid and bad Abilities
    abilities = ['talents', 'skills', 'knowledges']

    good_ability = random.choice(abilities)
    abilities.remove(good_ability)

    mid_ability = random.choice(abilities)
    abilities.remove(mid_ability)

    bad_ability = random.choice(abilities)

    if good_ability == 'talents':
        talent_ranks = talent_ranks_high
    elif good_ability == 'skills':
        skill_ranks = talent_ranks_high
    elif good_ability == 'knowledges':
        knowledges_ranks = talent_ranks_high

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

def virtue_randomizer():
    virtues_ranks = virtues_ranks_master
    #Repartir puntitos random-mente
    while virtues_ranks!=0:
        randomize_virtues_ranks = random.randint(0,2)
        if virtues[randomize_virtues_ranks] <= 3: 
            virtues[randomize_virtues_ranks]+=1
            virtues_ranks-=1
        #print(virtues)

def disciplines_randomizer():

    global disciplines
    global sect
    global clan
    global derangement

    switch_gen = True
    while switch_gen:
        pick_clan = int(input('Elige el Clan (type the number). Assamite-1, Brujah-2, Followers of Set-3, Gangrel-4, Giovanni-5, Lasombra-6, Malkavian-7, Nosferatu-8, Ravnos-9, Toreador-10, Tremere-11, Tzimisce-12, Ventrue-13, Random-0: '))
        if pick_clan == 0 or pick_clan==1 or pick_clan==2 or pick_clan==3 or pick_clan==4 or pick_clan==5 or pick_clan==6 or pick_clan==7 or pick_clan==8 or pick_clan==9 or pick_clan==10 or pick_clan == 11 or pick_clan==12 or pick_clan==12 or pick_clan==13:
            switch_gen = False

    if pick_clan == 0:
        pick_clan = random.randint(1,13)
        print('Picked clan:', pick_clan)

    if pick_clan == 1:
        disciplines = assamite_disciplines
        sect = 'Independent'
        clan = 'Assamite'
    elif pick_clan == 2:
        disciplines = brujah_disciplines
        sect = 'Camarilla'
        clan = 'Brujah'
    elif pick_clan == 3:
        disciplines = followers_of_set_disciplines
        sect = 'Independent'
        clan = 'Followers of Set'
    elif pick_clan == 4:
        disciplines = gangrel_disciplines
        sect = 'Camarilla'
        clan = 'Gangrel'
    elif pick_clan == 5:
        disciplines = giovanni_disciplines
        sect = 'Independent'
        clan = 'Giovanni'
    elif pick_clan == 6:
        disciplines = lasombra_disciplines
        sect = 'Sabbat'
        clan = 'Lasombra'
    elif pick_clan == 7:
        disciplines = malkavian_disciplines
        sect = 'Camarilla'
        clan = 'Malkavian'
        derangement = random.choice(VTM_Lists.derangements)
    elif pick_clan == 8:
        disciplines = nosferatu_disciplines
        sect = 'Camarilla'
        clan = 'Nosferatu'
    elif pick_clan == 9:
        disciplines = ravnos_disciplines
        sect = 'Independent'
        clan = 'Ravnos'
    elif pick_clan == 10:
        disciplines = toreador_disciplines
        sect = 'Camarilla'
        clan = 'Toreador'
    elif pick_clan == 11:
        disciplines = tremere_disciplines
        sect = 'Camarilla'
        clan = 'Tremere'
    elif pick_clan == 12:
        disciplines = tzimisce_disciplines
        sect = 'Sabbat'
        clan = 'Tzimisce'
    elif pick_clan == 13:
        disciplines = ventrue_disciplines
        sect = 'Camarilla'
        clan = 'Ventrue'

    #Repartir puntitos random-mente
    discipline_ranks = discipline_ranks_master
    while discipline_ranks!=0:
        randomize_disc_ranks = random.randint(0,2)
        if disciplines[randomize_disc_ranks] <= 3: #Change the max rank limit for Disciplines
            disciplines[randomize_disc_ranks]+=1
            discipline_ranks-=1
    #print(disciplines)

#HACER WILLPOWER


'''attribute_randomizer()
print('str, dex, stam:', physical_attributes)
print('cha, man, app:', social_attributes)
print('per, int, wit:', mental_attributes)

ability_randomizer()
print(talents)
print(skills)
print(knowledges)

virtue_randomizer()
print(virtues)

disciplines_randomizer()
print("---------Disciplines---------")
print('Disciplines---> ', disciplines)
print(clan)
print(sect)'''