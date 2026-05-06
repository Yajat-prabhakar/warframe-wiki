window.WF_DATA = {
  warframes: [
    {
      name: "Excalibur",
      role: "melee",
      description:
        "Excalibur epitomizes the warrior spirit. His master swordsmanship deals high damage. He is the embodiment of martial excellence.",
      health: 270,
      shield: 270,
      armor: 240,
      masteryReq: 0,
      sprintSpeed: 1,
      passiveDescription:
        "Excalibur deals |DAMAGE|% increased damage and attacks |SPEED|% faster when wielding swords.",
      image: "https://wiki.warframe.com/images/Excalibur_Thumb.png?97103",
      abilities: [
        {
          name: "Slash Dash",
          description:
            "Slash and dash through enemies alongside a radial specter. The powerful Exalted Blade’s slashes inflict Slash Status.",
        },
        {
          name: "Radial Blind",
          description:
            "Emit a bright flash of light, blinding all nearby enemies.",
        },
        {
          name: "Radial Javelin",
          description:
            "Radial javelins impale nearby enemies, inflicting Slash Status.",
        },
        {
          name: "Exalted Blade",
          description: "Summon a sword of pure light and immense power.",
        },
      ],
    },
    {
      name: "Mag",
      role: "caster",
      description:
        "Take down your enemies with magnetic force. Mag alters magnetic fields to provide crowd control and strip enemy defenses. Few can resist her attraction or her repulsion.",
      health: 180,
      shield: 455,
      armor: 105,
      masteryReq: 0,
      sprintSpeed: 1,
      passiveDescription: "Nearby items gravitate toward Mag for easy collection.",
      image: "https://wiki.warframe.com/images/Mag_Thumb.png",
      abilities: [
        {
          name: "Pull",
          description:
            "Mag stuns enemies as she manifests a magnetic vortex. The vortex pulls in shards and enemies.",
        },
        {
          name: "Magnetize",
          description:
            "Enclose a target in a magnetic field that ensnares nearby enemies and deals damage over time.",
        },
        {
          name: "Polarize",
          description:
            "Emit an energy pulse that depletes enemy shields and armor as it restores ally shields.",
        },
        {
          name: "Crush",
          description:
            "Magnetize the bones of nearby enemies, causing them to collapse upon themselves.",
        },
      ],
    },
    {
      name: "Volt",
      role: "caster",
      description:
        "Electricity flows through Volt. His attacks deal high damage. Enemies will be shocked.",
      health: 270,
      shield: 455,
      armor: 105,
      masteryReq: 0,
      sprintSpeed: 1,
      passiveDescription:
        "Grounded movement generates an electrical charge that is unleashed with the next attack.",
      image: "https://wiki.warframe.com/images/Volt_Thumb.png",
      abilities: [
        {
          name: "Shock",
          description:
            "Launch a voltaic projectile that stuns and damages its target, chaining to nearby enemies.",
        },
        {
          name: "Speed",
          description:
            "Volt and allies receive a brief movement speed boost and reload speed buff.",
        },
        {
          name: "Electric Shield",
          description:
            "Deploy an electric shield that blocks enemy fire and adds Electricity damage to projectiles.",
        },
        {
          name: "Discharge",
          description:
            "Discharge electricity that paralyzes and damages nearby enemies.",
        },
      ],
    },
    {
      name: "Rhino",
      role: "tank",
      description:
        "Rhino packs a punch. He boasts high survivability and crowd control. The wise would do well to stand clear when he charges.",
      health: 270,
      shield: 455,
      armor: 240,
      masteryReq: 0,
      sprintSpeed: 0.95,
      passiveDescription:
        "Emit a shockwave dealing damage after landing from a great height.",
      image: "https://wiki.warframe.com/images/Rhino_Thumb.png",
      abilities: [
        {
          name: "Rhino Charge",
          description:
            "Rhino charges towards a target, clobbering any in his path.",
        },
        {
          name: "Iron Skin",
          description:
            "Rhino hardens his skin, insulating himself from all damage and gaining Overguard.",
        },
        {
          name: "Roar",
          description:
            "Grants all nearby Warframes increased damage for a short duration.",
        },
        {
          name: "Rhino Stomp",
          description:
            "Rhino stomps with force sufficient to disrupt time, tumbling enemies around him in stasis.",
        },
      ],
    },
    {
      name: "Ash",
      role: "stealth",
      description:
        "Behold the patron saint of the Orokin school of political assassination. Ash specializes in stealth.",
      health: 455,
      shield: 270,
      armor: 105,
      masteryReq: 0,
      sprintSpeed: 1.15,
      passiveDescription:
        "Slash Status Effects inflicted on enemies do increased damage and last longer.",
      image: "https://wiki.warframe.com/images/Ash_Thumb.png",
      abilities: [
        {
          name: "Shuriken",
          description:
            "Launches a spinning blade of pain, dealing high damage and impaling enemies.",
        },
        {
          name: "Smoke Screen",
          description:
            "Drops a smoke bomb that stuns enemies and renders Ash invisible.",
        },
        {
          name: "Teleport",
          description:
            "Teleport to a target and perform a finisher.",
        },
        {
          name: "Blade Storm",
          description:
            "Project shadow clones upon groups of distant enemies.",
        },
      ],
    },
    {
      name: "Trinity",
      role: "support",
      description:
        "Trinity embodies redemption and health. Her extraordinary healing powers support allies.",
      health: 270,
      shield: 270,
      armor: 105,
      masteryReq: 0,
      sprintSpeed: 1,
      passiveDescription:
        "Allies in Affinity Range gain a portion of Trinity's Max Energy as Health.",
      image: "https://wiki.warframe.com/images/Trinity_Thumb.png",
      abilities: [
        {
          name: "Well Of Life",
          description:
            "Create a well of life on an enemy to restore ally health when they attack the target.",
        },
        {
          name: "Energy Vampire",
          description:
            "Allies gain energy over time when enemies are marked.",
        },
        {
          name: "Link",
          description:
            "Damage taken while Link is active is channeled to a nearby enemy.",
        },
        {
          name: "Blessing",
          description:
            "Restore health and shields of allies while reducing incoming damage.",
        },
      ],
    },
  ],
  arcanes: [
    {
      name: "Arcane Energize",
      rarity: "Rare",
      effect:
        "On energy pickup, chance to replenish energy to nearby allies within meters.",
      image:
        "https://wiki.warframe.com/images/CosmeticEnhancer.png?6d4d8",
      info: "http://warframe.wikia.com/wiki/Arcane_Energize",
    },
    {
      name: "Arcane Guardian",
      rarity: "Common",
      effect: "When damaged, chance to gain Armor for seconds.",
      image:
        "https://wiki.warframe.com/images/CosmeticEnhancer.png?6d4d8",
      info: "http://warframe.wikia.com/wiki/Arcane_Guardian",
    },
    {
      name: "Arcane Grace",
      rarity: "Rare",
      effect: "When damaged, chance for Health Regen per second for seconds.",
      image:
        "https://wiki.warframe.com/images/CosmeticEnhancer.png?6d4d8",
      info: "http://warframe.wikia.com/wiki/Arcane_Grace",
    },
    {
      name: "Arcane Fury",
      rarity: "Uncommon",
      effect:
        "On critical hit, chance to give increased damage on melee for seconds.",
      image:
        "https://wiki.warframe.com/images/CosmeticEnhancer.png?6d4d8",
      info: "http://warframe.wikia.com/wiki/Arcane_Fury",
    },
  ],
  weapons: [
    {
      name: "Rubico Prime",
      category: "Primary",
      masteryReq: 12,
      description:
        "For the hunter, the apex of the sniper's art. For the hunted, a gateway to the next life.",
      image: "https://wiki.warframe.com/images/RubicoPrime.png?d10e7",
      damage: 187,
    },
    {
      name: "Nikana Prime",
      category: "Melee",
      masteryReq: 12,
      description:
        "An ancient blade predating the fall of the Orokin Empire. The edge remains sharper than any modern Nikana.",
      image: "https://wiki.warframe.com/images/NikanaPrime.png?5dadf",
      damage: 198,
    },
    {
      name: "Kuva Nukor",
      category: "Secondary",
      masteryReq: 13,
      description:
        "A highly-optimized Nukor that allows the microwave field to hit additional targets.",
      image: "https://wiki.warframe.com/images/KuvaNukor.png?73f99",
      damage: 21,
    },
    {
      name: "Ignis Wraith",
      category: "Primary",
      masteryReq: 9,
      description: "A blood-red variant of this destructive flamethrower.",
      image: "https://wiki.warframe.com/images/IgnisWraith.png?c3df1",
      damage: 35,
    },
  ],
};
