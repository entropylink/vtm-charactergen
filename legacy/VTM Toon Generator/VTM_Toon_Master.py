import random

switch_gen = True
while switch_gen:
    pick_clan = int(input('Elige el Clan (type the number). Assamite-1, Brujah-2, Followers of Set-3, Gangrel-4, Giovanni-5, Lasombra-6, Malkavian-7, Nosferatu-8, Ravnos-9, Toreador-10, Tremere-11, Tzimisce-12, Ventrue-13, Random-0: '))
    if pick_clan == 0 or pick_clan==1 or pick_clan==2 or pick_clan==3 or pick_clan==4 or pick_clan==5 or pick_clan==6 or pick_clan==7 or pick_clan==8 or pick_clan==9 or pick_clan==10 or pick_clan == 11 or pick_clan==12 or pick_clan==12 or pick_clan==13:
        switch_gen = False

if pick_clan == 0:
    pick_clan = random.randint(1,13)
    print('Picked number: ', pick_clan)

if pick_clan == 1:
    import VTM_Toon_Generator_Assamite
elif pick_clan == 2:
    import VTM_Toon_Generator_Brujah
elif pick_clan == 3:
    import VTM_Toon_Generator_Followers_of_Set
elif pick_clan == 4:
    import VTM_Toon_Generator_Gangrel
elif pick_clan == 5:
    import VTM_Toon_Generator_Giovanni
elif pick_clan == 6:
    import VTM_Toon_Generator_Lasombra
elif pick_clan == 7:
    import VTM_Toon_Generator_Malkavian
elif pick_clan == 8:
    import VTM_Toon_Generator_Nosferatu
elif pick_clan == 9:
    import VTM_Toon_Generator_Ravnos
elif pick_clan == 10:
    import VTM_Toon_Generator_Toreador
elif pick_clan == 11:
    import VTM_Toon_Generator_Tremere
elif pick_clan == 12:
    import VTM_Toon_Generator_Tzimisce
elif pick_clan == 13:
    import VTM_Toon_Generator_Ventrue

