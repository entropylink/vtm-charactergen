import random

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
print('Alertness, Athletics, Brawl, Empathy, Expression, Intimidation, Leadership, Streetwise, Subterfuge:', talents)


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
print('Animal Ken, Crafts, Drive, Etiquette, Firearms, Melee, Performance, Security, Stealth, Survival', skills)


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
print('Academics, Computer, Finance, Investigation, Law, Linguistics, Medicine, Occult, Politics, Science:', knowledges)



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



while talent_ranks!=0:
    randomize_phy_ranks = random.randint(0,8)
    if talents[randomize_phy_ranks] <= 3: 
        talents[randomize_phy_ranks]+=1
        talent_ranks-=1
    print(talents)
    

while skill_ranks!=0:
    randomize_social_ranks = random.randint(0,9)
    if skills[randomize_social_ranks] <= 3: 
        skills[randomize_social_ranks]+=1
        skill_ranks-=1
    print(skills)


while knowledges_ranks!=0:
    randomize_mental_ranks = random.randint(0,9)
    if knowledges[randomize_mental_ranks] <= 3:
        knowledges[randomize_mental_ranks]+=1
        knowledges_ranks-=1
    print(knowledges)
    

print("---Abilities---")
print("Good ability:", good_ability)
print("Mid ability:", mid_ability)
print("Bad ability:", bad_ability)
print('talents', talent_ranks)
print('skills', skill_ranks)
print('knowledges', knowledges_ranks)

print('talents---> Alertness, Athletics, Brawl, Empathy, Expression, Intimidation, Leadership, Streetwise, Subterfuge:', talents)
print('skills---> Animal Ken, Crafts, Drive, Etiquette, Firearms, Melee, Performance, Security, Stealth, Survival', skills)
print('knowledges---> Academics, Computer, Finance, Investigation, Law, Linguistics, Medicine, Occult, Politics, Science:', knowledges)