import tkinter as tk
from tkinter import ttk
import random
import VTM_Lists
import VTM_FunctionsG


def initialize_variables_disciplines():
    """
    Initializes all global variables used for clan disciplines, clan/sect metadata,
    and a couple of character flags. This function MUST be called before any discipline logic.
    """

    # Declare globals so they can be assigned here and read/modified elsewhere
    global animalism, auspex, celerity, chimerstry, dementation, dominate, fortitude, necromancy, obfuscate, obtenebration, potence, presence, protean, quietus, serpentis, thaumaturgy, vicissitude
    global assamite_disciplines, brujah_disciplines, followers_of_set_disciplines, gangrel_disciplines, giovanni_disciplines, lasombra_disciplines, malkavian_disciplines, nosferatu_disciplines, ravnos_disciplines, toreador_disciplines, tremere_disciplines, tzimisce_disciplines, ventrue_disciplines 
    global discipline_ranks_master, disciplines
    global sect, clan, derangement


    #-----------------------------------------------------------------------------------------------------------------------#
    #------------------------------------------------------DISCIPLINES------------------------------------------------------#
    #-----------------------------------------------------------------------------------------------------------------------#
    # Base ranks for every discipline start at 0 (no dots)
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

    # Each clan list packs 6 elements:
    # [rank1, rank2, rank3, "Name1", "Name2", "Name3"]
    # The first three are the mutable numeric ranks; last three are the readable names.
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

    # Total random dots to distribute across the 3 clan disciplines (cap enforced below)
    discipline_ranks_master = 9 # <--- Change the number of total ranks for Disciplines #
    disciplines = []  # will hold the selected clan's discipline list (mutable ranks + names)

    # Meta
    sect = ''
    clan = ''
    derangement = 'None'

def disciplines_randomizer():
    """
    Picks a clan (user choice or random), sets sect/clan, optionally picks a derangement
    (for Malkavians), and distributes discipline dots randomly with a max per-discipline cap.
    """

    initialize_variables_disciplines()

    global sect, clan, derangement, disciplines

    # Static mapping of clans to their discipline tuples and sect alignment
    clans_data = {
        'Assamite': {
            'disciplines': assamite_disciplines,
            'sect': 'Independent',
        },
        'Brujah': {
            'disciplines': brujah_disciplines,
            'sect': 'Camarilla',
        },
        'Followers of Set': {
            'disciplines': followers_of_set_disciplines,
            'sect': 'Independent',
        },
        'Gangrel': {
            'disciplines': gangrel_disciplines,
            'sect': 'Camarilla',
        },
        'Giovanni': {
            'disciplines': giovanni_disciplines,
            'sect': 'Independent',
        },
        'Lasombra': {
            'disciplines': lasombra_disciplines,
            'sect': 'Sabbat',
        },
        'Malkavian': {
            'disciplines': malkavian_disciplines,
            'sect': 'Camarilla',
        },
        'Nosferatu': {
            'disciplines': nosferatu_disciplines,
            'sect': 'Camarilla',
        },
        'Ravnos': {
            'disciplines': ravnos_disciplines,
            'sect': 'Independent',
        },
        'Toreador': {
            'disciplines': toreador_disciplines,
            'sect': 'Camarilla',
        },
        'Tremere': {
            'disciplines': tremere_disciplines,
            'sect': 'Camarilla',
        },
        'Tzimisce': {
            'disciplines': tzimisce_disciplines,
            'sect': 'Sabbat',
        },
        'Ventrue': {
            'disciplines': ventrue_disciplines,
            'sect': 'Camarilla',
        },
    }

    # Validate clan choice from UI; allow 'Random' to pick a real one
    valid_clans = list(clans_data.keys())
    
    pick_clan = clan_var.get()
    while pick_clan not in valid_clans and pick_clan != 'Random':
        pick_clan = clan_var.get()
        
    if pick_clan == 'Random':
        pick_clan = random.choice(valid_clans)

    # Bind the chosen clan's disciplines and sect to globals
    clan_data = clans_data[pick_clan]
    disciplines = clan_data['disciplines']
    sect = clan_data['sect']
    clan = pick_clan

    # Only Malkavians get a random derangement
    if clan == 'Malkavian':
        derangement = random.choice(VTM_Lists.derangements)

    # Randomly distribute discipline dots among the 3 clan disciplines.
    # Cap: each individual discipline can go up to 3 dots here (adjustable).
    discipline_ranks = discipline_ranks_master
    while discipline_ranks > 0:
        randomize_disc_ranks = random.randint(0, 2)  # index of one of the three numeric entries
        if disciplines[randomize_disc_ranks] <= 3:  # Change the max rank limit for Disciplines
            disciplines[randomize_disc_ranks] += 1
            discipline_ranks -= 1
    # print(disciplines)


def generate_character():
    """
    Orchestrates full character generation:
    - Validates/reads generation from UI
    - Randomizes fluff (gender, name, concept, nature, demeanor)
    - Randomizes clan/sect/derangement/discipline dots
    - Calls external functions to roll attributes, abilities, virtues
    - Writes results to GUI and to a per-clan text file
    """

    # BASIC INFO
    num_gen = int  # placeholder for parsed generation value from UI
    switch_gen = True

    # Read generation from UI; accept only listed valid values (or 0 == random)
    while switch_gen:
        num_gen = int(gen_var.get())
        if num_gen==0 or num_gen==8 or num_gen==9 or num_gen==10 or num_gen==11 or num_gen==12 or num_gen==13 or num_gen==14 or num_gen==15:
            switch_gen = False

    # Randomize basic concept info from external lists
    gender = random.choice(VTM_Lists.genders)
    concept = random.choice(VTM_Lists.concepts)
    nature = random.choice(VTM_Lists.natures)
    demeanor = random.choice(VTM_Lists.natures)
    last_name = random.choice(VTM_Lists.last_names)

    # If user picked a specific generation, use it; else pick from list
    if num_gen != 0:
        generation = num_gen
    else:
        generation = random.choice(VTM_Lists.generations)

    # Pick a first name consistent with gender
    if gender == 'Female':
        name = random.choice(VTM_Lists.female_names)
    else:
        name = random.choice(VTM_Lists.male_names)

    # --- Core randomizers ---
    # DISCIPLINES (sets clan/sect/derangement when needed)
    disciplines_randomizer()
    # ATTRIBUTES (handled in external module)
    VTM_FunctionsG.attribute_randomizer()
    # ABILITIES (handled in external module)
    VTM_FunctionsG.ability_randomizer()
    # VIRTUES/WILLPOWER (handled in external module)
    VTM_FunctionsG.virtue_randomizer()

    # Output to GUI text box (clear then print all sections)
    output_text.delete(1.0, tk.END)  # Clear current output
    output_text.insert(tk.END, "---------Basic Info---------\n")
    output_text.insert(tk.END, f"Name: {name} {last_name}\n")
    output_text.insert(tk.END, f"Gender: {gender}\n")
    output_text.insert(tk.END, f"Concept: {concept}\n")
    output_text.insert(tk.END, f"Nature: {nature}\n")
    output_text.insert(tk.END, f"Demeanor: {demeanor}\n")
    output_text.insert(tk.END, f"Sect: {sect}\n")
    output_text.insert(tk.END, f"Clan: {clan}\n")
    output_text.insert(tk.END, f"Generation: {generation}\n")
    output_text.insert(tk.END, f"Derangement: {derangement}\n")

    output_text.insert(tk.END, "---------Attributes---------\n")
    output_text.insert(tk.END, f"physical---> str, dex, stam: {VTM_FunctionsG.physical_attributes}\n")
    output_text.insert(tk.END, f"social---> cha, man, app: {VTM_FunctionsG.social_attributes}\n")
    output_text.insert(tk.END, f"mental---> per, int, wits: {VTM_FunctionsG.mental_attributes}\n")

    output_text.insert(tk.END, "---------Abilities---------\n")
    output_text.insert(tk.END, f"talents---> Alertness, Athletics, Brawl, Empathy, Expression, Intimidation, Leadership, Streetwise, Subterfuge: {VTM_FunctionsG.talents}\n")
    output_text.insert(tk.END, f"skills---> Animal Ken, Crafts, Drive, Etiquette, Firearms, Melee, Performance, Security, Stealth, Survival: {VTM_FunctionsG.skills}\n")
    output_text.insert(tk.END, f"knowledges---> Academics, Computer, Finance, Investigation, Law, Linguistics, Medicine, Occult, Politics, Science: {VTM_FunctionsG.knowledges}\n")

    # Note: 'disciplines' here contains ranks followed by names: [r1, r2, r3, 'Name1','Name2','Name3']
    output_text.insert(tk.END, "---------Disciplines---------\n")
    output_text.insert(tk.END, f"Disciplines---> {disciplines}\n")

    output_text.insert(tk.END, "---------Virtues---------\n")
    output_text.insert(tk.END, f"Virtues---> {VTM_FunctionsG.virtues}\n")
    output_text.insert(tk.END, f"Willpower---> {VTM_FunctionsG.willpower}\n")

    # Persist character to a txt file per-clan (append mode)
    write = True
    if write == True:
        with open('VTM Random Toons ' + clan + '.txt', 'a') as f:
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
            print("Derangement:", derangement, file=f)

            #Print Attributes
            print("---------Attributes---------",file=f)

            print('physical---> str, dex, stam:', VTM_FunctionsG.physical_attributes,file=f)
            print('social---> cha, man, app:', VTM_FunctionsG.social_attributes,file=f)
            print('mental---> per, int, wits:', VTM_FunctionsG.mental_attributes,file=f)

            #Print Abilities
            print("---------Abilities---------",file=f)

            print('talents---> Alertness, Athletics, Brawl, Empathy, Expression, Intimidation, Leadership, Streetwise, Subterfuge:', VTM_FunctionsG.talents,file=f)
            print('skills---> Animal Ken, Crafts, Drive, Etiquette, Firearms, Melee, Performance, Security, Stealth, Survival', VTM_FunctionsG.skills,file=f)
            print('knowledges---> Academics, Computer, Finance, Investigation, Law, Linguistics, Medicine, Occult, Politics, Science:', VTM_FunctionsG.knowledges,file=f)

            #Print Disciplines
            print("---------Disciplines---------",file=f)
            print('Disciplines---> ', disciplines,file=f)

            #Print Virtues
            print("---------Virtues---------",file=f)
            print('Virtues---> ', VTM_FunctionsG.virtues,file=f)
            print("------------------------------------------",file=f)


    # Optional console printout (disabled by default)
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
        print("Sect:", sect)
        print("Clan:", clan)
        print("Generation:", generation)
        print("Derangement:", derangement)

        #Print Attributes
        print("---------Attributes---------")
        print('physical---> str, dex, stam:', VTM_FunctionsG.physical_attributes)
        print('social---> cha, man, app:', VTM_FunctionsG.social_attributes)
        print('mental---> per, int, wits:', VTM_FunctionsG.mental_attributes)

        #Print Abilities
        print("---------Abilities---------")
        print('talents---> Alertness, Athletics, Brawl, Empathy, Expression, Intimidation, Leadership, Streetwise, Subterfuge:', VTM_FunctionsG.talents)
        print('skills---> Animal Ken, Crafts, Drive, Etiquette, Firearms, Melee, Performance, Security, Stealth, Survival', VTM_FunctionsG.skills)
        print('knowledges---> Academics, Computer, Finance, Investigation, Law, Linguistics, Medicine, Occult, Politics, Science:', VTM_FunctionsG.knowledges)

        #Print Disciplines
        print("---------Disciplines---------")
        print('Disciplines---> ', disciplines)

        #Print Virtues
        print("---------Virtues---------")
        print('Virtues---> ', VTM_FunctionsG.virtues)
        #print("------------------------------------------")'''

# -------------------- GUI SETUP --------------------

# Create the main window
root = tk.Tk()
root.title("VTM Random Character Generator")

# Dropdown menu for generation selection
# Note: "0" means random generation; other numbers are explicit choices.
gen_var = tk.StringVar(root)
gen_var.set("0")  # default value
gen_options = ["", "8", "9", "10", "11", "12", "13", "14", "15", "0"]
gen_label = ttk.Label(root, text="Elige la Generación")
gen_label.pack(pady=10)
gen_dropdown = ttk.OptionMenu(root, gen_var, *gen_options)
gen_dropdown.pack(pady=10)

# Dropdown menu for clan selection
# "Random" lets the app choose a clan at runtime
clan_var = tk.StringVar(root)
clan_var.set('Random')  # set default value to the first clan
clan_options = ['', 'Assamite', 'Brujah', 'Followers of Set', 'Gangrel', 'Giovanni', 'Lasombra', 'Malkavian', 'Nosferatu', 'Ravnos', 'Toreador', 'Tremere', 'Tzimisce', 'Ventrue', 'Random']
clan_label = ttk.Label(root, text="Elige el Clan")
clan_label.pack(pady=10)
clan_dropdown = ttk.OptionMenu(root, clan_var, *clan_options)
clan_dropdown.pack(pady=10)

# Button to trigger character generation
generate_button = ttk.Button(root, text="Generate", command=generate_character)
generate_button.pack(pady=20)

# Text widget for output with larger dimensions (acts as a console panel)
output_text = tk.Text(root, wrap=tk.WORD, width=80, height=40)  # Adjusted width and height
output_text.pack(pady=10)
output_scroll = ttk.Scrollbar(root, command=output_text.yview)
output_text.configure(yscrollcommand=output_scroll.set)
output_scroll.pack(side=tk.RIGHT, fill=tk.Y)

# Start Tkinter event loop
root.mainloop()
