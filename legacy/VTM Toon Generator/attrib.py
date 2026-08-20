import random

#ATTRIBUTES
attrib_strength = 1
attrib_dexterity = 1
attrib_stamina = 1

physical_attributes = [attrib_strength,attrib_dexterity,attrib_stamina]
print('str, dex, stam:', physical_attributes)



attrib_charisma = 1
attrib_manipulation = 1
attrib_appearance = 1

social_attributes = [attrib_charisma,attrib_manipulation,attrib_appearance]
print('cha, man, app:', social_attributes)



attrib_perception = 1
attrib_intelligence = 1
attrib_wits = 1

mental_attributes = [attrib_perception,attrib_intelligence,attrib_wits]
print('cha, man, app:', mental_attributes)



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



while physical_ranks!=0:
    randomize_phy_ranks = random.randint(0,2)
    if physical_attributes[randomize_phy_ranks] <= 4: 
        physical_attributes[randomize_phy_ranks]+=1
        physical_ranks-=1
    print(physical_attributes)
    

while social_ranks!=0:
    randomize_social_ranks = random.randint(0,2)
    if social_attributes[randomize_social_ranks] <= 4: 
        social_attributes[randomize_social_ranks]+=1
        social_ranks-=1
    print(social_attributes)


while mental_ranks!=0:
    randomize_mental_ranks = random.randint(0,2)
    if mental_attributes[randomize_mental_ranks] <= 4:
        mental_attributes[randomize_mental_ranks]+=1
        mental_ranks-=1
    print(mental_attributes)
    

print("---Attributes---")
print("Good Attrib:", good_attrib)
print("Mid Attrib:", mid_attrib)
print("Bad Attrib:", bad_attrib)
print('physical', physical_ranks)
print('social', social_ranks)
print('mental', mental_ranks)

print('physical---> str, dex, stam:', physical_attributes)
print('social---> cha, man, app:', social_attributes)
print('mental---> per, int, wits:', mental_attributes)

