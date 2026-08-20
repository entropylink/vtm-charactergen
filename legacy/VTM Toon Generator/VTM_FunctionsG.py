import random
import VTM_Lists

def initialize_variables_attributes():

    global attrib_strength, attrib_dexterity, attrib_stamina, physical_attributes
    global attrib_charisma, attrib_manipulation, attrib_appearance, social_attributes
    global attrib_perception, attrib_intelligence, attrib_wits, mental_attributes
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

def initialize_variables_abilities():

    global talent_alertness, talent_athletics, talent_brawl, talent_empathy, talent_expression, talent_intimidation
    global talent_leadership, talent_streetwise, talent_subterfuge, talents
    global skill_animalken, skill_crafts, skill_drive, skill_etiquette, skill_firearms, skill_melee
    global skill_performance, skill_security, skill_stealth, skill_survival, skills
    global knowledges_academics, knowledges_computer, knowledges_finance, knowledges_investigation
    global knowledges_law, knowledges_linguistics, knowledges_medicine, knowledges_occult, knowledges_politics
    global knowledges_science, knowledges, talent_ranks_high, talent_ranks_mid, talent_ranks_low
    
    # now you can use and modify these global variables within this function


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

def initialize_variables_virtues():

    global conscience, self_control, courage, willpower, virtues, virtues_ranks_master

    #-------------------------------------------------------------------------------------------------------------------#
    #------------------------------------------------------VIRTUES------------------------------------------------------#
    #-------------------------------------------------------------------------------------------------------------------#
    #Difinir Virtues
    conscience = 1
    self_control = 1
    courage = 1
    willpower = random.randint(4,8)
    virtues = [conscience,self_control,courage,'Conscience/Conviction','Self_control/Instinct','Courage']
    virtues_ranks_master = 7 # <--- Change this to have more Ranks #


def attribute_randomizer():
    initialize_variables_attributes()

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

    initialize_variables_abilities()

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

    initialize_variables_virtues()

    virtues_ranks = virtues_ranks_master
    #Repartir puntitos random-mente
    while virtues_ranks!=0:
        randomize_virtues_ranks = random.randint(0,2)
        if virtues[randomize_virtues_ranks] <= 3: 
            virtues[randomize_virtues_ranks]+=1
            virtues_ranks-=1
        #print(virtues)