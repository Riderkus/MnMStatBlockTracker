/* =============================================================================
 * Sample lists for the "From the book" buttons: skills, advantages, powers
 * (every power effect plus the sample powers) and complications, summarised
 * from the Mutants & Masterminds Deluxe Hero's Handbook. DATA ONLY: app.js
 * reads window.SAMPLES. Generated from the book text; edit freely.
 *
 * Shapes:
 *   modifiers:     { intro, extras: [{ name, cost, text }], flaws: [...] } (the general lists)
 *   skills:        { name, ability, trained, text }
 *   advantages:    { name, type, ranked, max, effect, text }
 *   powers:        { name, kind: 'effect'|'sample', type?, action?, range?,
 *                    extras?, flaws?: [{ name, cost, text }] (the effect's own modifiers),
 *                    options?: [{ name, rank, text }] (the variations some effects come in),
 *                    duration?, resist?, effect?, cost, perRank, flat, text }
 *                  perRank / flat are the cost as numbers when the book gives
 *                  a plain figure, otherwise null (cost keeps the wording).
 *   complications: { name, group: 'Motivation'|'Complication', text }
 * ========================================================================== */
window.SAMPLES = {
  "skills": [
    {
      "name": "Acrobatics",
      "ability": "AGL",
      "trained": true,
      "text": "Flips, dives, rolls, tumbling and keeping your balance."
    },
    {
      "name": "Athletics",
      "ability": "STR",
      "trained": false,
      "text": "Climbing, jumping, running, swimming and riding."
    },
    {
      "name": "Close Combat",
      "ability": "FGT",
      "trained": false,
      "text": "Bonus to attack checks with one specific close attack; name the attack (e.g. Close Combat: Swords)."
    },
    {
      "name": "Deception",
      "ability": "PRE",
      "trained": false,
      "text": "Bluffing, disguise, feinting, innuendo and trickery. Interaction skill."
    },
    {
      "name": "Expertise",
      "ability": "INT",
      "trained": true,
      "text": "Knowledge of one field; name it (e.g. Expertise: Science). Some fields use another ability."
    },
    {
      "name": "Insight",
      "ability": "AWE",
      "trained": false,
      "text": "Reading intentions, resisting manipulation, spotting illusions and influence."
    },
    {
      "name": "Intimidation",
      "ability": "PRE",
      "trained": false,
      "text": "Coercing and demoralizing. Interaction skill."
    },
    {
      "name": "Investigation",
      "ability": "INT",
      "trained": true,
      "text": "Searching, gathering and analyzing evidence, gathering information, surveillance."
    },
    {
      "name": "Perception",
      "ability": "AWE",
      "trained": false,
      "text": "Noticing things with any sense."
    },
    {
      "name": "Persuasion",
      "ability": "PRE",
      "trained": false,
      "text": "Negotiating and improving attitudes. Interaction skill."
    },
    {
      "name": "Ranged Combat",
      "ability": "DEX",
      "trained": false,
      "text": "Bonus to attack checks with one specific ranged attack; name the attack (e.g. Ranged Combat: Guns)."
    },
    {
      "name": "Sleight of Hand",
      "ability": "DEX",
      "trained": true,
      "text": "Palming, picking pockets, escaping restraints, legerdemain. Manipulation skill."
    },
    {
      "name": "Stealth",
      "ability": "AGL",
      "trained": false,
      "text": "Hiding, sneaking and tailing."
    },
    {
      "name": "Technology",
      "ability": "INT",
      "trained": true,
      "text": "Operating, building, repairing and defeating devices and security. Manipulation skill, requires tools."
    },
    {
      "name": "Treatment",
      "ability": "INT",
      "trained": true,
      "text": "Diagnosing, reviving, stabilizing and treating injuries, disease and poison. Manipulation skill, requires tools."
    },
    {
      "name": "Vehicles",
      "ability": "DEX",
      "trained": true,
      "text": "Operating vehicles under pressure. Manipulation skill."
    }
  ],
  "advantages": [
    {
      "name": "Accurate Attack",
      "type": "Combat",
      "ranked": false,
      "max": null,
      "effect": "Trade effect DC for attack bonus.",
      "text": "When you make an accurate attack (see Maneuvers, page 249) you can take a penalty of up to ­5 on the effect modifier of the attack and add the same number (up to +5) to your attack bonus."
    },
    {
      "name": "Agile Feint",
      "type": "Skill",
      "ranked": false,
      "max": null,
      "effect": "Feint using Acrobatics skill or movement speed.",
      "text": "You can use your Acrobatics bonus or movement speed rank in place of Deception to feint and trick in combat as if your skill bonus or speed rank were your Deception bonus (see the Deception skill description). Your opponent opposes the attempt with Acrobatics or Insight (whichever is better)."
    },
    {
      "name": "All-out Attack",
      "type": "Combat",
      "ranked": false,
      "max": null,
      "effect": "Trade active defense for attack bonus.",
      "text": "When you make an all-out attack (see Maneuvers, page 249) you can take a penalty of up to ­5 on your active defenses (Dodge and Parry) and add the same number (up to +5) to your attack bonus."
    },
    {
      "name": "Animal Empathy",
      "type": "Skill",
      "ranked": false,
      "max": null,
      "effect": "Use interaction skills normally with animals.",
      "text": "You have a special connection with animals. You can use interaction skills on animals normally, and do not have to speak a language the animal understands; you communicate your intent through gestures and body language and learn things by studying animal behavior."
    },
    {
      "name": "Artificer",
      "type": "Skill",
      "ranked": false,
      "max": null,
      "effect": "Use Expertise: Magic to create temporary magical devices.",
      "text": "You can use the Expertise: Magic skill to create temporary magical devices. See Magical Inventions, page 212, for details."
    },
    {
      "name": "Assessment",
      "type": "General",
      "ranked": false,
      "max": null,
      "effect": "Use Insight to learn an opponent's combat capabilities.",
      "text": "You're able to quickly size up an opponent's combat capabilities. Choose a target you can accurately perceive and have the GM make a secret Insight check for you as a free action, opposed by the target's Deception check result."
    },
    {
      "name": "Attractive",
      "type": "Skill",
      "ranked": true,
      "max": "2",
      "effect": "Circumstance bonus to interaction based on your looks.",
      "text": "You're particularly attractive, giving you a +2 circumstance bonus on Deception and Persuasion checks to deceive, seduce, or change the attitude of anyone who finds your looks appealing. With a second rank, you are Very Attractive, giving you a +5 circumstance bonus. This bonus does not count as part of your regular skill bonus in terms of the series power level, but also does not apply to people or situations which (in the GM's opinion) would not be influenced by your appearance. While superheroes tend to be a fairly good-looking lot, this advantage is generally reserved for characters with particularly impressive looks."
    },
    {
      "name": "Beginner's Luck",
      "type": "Fortune",
      "ranked": false,
      "max": null,
      "effect": "Spend a hero point to gain 5 temporary ranks in a skill.",
      "text": "By spending a hero point, you gain an effective 5 ranks in one skill of your choice you currently have at 4 or fewer ranks, including skills you have no ranks in, even if they can't be used untrained. These temporary skill ranks last for the duration of the scene and grant you their normal benefits."
    },
    {
      "name": "Benefit",
      "type": "General",
      "ranked": true,
      "max": null,
      "effect": "Gain a significant perquisite or fringe benefit.",
      "text": "You have some significant perquisite or fringe benefit. The exact nature of the benefit is for you and the Gamemaster to determine. As a rule of thumb it should not exceed the benefits of any other advantage, or a power effect costing 1 point (see Feature in the Powers chapter)."
    },
    {
      "name": "Chokehold",
      "type": "Combat",
      "ranked": false,
      "max": null,
      "effect": "Suffocate an opponent you have successfully grabbed.",
      "text": "If you successfully grab and restrain an opponent (see Grab, page 248), you can apply a chokehold, causing your opponent to begin suffocating for as long as you continue to restrain your target (see Suffocation, page 238)."
    },
    {
      "name": "Close Attack",
      "type": "Combat",
      "ranked": true,
      "max": null,
      "effect": "+1 bonus to close attack checks per rank.",
      "text": "You have a +1 bonus to close attacks checks per rank in this advantage. Your total attack bonus is still limited by power level."
    },
    {
      "name": "Connected",
      "type": "Skill",
      "ranked": false,
      "max": null,
      "effect": "Call in assistance or favors with a Persuasion check.",
      "text": "You know people who can help you out from time to time. It might be advice, information, help with a legal matter, or access to resources."
    },
    {
      "name": "Contacts",
      "type": "Skill",
      "ranked": false,
      "max": null,
      "effect": "Make an initial Investigation check in one minute.",
      "text": "You have such extensive and well-informed contacts you can make an Investigation check to gather information in only one minute, assuming you have some means of getting in touch with your contacts. Further Investigation checks to gather information on the same subject require the normal length of time, since you must go beyond your immediate network of contacts."
    },
    {
      "name": "Daze",
      "type": "Skill",
      "ranked": true,
      "max": "2",
      "effect": "Use Deception or Intimidation to daze an opponent.",
      "text": "You can make a Deception or Intimidation check as a standard action (choose which skill when you acquire the advantage) to cause an opponent to hesitate in combat. Make a skill check as a standard action against your target's resistance check (the same skill, Insight, or Will defense, whichever has the highest bonus)."
    },
    {
      "name": "Defensive Attack",
      "type": "Combat",
      "ranked": false,
      "max": null,
      "effect": "Trade attack bonus for active defense bonus.",
      "text": "When you make a defensive attack (see Maneuvers, page 249), you can take a penalty of up to ­5 on your attack bonus and add the same number (up to +5) to both your active defenses (Dodge and Parry)."
    },
    {
      "name": "Defensive Roll",
      "type": "Combat",
      "ranked": true,
      "max": null,
      "effect": "+1 active defense bonus to Toughness per rank.",
      "text": "You can avoid damage through agility and \"rolling\" with an attack. You receive a bonus to your Toughness equal to your advantage rank, but it is considered an active defense similar to Dodge and Parry (see Active Defenses in the Abilities chapter), so you lose this bonus whenever you are vulnerable or defenseless."
    },
    {
      "name": "Diehard",
      "type": "General",
      "ranked": false,
      "max": null,
      "effect": "Automatically stabilize when dying.",
      "text": "When your condition becomes dying (see Conditions in the Action & Adventure chapter) you automatically stabilize on the following round without any need for a Fortitude check, although further damage--such as a finishing attack--can still kill you."
    },
    {
      "name": "Eidetic Memory",
      "type": "General",
      "ranked": false,
      "max": null,
      "effect": "Total recall, +5 circumstance bonus to remember things.",
      "text": "You have perfect recall of everything you've experienced. You have a +5 circumstance bonus on checks to remember things, including resistance checks against effects that alter or erase memories."
    },
    {
      "name": "Equipment",
      "type": "General",
      "ranked": true,
      "max": null,
      "effect": "5 points of equipment per rank.",
      "text": "You have 5 points per rank in this advantage to spend on equipment. This includes vehicles and headquarters."
    },
    {
      "name": "Evasion",
      "type": "Combat",
      "ranked": true,
      "max": "2",
      "effect": "Circumstance bonus to avoid area effects.",
      "text": "You have a +2 circumstance bonus to Dodge resistance checks to avoid area effects (see the Area extra in the Powers chapter). If you have 2 ranks in this advantage, your circumstance bonus increases to +5."
    },
    {
      "name": "Extraordinary Effort",
      "type": "General",
      "ranked": false,
      "max": null,
      "effect": "Gain two benefits when using extra effort.",
      "text": "When using extra effort (see Extra Effort in The Basics chapter), you can gain two of the listed benefits, even stacking two of the same type of benefit. However, you also double the cost of the effort; you're exhausted starting the turn after your extraordinary effort."
    },
    {
      "name": "Fascinate",
      "type": "Skill",
      "ranked": true,
      "max": null,
      "effect": "Use an interaction skill to entrance others.",
      "text": "One of your interaction skills is so effective you can capture and hold other's attention with it. Choose Deception, Intimidation, or Persuasion when you acquire this advantage."
    },
    {
      "name": "Fast Grab",
      "type": "Combat",
      "ranked": false,
      "max": null,
      "effect": "Make a free grab check after an unarmed attack.",
      "text": "When you hit with an unarmed attack you can immediately make a grab check against that opponent as a free action (see Grab, page 248). Your unarmed attack inflicts its normal damage and counts as the initial attack check required to grab your opponent."
    },
    {
      "name": "Favored Environment",
      "type": "Combat",
      "ranked": false,
      "max": null,
      "effect": "Circumstance bonus to attack or defense in an environment.",
      "text": "You have an environment you're especially suited for fighting in. Examples include in the air, underwater, in space, in extreme heat or cold, in jungles or woodlands, and so forth."
    },
    {
      "name": "Favored Foe",
      "type": "Skill",
      "ranked": false,
      "max": null,
      "effect": "Circumstance bonus to checks against a type of opponent.",
      "text": "You have a particular type of opponent you've studied or are especially effective against. It may be a type of creature (aliens, animals, constructs, mutants, undead, etc.), a profession (soldiers, police officers, Yakuza, etc.) or any other category the GM approves."
    },
    {
      "name": "Fearless",
      "type": "General",
      "ranked": false,
      "max": null,
      "effect": "Immune to fear effects.",
      "text": "You are immune to fear effects of all sorts, essentially the same as an Immunity to Fear effect (see Immunity in the Powers chapter)."
    },
    {
      "name": "Grabbing Finesse",
      "type": "Combat",
      "ranked": false,
      "max": null,
      "effect": "Substitute Dex for Str when making grab attacks.",
      "text": "You can use your Dexterity bonus, rather than your Strength bonus, to make grab attacks. You are not vulnerable while grabbing."
    },
    {
      "name": "Great Endurance",
      "type": "General",
      "ranked": false,
      "max": null,
      "effect": "+5 on checks involving endurance.",
      "text": "You have a +5 bonus on checks to avoid becoming fatigued and checks to hold your breath, avoid damage from starvation or thirst, avoid damage from hot or cold environments, and to resist suffocation and drowning. See Hazards and the Environment in the Action & Adventure chapter for details on these checks."
    },
    {
      "name": "Hide in Plain Sight",
      "type": "Skill",
      "ranked": false,
      "max": null,
      "effect": "Hide while observed without need for a diversion.",
      "text": "You can hide (see Hiding under Stealth in the Skills chapter) without any need for a Deception or Intimidation check or any sort of diversion, and without penalty to your Stealth check. You're literally there one moment, and gone the next."
    },
    {
      "name": "Improved Aim",
      "type": "Combat",
      "ranked": false,
      "max": null,
      "effect": "Double circumstance bonuses for aiming.",
      "text": "You have an even keener eye when it comes to ranged combat. When you take a standard action to aim, you gain double the normal circumstance bonus: +10 for a close attack or ranged attack adjacent to the target, +5 for a ranged attack at a greater distance."
    },
    {
      "name": "Improved Critical",
      "type": "Combat",
      "ranked": true,
      "max": null,
      "effect": "+1 to critical threat range with an attack per rank.",
      "text": "Increase your critical threat range with a particular attack (chosen when you acquire this advantage) by 1, allowing you to score a critical hit on a natural 19 or 20. Only a natural 20 is an automatic hit, however, and an attack that misses is not a critical."
    },
    {
      "name": "Improved Defense",
      "type": "Combat",
      "ranked": false,
      "max": null,
      "effect": "+2 bonus to active defense when you take the defend action.",
      "text": "When you take the defend action in combat (see Defend in the Action & Adventure chapter) you gain a +2 circumstance bonus to your active defense checks for the round."
    },
    {
      "name": "Improved Disarm",
      "type": "Combat",
      "ranked": false,
      "max": null,
      "effect": "No penalty for the disarm action.",
      "text": "You have no penalty to your attack check when attempting to disarm an opponent and they do not get the opportunity to disarm you (see Disarm in the Action & Adventure chapter)."
    },
    {
      "name": "Improved Grab",
      "type": "Combat",
      "ranked": false,
      "max": null,
      "effect": "Make grab attacks with one arm. Not vulnerable while grabbing.",
      "text": "You can make grab attacks with only one arm, leaving the other free. You can also maintain the grab while using your other hand to perform actions."
    },
    {
      "name": "Improved Hold",
      "type": "Combat",
      "ranked": false,
      "max": null,
      "effect": "­5 circumstance penalty to escape from your holds.",
      "text": "Your grab attacks are particularly difficult to escape. Opponents you grab suffer a ­5 circumstance penalty on checks to escape."
    },
    {
      "name": "Improved Initiative",
      "type": "Combat",
      "ranked": true,
      "max": null,
      "effect": "+4 bonus to initiative checks per rank.",
      "text": "You have a +4 bonus to your initiative checks per rank in this advantage."
    },
    {
      "name": "Improved Smash",
      "type": "Combat",
      "ranked": false,
      "max": null,
      "effect": "No penalty for the smash action.",
      "text": "You have no penalty to attack checks to hit an object held by another character (see Smash in the Action & Adventure chapter)."
    },
    {
      "name": "Improved Trip",
      "type": "Combat",
      "ranked": false,
      "max": null,
      "effect": "No penalty for the trip action.",
      "text": "You have no penalty to your attack check to trip an opponent and they do not get the opportunity to trip you. When making a trip attack, make an opposed check of your Acrobatics or Athletics against your opponent's Acrobatics or Athletics, you choose which your opponent uses to defend, rather than the target choosing (see Trip in the Action & Adventure chapter). This is a good martial arts advantage for unarmed fighters."
    },
    {
      "name": "Improvised Tools",
      "type": "Skill",
      "ranked": false,
      "max": null,
      "effect": "No penalty for using skills without tools.",
      "text": "You ignore the circumstance penalty for using skills without proper tools, since you can improvise sufficient tools with whatever is at hand. If you're forced to work without tools at all, you suffer only a ­2 penalty."
    },
    {
      "name": "Improvised Weapon",
      "type": "Combat",
      "ranked": true,
      "max": null,
      "effect": "Use Unarmed Combat skill with improvised weapons, +1 damage bonus.",
      "text": "When wielding an improvised close combat weapon-anything from a chair to a telephone pole or entire car-you use your Close Combat: Unarmed skill bonus for attack checks with the \"weapon\" rather than relying on your general Close Combat skill bonus. Additional ranks in this advantage give you a +1 bonus to Damage with improvised weapons per rank. Your maximum Damage bonus is still limited by power level, as usual."
    },
    {
      "name": "Inspire",
      "type": "Fortune",
      "ranked": true,
      "max": "5",
      "effect": "Spend a hero point to grant allies a +1 circumstance bonus per rank.",
      "text": "You can inspire your allies to greatness. Once per scene, by taking a standard action and spending a hero point, allies able to interact with you gain a +1 circumstance bonus per Inspire rank on all checks until the start of your next round, with a maximum bonus of +5."
    },
    {
      "name": "Instant Up",
      "type": "General",
      "ranked": false,
      "max": null,
      "effect": "Stand from prone as a free action.",
      "text": "You can go from prone to standing as a free action without the need for an Acrobatics skill check."
    },
    {
      "name": "Interpose",
      "type": "General",
      "ranked": false,
      "max": null,
      "effect": "Take an attack meant for an ally.",
      "text": "Once per round, when an ally within range of your normal movement is hit by an attack, you can choose to place yourself between the attacker and your ally as a reaction, making you the target of the attack instead. The attack hits you rather than your ally, and you suffer the effects normally."
    },
    {
      "name": "Inventor",
      "type": "Skill",
      "ranked": false,
      "max": null,
      "effect": "Use Technology to create temporary devices.",
      "text": "You can use the Technology skill to create inventions. See Inventing, page 211, for details."
    },
    {
      "name": "Jack-of-all-trades",
      "type": "Skill",
      "ranked": false,
      "max": null,
      "effect": "Use any skill untrained.",
      "text": "You can use any skill untrained, even skills or aspects of skills that normally cannot be used untrained, although you must still have proper tools if the skill requires them."
    },
    {
      "name": "Languages",
      "type": "Skill",
      "ranked": true,
      "max": null,
      "effect": "Speak and understand additional languages.",
      "text": "You can speak and understand additional languages. With one rank in this advantage, you know an additional language."
    },
    {
      "name": "Leadership",
      "type": "Fortune",
      "ranked": false,
      "max": null,
      "effect": "Spend a hero point to remove a condition from an ally.",
      "text": "Your presence reassures and lends courage to your allies. As a standard action, you can spend a hero point to relevel limits, like other uses of hero points."
    },
    {
      "name": "Luck",
      "type": "Fortune",
      "ranked": true,
      "max": "1/2 PL",
      "effect": "Re-roll a die roll once per rank.",
      "text": "Once per round, you can choose to re-roll a die roll, like spending a hero point (see Hero Points, page 20), including adding 10 to re-rolls of 10 or less. You can do this a number of times per game session equal to your Luck rank, with a maximum rank of half the series power level (rounded down)."
    },
    {
      "name": "Minion",
      "type": "General",
      "ranked": true,
      "max": null,
      "effect": "Gain a follower or minion with (15 x rank) power points.",
      "text": "You have a follower or minion. This minion is an independent character with a power point total of (advantage rank x 15)."
    },
    {
      "name": "Move-by Action",
      "type": "Combat",
      "ranked": false,
      "max": null,
      "effect": "Move both before and after your standard action.",
      "text": "When taking a standard action and a move action you can move both before and after your standard action, provided the total distance moved isn't greater than your normal movement speed."
    },
    {
      "name": "Power Attack",
      "type": "Combat",
      "ranked": false,
      "max": null,
      "effect": "Trade attack bonus for effect bonus.",
      "text": "When you make a power attack (see Maneuvers, page 250) you can take a penalty of up to ­5 on your attack bonus and add the same number (up to +5) to the effect bonus of your attack."
    },
    {
      "name": "Precise Attack",
      "type": "Combat",
      "ranked": true,
      "max": "4",
      "effect": "Ignore attack check penalties for either cover or concealment.",
      "text": "When you make close or ranged attacks (choose one) you ignore attack check penalties for cover or concealment (choose one), although total cover still prevents you from making attacks. Each additional rank in this advantage lets you choose an additional option, so with Precise Attack 4, all your attacks (both close and ranged) ignore penalties for both cover and concealment."
    },
    {
      "name": "Prone Fighting",
      "type": "Combat",
      "ranked": false,
      "max": null,
      "effect": "No penalties for fighting while prone.",
      "text": "You suffer no circumstance penalty to attack checks for being prone, and adjacent opponents do not gain the usual circumstance bonus for close attacks against you."
    },
    {
      "name": "Quick Draw",
      "type": "Combat",
      "ranked": false,
      "max": null,
      "effect": "Draw a weapon as a free action.",
      "text": "You can draw a weapon from a holster or sheath as a free action, rather than a move action."
    },
    {
      "name": "Ranged Attack",
      "type": "Combat",
      "ranked": true,
      "max": null,
      "effect": "+1 bonus to ranged attack checks per rank.",
      "text": "You have a +1 bonus to ranged attacks checks per rank in this advantage. Your total attack bonus is still limited by power level."
    },
    {
      "name": "Redirect",
      "type": "Combat",
      "ranked": false,
      "max": null,
      "effect": "Use Deception to redirect a missed attack at another target.",
      "text": "If you successfully trick an opponent (see Trick under Deception in the Skills chapter), you can redirect a missed attack against you from that opponent at another target as a reaction. The new target must be adjacent to you and within range of the attack."
    },
    {
      "name": "Ritualist",
      "type": "Skill",
      "ranked": false,
      "max": null,
      "effect": "Use Expertise: Magic to create and perform rituals.",
      "text": "You can use the Expertise: Magic skill to create and cast magical rituals (see page 212). This advantage is often a back-up or secondary magical power for superhuman sorcerers, and may be the only form of magic available to some \"dabbler\" types."
    },
    {
      "name": "Second Chance",
      "type": "General",
      "ranked": true,
      "max": null,
      "effect": "Re-roll a failed check against a hazard once.",
      "text": "Choose a particular hazard, such as falling, being tripped, triggering traps, mind control (or another fairly specific power effect, such as Damage with the fire descriptor) or a particular skill with consequences for failure. If you fail a check against that hazard, you can make another immediately and use the better of the two results. You only get one second chance for any given check, and the GM decides if a particular hazard or skill is an appropriate focus for this advantage. You can take this advantage multiple times, each for a different hazard."
    },
    {
      "name": "Seize Initiative",
      "type": "Fortune",
      "ranked": false,
      "max": null,
      "effect": "Spend a hero point to go first in the initiative order.",
      "text": "You can spend a hero point to automatically go first in the initiative order. You may only do so at the start of combat, when you would normally make your initiative check."
    },
    {
      "name": "Set-up",
      "type": "Combat",
      "ranked": true,
      "max": null,
      "effect": "Transfer the benefit of an interaction skill to an ally.",
      "text": "You can transfer the benefits of a successful combat use of an interaction skill to your teammate(s). For example, you can feint and have your target vulnerable against one or more allies next attack(s), rather than yours."
    },
    {
      "name": "Sidekick",
      "type": "General",
      "ranked": true,
      "max": null,
      "effect": "Gain a sidekick with (5 x rank) power points.",
      "text": "You have another character serving as your partner and aide. Create your sidekick as an independent character with (advantage rank x 5) power points, and subject to the series power level."
    },
    {
      "name": "Skill Mastery",
      "type": "Skill",
      "ranked": false,
      "max": null,
      "effect": "Make routine checks with one skill under any conditions.",
      "text": "Choose a skill. You can make routine checks with that skill even when under pressure (see Routine Checks in The Basics chapter)."
    },
    {
      "name": "Startle",
      "type": "Skill",
      "ranked": false,
      "max": null,
      "effect": "Use Intimidation to feint in combat.",
      "text": "You can use Intimidation rather than Deception to feint in combat (see Feint under the Deception skill description). Targets resist with Insight, Intimidation, or Will defense."
    },
    {
      "name": "Takedown",
      "type": "Combat",
      "ranked": true,
      "max": "2",
      "effect": "Free extra attack when you incapacitate a minion.",
      "text": "If you render a minion incapacitated with an attack, you get an immediate extra attack as a free action against another minion within range and adjacent to the previous target's location. The extra attack is with the same attack and bonus as the first."
    },
    {
      "name": "Taunt",
      "type": "Skill",
      "ranked": false,
      "max": null,
      "effect": "Use Deception to demoralize in combat.",
      "text": "You can demoralize an opponent with Deception rather than Intimidation (see Demoralize under the Intimidation skill description), disparaging and undermining confidence rather than threatening. Targets resist using Deception, Insight, or Will defense."
    },
    {
      "name": "Teamwork",
      "type": "General",
      "ranked": false,
      "max": null,
      "effect": "+5 bonus to support team checks.",
      "text": "You're effective at helping out your friends. When you support a team check (see Team Checks in The Basics chapter) you have a +5 circumstance bonus to your check."
    },
    {
      "name": "Throwing Mastery",
      "type": "Combat",
      "ranked": true,
      "max": null,
      "effect": "+1 damage bonus with thrown weapons per rank.",
      "text": "You have a +1 damage bonus with thrown weapons per rank in this advantage. You can also throw normally harmless objects–playing cards, pens, paper clips, and so forth–as weapons with a damage bonus equal to your advantage rank and range based on the higher of your advantage rank or Strength (see Ranged in the Powers chapter). Your maximum damage bonus with any given weapon or attack is still limited by power level."
    },
    {
      "name": "Tracking",
      "type": "Skill",
      "ranked": false,
      "max": null,
      "effect": "Use Perception to follow tracks.",
      "text": "You can use the Perception skill to visually follow tracks like the Tracking Senses effect (see the Powers chapter)."
    },
    {
      "name": "Trance",
      "type": "General",
      "ranked": false,
      "max": null,
      "effect": "Go into a deathlike trance that slows bodily functions.",
      "text": "Through breathing and bodily control, you can slip into a deep trance. This takes a minute of uninterrupted meditation and a DC 15 Awareness check."
    },
    {
      "name": "Ultimate Effort",
      "type": "Fortune",
      "ranked": false,
      "max": null,
      "effect": "Spend a hero point to get an effective 20 on a specific check.",
      "text": "You can spend a hero point on a particular check and treat the roll as a 20 (meaning you don't need to roll the die at all, just apply a result of 20 to your modifier). This is not a natural 20, but is treated as a roll of 20 in all other respects."
    },
    {
      "name": "Uncanny Dodge",
      "type": "Combat",
      "ranked": false,
      "max": null,
      "effect": "Not vulnerable when surprised or caught off-guard.",
      "text": "You are especially attuned to danger. You are not vulnerable when surprised or otherwise caught off-guard. You are still made vulnerable by effects that limit your mobility."
    },
    {
      "name": "Weapon Bind",
      "type": "Combat",
      "ranked": false,
      "max": null,
      "effect": "Free disarm attempt when you actively defend.",
      "text": "If you take the defend action (see Defend in the Action & Adventure chapter) and successfully defend against a close weapon attack, you can make a disarm attempt against the attacker immediately as a reaction. The disarm attempt is carried out normally, including the attacker getting the opportunity to disarm you."
    },
    {
      "name": "Weapon Break",
      "type": "Combat",
      "ranked": false,
      "max": null,
      "effect": "Free smash attack when you actively defend.",
      "text": "If you take the defend action (see Defend in the Action & Adventure chapter) and successfully defend against a close weapon attack, you can make an attack against the attacker's weapon immediately as a reaction. This requires an attack check and inflicts normal damage to the weapon if it hits (see Smash in the Action & Adventure chapter)."
    },
    {
      "name": "Well-informed",
      "type": "Skill",
      "ranked": false,
      "max": null,
      "effect": "Immediate Investigation or Persuasion check to know something.",
      "text": "You are exceptionally well-informed. When encountering an individual, group, or organization for the first time, you can make an immediate Investigation or Persuasion skill check to see if your character has heard something about the subject."
    }
  ],
  "powers": [
    {
      "name": "Affliction",
      "kind": "effect",
      "type": "Attack",
      "action": "Standard",
      "range": "Close",
      "duration": "Instant",
      "resist": "Fortitude or Will",
      "cost": "1 per rank",
      "text": "You can impose some debilitating condition or conditions on a target by making a close attack. You set the conditions your Affliction causes at each degree when you acquire it and they may not be changed.",
      "perRank": 1,
      "flat": null,
      "extras": [
        {
          "name": "Alternate Resistance",
          "cost": "+0 cost per rank",
          "text": "Some Afflictions may be initially resisted by Dodge, representing the need for quick reaction time or reflexes to avoid the effect. In this case, the later resistance checks to remove the Affliction's conditions are typically still based on Fortitude or Will. For example, a target might make a Dodge check to avoid a blinding light or spray of liquid, but a Fortitude check to eliminate the effect if the initial Dodge fails."
        },
        {
          "name": "Concentration",
          "cost": "+1 cost per rank",
          "text": "Once you have hit with a Concentration Affliction, so long as you continue to take a standard action each turn to maintain the effect, the target must make a new resistance check against it, with no attack check required."
        },
        {
          "name": "Cumulative",
          "cost": "+1 cost per rank",
          "text": "Normally, an Affliction does not have a cumulative effect on the same target, so getting two results of one degree, one after the other, has no more or less effect than a single one degree result; you have to get a higher degree with a later attack, which replaces the initial result. A Cumulative Affliction adds any further degrees to the existing degrees on the target. For example, if you hit a target and impose a vulnerable condition (one degree), then attack again and get one degree on the effect, you impose the Affliction's second degree condition."
        },
        {
          "name": "Extra Condition",
          "cost": "+1 cost per rank",
          "text": "Your Affliction imposes an additional condition per degree of success. So with one application of this extra, your Affliction imposes two conditions–such as dazed and hindered, or impaired and vulnerable–rather than just one. With two applications, it imposes three conditions, and so forth. Since mutually incompatible conditions are largely wasted, Afflictions with this extra often have the Limited Degree flaw as well."
        },
        {
          "name": "Progressive",
          "cost": "+2 cost per rank",
          "text": "This modifier causes an Affliction to increase incrementally without any effort from you. If the target fails a resistance check to end the Affliction, it not only persists, but increases in effect by one degree! So a target affected by the first degree of a Progressive Affliction who fails to resist progresses to the second degree of the effect at the start of his next round. A successful resistance check still ends the Affliction, as usual."
        }
      ],
      "flaws": [
        {
          "name": "Instant Recovery",
          "cost": "−1 cost per rank",
          "text": "Similar to the Reversible extra (see p. 196), the target of an Affliction effect with this modifier recovers automatically, no check required, at the end of the round in which the duration ends. So, for example, an instant duration Affliction only lasts one round, while a sustained duration Affliction lasts until no longer sustained."
        },
        {
          "name": "Limited Degree",
          "cost": "−1 cost per rank",
          "text": "Your Affliction is limited to no more than two degrees of effect. With two applications of this modifier, it is limited to no more than one degree of effect."
        }
      ]
    },
    {
      "name": "Alternate Form",
      "kind": "sample",
      "effect": "Varies, Activation",
      "cost": "Total of its effects, −1 or −2 points (Activation)",
      "text": "You can transform into something other than mere flesh and blood, from a body of organic steel to a cloud of gas, a mass of liquid, a swarm of tiny insect-sized robots, or anything else you want to develop. Choose a set of effects that reflect the capabilities of your Alternate Form, based on the examples following.",
      "perRank": null,
      "flat": null
    },
    {
      "name": "Blast",
      "kind": "sample",
      "type": "Attack",
      "action": "Standard",
      "range": "Ranged",
      "duration": "Instant",
      "resist": "Toughness",
      "cost": "2 per rank",
      "text": "You can make a damaging ranged attack. It might be a blast of energy, a projectile (arrow, bullet, throwing blade, etc.), or some similar effect.",
      "effect": "Ranged Damage",
      "perRank": 2,
      "flat": null
    },
    {
      "name": "Burrowing",
      "kind": "effect",
      "type": "Movement",
      "action": "Free",
      "range": "Personal",
      "duration": "Sustained",
      "resist": null,
      "cost": "1 per rank",
      "text": "You can burrow through the ground, leaving a tunnel behind if you choose. You move through soil and sand at a speed rank equal to your Burrowing rank, minus 5.",
      "perRank": 1,
      "flat": null,
      "extras": [
        {
          "name": "Penetrating",
          "cost": "Flat +1 point per rank",
          "text": "Normally, the hardness of the ground affects only the speed at which you burrow. At the GM's discretion, some super-hard materials may be considered Impervious to Burrowing, in which case this extra allows you to dig through them."
        },
        {
          "name": "Ranged",
          "cost": "+1 or +2 cost per rank",
          "text": "This extra either allows you to create tunnels at a greater distance (without having to be at the end-point of the tunnel as it forms) or, in conjunction with Affects Others, allows you to grant the Burrowing effect to someone else at a distance. Doing both requires two applications of the extra."
        }
      ],
      "flaws": [
        {
          "name": "Limited",
          "cost": "−1 cost per rank",
          "text": "Burrowing may be limited to certain circumstances or materials, such as only loose sand and soil (leaving the character unable to burrow through dense clay or solid rock), or only snow and ice (being unable to burrow through earth and soil at all)."
        }
      ]
    },
    {
      "name": "Communication",
      "kind": "effect",
      "type": "Sensory",
      "action": "Free",
      "range": "Rank",
      "duration": "Sustained",
      "resist": null,
      "cost": "4 per rank",
      "text": "You can communicate over a distance using a medium other than your normal voice. Choose a sense type as your Communication medium (see the list of examples).",
      "perRank": 4,
      "flat": null,
      "extras": [
        {
          "name": "Area",
          "cost": "+1 cost per rank",
          "text": "You can broadcast omni-directionally to every receiver within your maximum Communication range at once. Note this extra is only strictly necessary to communicate with everyone over a wide area all at once; since using and maintaining Communication are free actions, the GM may allow a communicator to establish and maintain contact with multiple discrete receivers–such as the members of the same team–all in the same round."
        },
        {
          "name": "Dimensional",
          "cost": "Flat +1 point",
          "text": "Communication with this modifier can bridge dimensional barriers, reaching into other dimensions and planes of existence. The Communication effect still has its proximate range, and the GM may rule certain subjects \"out of range\" of the effect, depending on their relative positions in the other dimension."
        },
        {
          "name": "Rapid",
          "cost": "Flat +1 point",
          "text": "Your communication occurs 10 times faster than normal speech. Each additional rank increases communication speed by a factor of 10. This is useful for high-speed computer links, \"deep sharing\" psychic rapports, and so forth."
        },
        {
          "name": "Selective",
          "cost": "+1 cost per rank",
          "text": "If you have the Area extra, you can choose which receiver(s) within range get your Communication, excluding everyone else. This allows you to go from a single receiver (point-to-point) to all potential receivers in range (omni-directional) or anywhere in between."
        },
        {
          "name": "Subtle",
          "cost": "Flat +1 or +2 points",
          "text": "Your Communication cannot be \"overheard\" (it is encrypted, scrambled, or otherwise protected). With 2 ranks, your Communication cannot even be detected (that is, no one can even tell you are transmitting, much less what you're saying)."
        }
      ],
      "flaws": [
        {
          "name": "Limited",
          "cost": "−1 cost per rank",
          "text": "Communication may be limited to only members of a particular group, such as a species, family, members of an organization, and so forth. This is in addition to limitations imposed by medium (that is, requiring subjects to have a means of picking up on the Communication)."
        },
        {
          "name": "Sense-Dependent",
          "cost": "−1 cost per rank",
          "text": "Communication itself is already sense-dependent (in that the subject(s) must be able to sense your communication medium to pick up your transmissions) and so cannot have this flaw. However, other perception range effects can be Communication-Dependent, meaning you must be in communication with your subject for them to work (using your Communication medium as a \"carrier\" for the other effect). If your Communication is blocked in any way, the other effect doesn't work."
        }
      ]
    },
    {
      "name": "Comprehend",
      "kind": "effect",
      "type": "Sensory",
      "action": "None",
      "range": "Personal",
      "duration": "Permanent",
      "resist": null,
      "cost": "2 per rank",
      "text": "You can comprehend different sorts of communication. Each rank in this effect allows you to choose one of the following options (see the table).",
      "perRank": 2,
      "flat": null,
      "options": [
        {
          "name": "Animals",
          "rank": "1-2",
          "text": "You can either speak to or comprehend animals. You can ask questions and receive answers, although animals are not any more friendly or cooperative than normal. Furthermore, wary and cunning animals are likely to be terse and evasive, while especially stupid ones make inane comments. If an animal is friendly toward you, it may do some favor or service for you. For 2 ranks you can both speak to and understand the \"speech\" of animals."
        },
        {
          "name": "Languages",
          "rank": "1-3",
          "text": "You can either speak or understand the language of any intelligent creature. You can speak only one language at a time, although you can comprehend multiple languages at once. This effect does not enable you to speak with creatures that don't possess a language. For 2 ranks you can both speak and understand all languages. For 3 ranks anyone able to hear you can understand what you're saying, regardless of language. Being able to also read any language you comprehend requires 1 additional rank."
        },
        {
          "name": "Machines",
          "rank": "1",
          "text": "You can communicate with electronic devices, making inquiries and understanding their replies. This requires two Comprehend ranks. Most are limited by their programming and peripherals in terms of what they \"know,\" and may not be able to answer some inquiries with anything other than an \"unknown\" or \"not found.\" At the GM's discretion, you can use the Technology skill as an interaction skill when communicating with machines."
        },
        {
          "name": "Objects",
          "rank": "1",
          "text": "You can communicate with inanimate objects, granting them the ability to speak to you or simply \"reading\" impressions from them. This requires two Comprehend ranks. Objects only \"know\" about events directly affecting them or occurring in their immediate area. Gamemasters can apply the guidelines for Postcognition (see page 178) to this effect."
        },
        {
          "name": "Plants",
          "rank": "1",
          "text": "You can communicate with plants, both normal plants and plant creatures. This requires two Comprehend ranks. A plant's sense of its surroundings is limited, so it won't be able to give (or recognize) detailed descriptions or answer questions about events outside its immediate vicinity."
        },
        {
          "name": "Spirits",
          "rank": "1",
          "text": "You can communicate with incorporeal and normally invisible and inaudible spirit beings, such as ghosts or certain extradimensional entities, depending on the context of the setting. Rank 1 essentially allows you to function as a \"medium\" of sorts, able to perceive spirits and relay what you see and hear. Rank 2 allows you to be clearly understood by denizens of the spirit world, as well. At the GM's discretion, this effect may extend to undead creatures, demons, or other supernatural entities, depending on the setting."
        }
      ]
    },
    {
      "name": "Concealment",
      "kind": "effect",
      "type": "Sensory",
      "action": "Free",
      "range": "Personal",
      "duration": "Sustained",
      "resist": null,
      "cost": "2 per rank",
      "text": "You gain total concealment from a particular sense while this effect is active, although you are still detectable to other senses (even other senses of the same sense type; so you could have full concealment against normal sight, but not infravision or any other sense in the sight sense type). Each additional rank gives you concealment from another sense; two ranks give you concealment for an entire sense type. See Concealment on page 244 for the full effects. Concealment from visual senses costs double (2 ranks for one visual sense, 4 ranks for all visual senses).",
      "perRank": 2,
      "flat": null,
      "extras": [
        {
          "name": "Affects Others",
          "cost": "+1 cost per rank",
          "text": "This modifier allows you to grant Concealment to others while you are touching them, or at range, if you also apply the Range modifier."
        },
        {
          "name": "Area",
          "cost": "+1 cost per rank",
          "text": "Concealment with Affects Others (previously) or Attack (immediately following) may have this extra, affecting everything in the area. To only affect some targets in the area, apply the Selective modifier as well."
        },
        {
          "name": "Attack",
          "cost": "+0 cost per rank",
          "text": "Use this extra for a Concealment effect you can impose on others (whether they want to be concealed or not). An invisibility ray, for example, is a Visual Concealment Attack, while a field of darkness is a Burst Area Visual Concealment Attack."
        },
        {
          "name": "Precise",
          "cost": "Flat +1 point",
          "text": "You can vary your Concealment at will as a free action: going from total to partial to no concealment, concealing some parts and not others, or anywhere in between. If your Concealment affects multiple senses, you can also choose to affect some of those senses and not others. Concealment is normally all-or-nothing: either you are concealed to the full amount of your effect, or you're not."
        }
      ],
      "flaws": [
        {
          "name": "Blending",
          "cost": "−1 cost per rank",
          "text": "You \"blend\" into the background. Your Concealment only functions as long as you move no faster than your (ground speed rank −1), since your blending can't adapt faster than that."
        },
        {
          "name": "Limited",
          "cost": "−1 cost per rank",
          "text": "Your Concealment only works under certain conditions, such as in fog, shadows, or in urban locales. One example is Limited to Machines, where your Concealment only fools senses with a technological descriptor."
        },
        {
          "name": "Partial",
          "cost": "−1 cost per rank",
          "text": "Your effect provides partial rather than total concealment (see Concealment, page 244, for details)."
        },
        {
          "name": "Passive",
          "cost": "−1 cost per rank",
          "text": "Your Concealment only lasts until you do something requiring an attack or effect check on your part, at which point it stops working until you reactivate it, which you may do on the following round."
        },
        {
          "name": "Resistible",
          "cost": "−1 cost per rank",
          "text": "Your Concealment offers a resistance check (chose a defense when the flaw is applied) for anyone aware of your presence and actively looking for you. Concealment Resistible by Will may represent some sort of mental illusion effect."
        }
      ]
    },
    {
      "name": "Create",
      "kind": "effect",
      "type": "Control",
      "action": "Standard",
      "range": "Ranged",
      "duration": "Sustained",
      "resist": null,
      "cost": "2 per rank",
      "text": "You can form solid objects essentially out of nowhere. They may be made of solidified energy, \"hardened\" water or air, transmuted bulk matter, ice, stone, or some other medium, depending on the effect's descriptors.",
      "perRank": 2,
      "flat": null,
      "extras": [
        {
          "name": "Continuous",
          "cost": "+1 cost per rank",
          "text": "Continuous Create makes objects that remain until they are destroyed, nullified, or you choose to dismiss them."
        },
        {
          "name": "Impervious",
          "cost": "+1 cost per rank",
          "text": "Applied to Create, this extra makes the objects'Toughness Impervious."
        },
        {
          "name": "Innate",
          "cost": "Flat +1 point",
          "text": "Continuous or Permanent Create with this modifier makes objects that cannot be nullified, they're essentially \"real\" objects for all intents and purposes (although the user can \"unmake\" them at will unless the effect is also permanent)."
        },
        {
          "name": "Movable",
          "cost": "+1 cost per rank",
          "text": "You can move your created objects around with a Move Object effect at your Create rank (see Move Object in this chapter for details)."
        },
        {
          "name": "Precise",
          "cost": "Flat +1 point",
          "text": "You can create more precise and detailed objects. The exact parameters of Precise Create are up to the GM, but generally, you can create objects with moving parts, and considerable detail."
        },
        {
          "name": "Selective",
          "cost": "+1 cost per rank",
          "text": "You can make your created objects selectively \"transparent\" to attacks, blocking some while allowing others (yours and your allies', for example) to pass through them. You can also selectively make your objects solid to some creatures and incorporeal to others, such as allowing one person to walk through a created wall, while blocking another. It takes a free action to change the selective nature of an object; permanent created objects cannot have their selectivity changed once they are created."
        },
        {
          "name": "Stationary",
          "cost": "+0 cost per rank",
          "text": "Your created objects can hang immobile in the air. They resist being moved with a Strength rank equal to the modifier rank. Unless you have the Tether extra or the Movable extra, you cannot move a stationary created object once it's placed any more than anyone else can."
        },
        {
          "name": "Subtle",
          "cost": "Flat +1 or +2 points",
          "text": "This modifier either makes created objects not noticeable as constructs for 1 rank (they look just like real objects) or not noticeable at all for 2 ranks (such as objects composed of invisible force)."
        },
        {
          "name": "Tether",
          "cost": "Flat +1 point",
          "text": "You have a connection to your created objects, allowing you to exert your own Strength to move them (provided you are strong enough to do so)."
        }
      ],
      "flaws": [
        {
          "name": "Feedback",
          "cost": "−1 cost per rank",
          "text": "You may suffer damage when your created objects are damaged (see the Feedback flaw description for details)."
        },
        {
          "name": "Permanent",
          "cost": "+0 cost per rank",
          "text": "Permanent created objects last until destroyed or nullified. Unlike Continuous Create, you cannot choose to dismiss such objects; they are truly permanent. You cannot repair permanent created objects or otherwise alter them once they're created. +0 cost per rank (for a Sustained effect)."
        },
        {
          "name": "Proportional",
          "cost": "−1 cost per rank",
          "text": "Your created objects have a total volume rank plus Toughness rank equal to your Create rank, rather than both volume and Toughness up to your rank. So you can create an object with volume rank 0 and Toughness equal to your Create rank, vice versa, or anywhere in between, so long as the sum of the two ranks does not exceed your Create rank."
        }
      ]
    },
    {
      "name": "Damage",
      "kind": "effect",
      "type": "Attack",
      "action": "Standard",
      "range": "Close",
      "duration": "Instant",
      "resist": "Toughness",
      "cost": "1 per rank",
      "text": "You can inflict damage on a target by making a close attack. The exact nature of your Damage is up to you, with the GM's approval; it can be anything from a powerful impact to razor claws, energy fields, or some other damaging medium.",
      "perRank": 1,
      "flat": null
    },
    {
      "name": "Dazzle",
      "kind": "sample",
      "type": "Attack",
      "action": "Standard",
      "range": "Ranged",
      "duration": "Instant",
      "resist": "Fortitude or Will",
      "cost": "2 per rank",
      "text": "You can overwhelm one of the target's senses, chosen when you take this effect. The target makes a Fortitude or Will resistance check against your effect DC (choose one when you acquire the effect).",
      "effect": "Ranged, Cumulative Affliction, Limited to One Sense",
      "perRank": 2,
      "flat": null
    },
    {
      "name": "Deflect",
      "kind": "effect",
      "type": "Defense",
      "action": "Standard",
      "range": "Ranged",
      "duration": "Instant",
      "resist": null,
      "cost": "1 per rank",
      "text": "You can actively defend for characters other than yourself, deflecting or diverting attacks against them at a distance, and may be able to more effectively defend yourself, depending on your rank. See the Defend action in the Action & Adventure chapter for details.",
      "perRank": 1,
      "flat": null,
      "extras": [
        {
          "name": "Reflect",
          "cost": "+1 cost per rank",
          "text": "You can reflect attacks back at the attacker as a free action. First, you must successfully deflect the attack, then make a normal attack check using your own attack modifier to hit with the reflected attack. It has its normal effect if it hits."
        },
        {
          "name": "Redirect",
          "cost": "+1 cost per rank",
          "text": "You can redirect attacks you successfully deflect at any target within the attack's normal range, as Reflect, above. You must have the Reflect extra to take this one."
        }
      ]
    },
    {
      "name": "Duplication",
      "kind": "sample",
      "type": "Control",
      "action": "Standard",
      "range": "Close",
      "duration": "Sustained",
      "resist": null,
      "cost": "3 per rank",
      "text": "You can create a duplicate of yourself. Your duplicate is a minion with the same traits as you, except for this power and any hero points.",
      "effect": "Summon Duplicate, Active",
      "perRank": 3,
      "flat": null
    },
    {
      "name": "Element Control",
      "kind": "sample",
      "type": "Control",
      "action": "Standard",
      "range": "Perception",
      "duration": "Sustained",
      "resist": "Strength",
      "cost": "2 per rank",
      "text": "You can control and move a mass of an element like air, earth, or water. Your power's effective Strength equals its rank, which is also the mass rank of the element you can move at once.",
      "effect": "Perception Ranged Move Object, Limited to Element",
      "perRank": 2,
      "flat": null
    },
    {
      "name": "Elongation",
      "kind": "effect",
      "type": "General",
      "action": "Free",
      "range": "Personal",
      "duration": "Sustained",
      "resist": null,
      "cost": "1 per rank",
      "text": "You can elongate your body and/or limbs to extend your reach. Add your effect rank to your normal size rank to determine how far you can elongate; for a normal-sized human (size rank ­2) this is 15 feet at rank 1, 30 feet at rank 2, and so forth.",
      "perRank": 1,
      "flat": null
    },
    {
      "name": "Energy Absorption",
      "kind": "sample",
      "type": "General",
      "action": "Free",
      "range": "Personal",
      "duration": "Sustained",
      "resist": null,
      "cost": "See description",
      "text": "You take the energy from a particular type of attack, chosen when you take this power, and use it to enhance one of your traits. Typically this is either Strength or a Ranged Damage effect of the same energy type as the initial attack, but other traits are possible, including Quickness, Regeneration, Speed, or the like. The enhancement to your trait is equal to your power rank or the attack's rank, whichever is less. The enhancement of the affected trait occurs automatically when you are subjected to the attack. Thereafter, the enhanced trait fades at a rate of 1 point per turn until it is gone.",
      "effect": "Enhanced Trait, Fades, Reaction",
      "perRank": null,
      "flat": null
    },
    {
      "name": "Energy Aura",
      "kind": "sample",
      "type": "Attack",
      "action": "Reaction",
      "range": "Close",
      "duration": "Instant",
      "resist": "Toughness",
      "cost": "4 per rank",
      "text": "You can surround your body with an aura of damaging energy or some similar effect. Anyone you touch or that touches you must make a Toughness resistance check against your aura's Damage rank. You can turn your aura on and off at will as a free action.",
      "effect": "Damage, Reaction",
      "perRank": 4,
      "flat": null
    },
    {
      "name": "Energy Control",
      "kind": "sample",
      "type": "Attack",
      "action": "Standard",
      "range": "Ranged",
      "duration": "Instant",
      "resist": "Toughness",
      "cost": "2 per rank",
      "text": "Effect: Ranged Damage 2 points per rank You can generate and project a type of energy, such as cold, electricity, fire, kinetic force, magnetism, radiation, or even cosmic energy, in a damaging blast (see the Blast power). Energy Control is further defined by the addition of Alternate Effects (see Alternate Effects, page 188), expanding what you can do with your control. For example, Cold Control might let you lower the surrounding temperature (Environment - Cold) or trap targets in ice (Affliction, see the Snare version).",
      "effect": "Ranged Damage",
      "perRank": 2,
      "flat": null,
      "extras": [
        {
          "name": "Selective",
          "cost": "+1 cost per rank",
          "text": "With this extra you can vary the environment within your affected area, affecting some while not affecting others, or even mixing and matching different environments (making part of the area cold and another hot, for example)."
        }
      ]
    },
    {
      "name": "Enhanced Trait",
      "kind": "effect",
      "type": "General",
      "action": "Free",
      "range": "Personal",
      "duration": "Sustained",
      "resist": null,
      "cost": "As base trait",
      "text": "You can temporarily improve one of your existing traits, chosen when you take this effect. While this effect is active, you increase the affected trait by its rank.",
      "perRank": null,
      "flat": null,
      "flaws": [
        {
          "name": "Limited",
          "cost": "−1 cost per rank",
          "text": "Enhanced Traits are often Limited in some fashion, such as Nighttime (or Daytime) Only, While Angry (or in another emotional state), Underwater (or in some other environment), and so forth. A limit that rarely comes into play–like losing your Enhanced Trait during a new moon–can be handled as a power loss complication. See Complications in The Basics chapter for details."
        },
        {
          "name": "Permanent",
          "cost": "+0 cost per rank",
          "text": "At no change in cost, your Enhanced Trait may be a permanent improvement, rather than a sustained effect. The primary difference is that your permanent enhancement cannot be turned on and off and cannot be improved by extra effort, including using it to perform power stunts (see Extra Effort). There is no action to use a Permanent Enhanced Trait, as it is always active."
        },
        {
          "name": "Reduced Trait",
          "cost": "Flat −(points equal to the lowered trait)",
          "text": "One or more of your traits is lowered while others are enhanced. This flaw is worth as many points as the reduction in the affected trait(s). So, for example, if you lose Intellect while you gain in Strength, treat the value of the lost Intellect ranks as the value of the flaw. As with all flaws, the effect must still cost at least 1 power point."
        }
      ]
    },
    {
      "name": "Environment",
      "kind": "effect",
      "type": "Control",
      "action": "Standard",
      "range": "Rank",
      "duration": "Sustained",
      "resist": null,
      "cost": "1-2 per rank",
      "text": "You can change the environment in an area: raising or lowering the temperature, creating light, causing rain, and so forth (see The Environment in the Action & Adventure chapter for details). Your Environment affects a 30 foot radius around you at rank 1.",
      "perRank": 2,
      "flat": null,
      "options": [
        {
          "name": "Cold",
          "rank": "1 or 2 per rank",
          "text": "You can lower the temperature in the area. For 1 point per rank, you create intense cold; for 2 points per rank, you create extreme cold."
        },
        {
          "name": "Heat",
          "rank": "1 or 2 per rank",
          "text": "You can raise the temperature in the area. For 1 point per rank, you create intense heat, for 2 points per rank; you create extreme heat."
        },
        {
          "name": "Impede Movement",
          "rank": "1",
          "text": "You can impede movement through the area with high winds, icy or wet surfaces, or similar effects. For 1 point per rank, you reduce movement speed through the area by 1 rank; for 2 points per rank, you reduce it by 2 ranks. Depending on your descriptors, you may also apply circumstance modifiers to Acrobatics and Athletics checks for surface conditions."
        }
      ],
      "optionsHead": "Cost"
    },
    {
      "name": "Extra Limbs",
      "kind": "effect",
      "type": "General",
      "action": "None",
      "range": "Personal",
      "duration": "Permanent",
      "resist": null,
      "cost": "1 per rank",
      "text": "You have extra manipulative limbs, such as arms, tentacles, or even prehensile hair or a tail. Each rank in this effect grants you an extra limb.",
      "perRank": 1,
      "flat": null,
      "extras": [
        {
          "name": "Continuous",
          "cost": "+1 cost per rank",
          "text": "Continuous Extra Limbs are a power effect you can turn on and off at will, but that remain until you choose to deactivate them, even if you are stunned or incapacitated ."
        },
        {
          "name": "Projection",
          "cost": "+1 cost per rank",
          "text": "Your Extra Limbs are merely a projection of your power rather than an extension of your body. Therefore, any harm directed specifically against your Extra Limb(s) has no effect. So, for example, one of your additional limbs could reach into a container of acid or a blast furnace to pull out an object without any harm to you. The GM may require Extra Limbs with this extra to modify their duration to continuous or sustained, but this is not essential. It's likely Extra Limbs with this extra are not eligible for the Innate modifier."
        },
        {
          "name": "Sustained",
          "cost": "+0 cost per rank",
          "text": "Sustained Extra Limbs can be turned on or off (growing or forming the additional limbs and then making them disappear just as easily), but the limbs disappear or stop working if you are unable to continue the effect."
        }
      ],
      "flaws": [
        {
          "name": "Distracting",
          "cost": "−1 cost per rank",
          "text": "Coordinating the actions of your multiple limbs is difficult, so you are vulnerable while applying any extra limbs to an action. This flaw should generally not apply to any creature with Innate Extra Limbs, especially if they are part of its natural physiology."
        }
      ]
    },
    {
      "name": "Feature",
      "kind": "effect",
      "type": "General",
      "action": "None",
      "range": "Personal",
      "duration": "Permanent",
      "resist": null,
      "cost": "1 per rank",
      "text": "You have one or more minor features, effects granting you an occasionally useful ability, one per rank. This effect is essentially a version of the Benefit advantage (see page 134) but a power rather than a virtue of skill, talent, or social background.",
      "perRank": 1,
      "flat": null,
      "options": [
        {
          "name": "Insulating Fur",
          "rank": "1",
          "text": "You have a layer of fur that protects you from intense heat and cold, giving you immunity to those environments."
        },
        {
          "name": "Internal Compartment",
          "rank": "1",
          "text": "You can carry a portion of your carrying capacity inside your body! You have a pouch or compartment of some sort, able to hold objects with a size rank no greater than 3 less than your own (size -5 for a normal size rank -2 human)."
        },
        {
          "name": "Iron Stomach",
          "rank": "1",
          "text": "You can eat anything that's not toxic without ill effects, no matter how unpleasant it may be: spoiled or particularly gross or spicy food, for example."
        },
        {
          "name": "Mimicry",
          "rank": "1",
          "text": "You can imitate almost any sound you've heard, giving you a +10 bonus to Deception checks to convince others your mimicked sounds are real."
        },
        {
          "name": "Quick Change",
          "rank": "1-2",
          "text": "You can change clothes–such as into or out of your costume–as a free action. With 2 ranks, you can change into any outfit at will."
        },
        {
          "name": "Special Effect",
          "rank": "1",
          "text": "You have some special effect, like a gust of wind at the right dramatic moment, or ideal spotlighting, or personal theme music. The GM may give you a +2 bonus for favorable circumstances when your special effect is likely to impress people or otherwise aid you."
        },
        {
          "name": "Temporal Inertia",
          "rank": "1",
          "text": "You are somehow uniquely \"anchored\" in the space-time continuum, making you immune to changes in history. You recall the \"true\" version of historical events, even if no one else does."
        }
      ]
    },
    {
      "name": "Flight",
      "kind": "effect",
      "type": "Movement",
      "action": "Free",
      "range": "Personal",
      "duration": "Sustained",
      "resist": null,
      "cost": "2 per rank",
      "text": "You can fly through the air, including hovering in place. You have a flight speed rank equal to your effect rank.",
      "perRank": 2,
      "flat": null,
      "extras": [
        {
          "name": "Aquatic",
          "cost": "Flat +1 point",
          "text": "You can move underwater as easily as in the air. You have a water speed equal to your Flight rank, minus 2, subject to the usual rules for swimming (see the Athletics skill description for details). You can make Athletics checks to swim as routine checks. This power does not allow you to breathe underwater (for that see Immunity, page 165). This is the Swimming power as an Alternate Effect."
        },
        {
          "name": "Continuous",
          "cost": "+1 cost per rank",
          "text": "Continuous Flight operates even when the user is incapacitated or otherwise unable to sustain it. The user remains hanging in the air, maintaining relative position to the ground, if necessary. Alternately, the user might float safely down to the ground when unable to maintain Flight as a kind of \"safety net,\" your choice when you apply the modifier."
        },
        {
          "name": "Subtle",
          "cost": "Flat +1 or +2 points",
          "text": "The default Flight effect is noticeable, whether from the rush of air, the roar of jets, or a glowing contrail or aurora, for example. This modifier reduces, and then eliminates, these traces. If your Flight is completely Subtle, you do not need to make Stealth checks to move silently while flying (you do so automatically), although you may still need to do so to avoid being seen or otherwise detected."
        }
      ],
      "flaws": [
        {
          "name": "Concentration",
          "cost": "−1 cost per rank",
          "text": "Flight requiring concentration means you can fly, but can't do much else at the same time."
        },
        {
          "name": "Distracting",
          "cost": "−1 cost per rank",
          "text": "You are not very maneuverable and therefore vulnerable while flying (see the Vulnerable condition in The Basics chapter)."
        },
        {
          "name": "Gliding",
          "cost": "−1 cost per rank",
          "text": "You fly by gliding on wind currents. Your maximum gliding distance is limited to the vertical distance rank of your starting height, plus your flight speed rank. You may be able to gain altitude occasionally by catching thermal updrafts and winds at the GM's discretion. Otherwise you must land at the end of your maximum distance."
        },
        {
          "name": "Levitation",
          "cost": "−1 cost per rank",
          "text": "You can only move vertically, straight up and down, and not side to side, although you can allow yourself to be carried along in the direction of the wind horizontally."
        },
        {
          "name": "Platform",
          "cost": "−1 cost per rank",
          "text": "Your Flight is reliant on some sort of platform on which you stand or sit. If you fail a resistance check while flying, or you are grabbed by someone standing on the ground, you're knocked or pulled off your platform and cannot fly. You can regain the use of your flying platform by reactivating your Flight effect on your next turn."
        },
        {
          "name": "Wings",
          "cost": "−1 cost per rank",
          "text": "You have wings that allow you to fly, but they run the risk of being fouled or restrained, which prevents you from flying. If you are immobilized, restrained, or bound, you cannot fly. You can regain the use of your wings by reactivating your Flight effect once you are no longer affected by the aforementioned conditions."
        }
      ]
    },
    {
      "name": "Force Field",
      "kind": "sample",
      "type": "Defense",
      "action": "Free",
      "range": "Personal",
      "duration": "Sustained",
      "resist": null,
      "cost": "1 per rank",
      "text": "You can surround your body with a protective field of energy or force, providing you with a Toughness increase equal to your rank. As a sustained effect, your Force Field is noticeable, unless you apply the Subtle modifier.",
      "effect": "Protection, Sustained",
      "perRank": 1,
      "flat": null
    },
    {
      "name": "Growth",
      "kind": "effect",
      "type": "General",
      "action": "Free",
      "range": "Personal",
      "duration": "Sustained",
      "resist": null,
      "cost": "2 per rank",
      "text": "You can temporarily increase your size, gaining Strength and Stamina at the cost of becoming a bigger, heavier, less agile target, unable to maneuver through small spaces. Growth modifiers are restricted by power level limits.",
      "perRank": 2,
      "flat": null,
      "extras": [
        {
          "name": "Permanent",
          "cost": "+0 cost per rank",
          "text": "Permanent Growth, typically with Innate, suits giant-sized characters and creatures that are a fixed larger size."
        }
      ]
    },
    {
      "name": "Healing",
      "kind": "effect",
      "type": "General",
      "action": "Standard",
      "range": "Close",
      "duration": "Instant",
      "resist": null,
      "cost": "2 per rank",
      "text": "You can heal Damage conditions by touching a subject and taking a standard action to make a DC 10 Healing check. Each degree of success healing one Damage condition, starting with the subject's worst condition, and working down, as if the subject were recovering rapidly.",
      "perRank": 2,
      "flat": null,
      "extras": [
        {
          "name": "Affects Objects",
          "cost": "+1 cost per rank",
          "text": "Your Healing can also \"heal\" damage to non-living subjects. You make a Healing check against the subject's worst damage condition, as normal."
        },
        {
          "name": "Area",
          "cost": "+1 cost per rank",
          "text": "Healing with this extra grants the same benefit to all subjects in the affected area. Area Empathic Healing (see this power's Flaws) is an unwise combination, as the healer takes on all of the damage conditions of the affected subjects at once!"
        },
        {
          "name": "Energizing",
          "cost": "+1 cost per rank",
          "text": "You can heal the fatigued and exhausted conditions as well as damage conditions: DC 10, one degree of success for fatigued, two degrees of success for exhausted. However, you take on the removed conditions and cannot use Healing to eliminate your own fatigue (although you can still use hero points to recover from them). If the Healing check fails, you must wait the normal recovery time or use extra effort to try again."
        },
        {
          "name": "Perception",
          "cost": "+1 cost per rank",
          "text": "Applied to Ranged Healing (following), Perception Ranged Healing does not require an attack check to \"touch\" the subject."
        },
        {
          "name": "Persistent",
          "cost": "Flat +1 point",
          "text": "Your Healing can remove even Incurable effects (see the Incurable modifier)."
        },
        {
          "name": "Ranged",
          "cost": "+1 cost per rank",
          "text": "Ranged Healing requires an attack check to \"touch\" the subject with the Healing effect. The GM may waive the check for a willing subject holding completely still, but the subject is defenseless that round, making it an unwise decision in the midst of combat."
        },
        {
          "name": "Restorative",
          "cost": "+1 cost per rank",
          "text": "Your Healing effect can restore power points removed by Weaken effects with the appropriate descriptors, such as injury, disease, or poison. You restore points equal to your rank to the affected trait(s)."
        },
        {
          "name": "Resurrection",
          "cost": "+1 cost per rank",
          "text": "You can restore life to the dead! If the subject has been dead for fewer minutes than your Healing rank, makes a DC 20 Healing check. If successful, the patient's condition becomes incapacitated, as if just stabilized. If the check fails, you can only try again using extra effort."
        },
        {
          "name": "Selective",
          "cost": "+1 cost per rank",
          "text": "Area Healing may have this extra, allowing you to choose who in the area does and does not gain the benefits."
        },
        {
          "name": "Stabilize",
          "cost": "Flat +1 point",
          "text": "You don't need to make a Healing check to stabilize a dying character, your Healing effect does so automatically, although it still requires the normal standard action."
        }
      ],
      "flaws": [
        {
          "name": "Empathic",
          "cost": "−1 cost per rank",
          "text": "When you successfully cure someone else of a condition, you acquire the condition yourself and must recover from it normally. You can use Healing and Regeneration to cure your own conditions. You can have the Resurrection modifier for Healing, but if you successfully use it, you die! This may not be as bad as it seems if you have Immortality, allowing you to return to life (see the Immortality effect for details)."
        },
        {
          "name": "Limited",
          "cost": "−1 cost per rank",
          "text": "Examples of ways in which Healing may be Limited include: One Type of Damage (such as energy or bludgeoning damage), Objects (in conjunction with Affects Objects), Others (you can't use Healing on yourself), or Self (you can only use Healing on yourself)."
        },
        {
          "name": "Temporary",
          "cost": "−1 cost per rank",
          "text": "The benefits of your Healing are temporary, lasting for one hour. The subject then regains any damage conditions you healed. These conditions stack with others the subject acquired since the initial healing, which may result in more severe damage or even death."
        }
      ]
    },
    {
      "name": "Illusion",
      "kind": "effect",
      "type": "Control",
      "action": "Standard",
      "range": "Perception",
      "duration": "Sustained",
      "resist": "Awareness",
      "cost": "1-5 per rank",
      "text": "You can control others'senses to create false impressions, illusions. This can range from visual images to phantom sounds, smells, or even radar or mental images.",
      "perRank": 5,
      "flat": null,
      "extras": [
        {
          "name": "Independent",
          "cost": "+1 cost per rank",
          "text": "Your active illusions only require a free action to maintain, rather than a standard action."
        },
        {
          "name": "Selective",
          "cost": "+1 cost per rank",
          "text": "You choose who perceives your Illusion and who doesn't."
        }
      ],
      "flaws": [
        {
          "name": "Feedback",
          "cost": "−1 cost per rank",
          "text": "Although Illusion does not have a physical \"manifestation\" per se, it can apply this flaw, in which case a successful damaging attack on one of your illusions causes you to suffer damage, using the guidelines given in the description of the Feedback flaw."
        },
        {
          "name": "Limited to One Subject",
          "cost": "−1 cost per rank",
          "text": "Only a single subject at a time can perceive your Illusion."
        },
        {
          "name": "Ranged",
          "cost": "−1 cost per rank",
          "text": "It is left to the GM's discretion whether or not Illusion's range can be reduced at all, since being able to perceive the affected area is important in creating and directing the illusion. In order to solely alter your own appearance, see the Morph effect, possibly with the Resistible modifier."
        },
        {
          "name": "Resistible",
          "cost": "−1 cost per rank",
          "text": "Illusions Resistible by Will are typically hallucinatory effects projected into the target's mind. This flaw is commonly combined with Selective, so only the targets you choose perceive your illusions. Illusions Resistible by Fortitude may represent a hallucinatory drug or similar biochemical effect. As usual, targets immune to effects targeting the resistance are unaffected by the illusion as well. So Illusions Resistible by Fortitude or Will have no effect on non-living targets, for example."
        }
      ]
    },
    {
      "name": "Immortality",
      "kind": "effect",
      "type": "Defense",
      "action": "None",
      "range": "Personal",
      "duration": "Permanent",
      "resist": null,
      "cost": "2 per rank",
      "text": "You can recover from death! If your condition becomes dead, you return to life after a time.",
      "perRank": 2,
      "flat": null,
      "flaws": [
        {
          "name": "Limited",
          "cost": "−1 cost per rank",
          "text": "You must specify a reasonably common effect (or set of uncommon effects) that keeps you from recovering from death, such as beheading, cremation, a stake through the heart, and so forth. Even then, if the effect is somehow removed or reversed (e.g. the stake is removed from your corpse) you may still be able to come back."
        }
      ]
    },
    {
      "name": "Immunity",
      "kind": "effect",
      "type": "Defense",
      "action": "None",
      "range": "Personal",
      "duration": "Permanent",
      "resist": null,
      "cost": "1 per rank",
      "text": "You are immune to certain effects, automatically succeeding on any resistance check against them. You assign ranks of Immunity to various effects to gain immunity to them (with more extensive effects requiring more ranks).",
      "perRank": 1,
      "flat": null,
      "extras": [
        {
          "name": "Affects Others",
          "cost": "+1 cost per rank",
          "text": "This extra allows you to grant the benefits of your Immunity to others by touch. It's most commonly used with life support, such as the power to maintain a life support \"bubble\" around you."
        },
        {
          "name": "Sustained",
          "cost": "+0 cost per rank",
          "text": "Sustained duration Immunity may be suitable for certain types of powers, particularly force fields or similar protective abilities requiring a modicum of concentration. It is a net +0 modifier from Immunity's base permanent duration."
        },
        {
          "name": "Ranged",
          "cost": "+1 cost per rank",
          "text": "Affects Others Immunity may have this extra, allowing it to grant its benefits at range."
        },
        {
          "name": "Reflect",
          "cost": "+1 cost per rank",
          "text": "You can reflect attacks to which you are immune back at the attacker as a free action. Make a normal attack check using your own attack modifier to hit with the reflected attack. It has its normal effect if it hits."
        },
        {
          "name": "Redirect",
          "cost": "+1 cost per rank",
          "text": "You can redirect attacks to which are you are immune at any other target within the attack's normal range, as Reflect, above. You must have the Reflect extra to take this one."
        }
      ],
      "flaws": [
        {
          "name": "Limited to Half Effect",
          "cost": "−1 cost per rank",
          "text": "You suffer half the normal effect rather than being entirely immune to it. For environmental effects, you only make checks half as often. For other effects, halve the effect's rank (round down) before determining its resistance check DC, including for things like Impervious."
        }
      ],
      "options": [
        {
          "name": "1 rank",
          "rank": "1",
          "text": "aging, disease, poison, one environmental condition (cold, heat, high pressure, radiation, or vacuum), one type of suffocation (breathe normally underwater or in an alien atmosphere, for example), starvation and thirst, need for sleep, or a rare power descriptor (such as your own powers, a close sibling's powers, etc.)."
        },
        {
          "name": "2 ranks",
          "rank": "2",
          "text": "critical hits, suffocation effects (no need to breathe at all), or an uncommon power descriptor (such as chemical, gravitic, necromantic, etc.)."
        },
        {
          "name": "5 ranks",
          "rank": "5",
          "text": "alteration effects, sensory Affliction effects, emotion effects, entrapment (grabbing, snares, or bonds), fatigue effects, interaction skills, or a particular Damage effect, descriptor (such as bullets, cold, electricity, falling, fire, magic, radiation, sonic, etc.)"
        },
        {
          "name": "10 ranks",
          "rank": "10",
          "text": "a common power descriptor (such as all effects with cold, electricity, fire, radiation, or weather descriptors, for example), life support (includes immunity to disease, poison, all environmental conditions, suffocation, and starvation and thirst)."
        },
        {
          "name": "20 ranks",
          "rank": "20",
          "text": "a very common power descriptor (bludgeoning or energy, for example)."
        },
        {
          "name": "30 ranks",
          "rank": "30",
          "text": "All effects resisted by Fortitude, All effects resisted by Will."
        },
        {
          "name": "80 ranks",
          "rank": "80",
          "text": "All effects resisted by Toughness (the equivalent of 40 ranks of Impervious Toughness)."
        }
      ]
    },
    {
      "name": "Insubstantial",
      "kind": "effect",
      "type": "General",
      "action": "Free",
      "range": "Personal",
      "duration": "Sustained",
      "resist": null,
      "cost": "5 per rank",
      "text": "You can assume a less solid form, with each Insubstantial rank becoming progressively less solid. You do not gain the ability to assume lower-ranked Insubstantial forms at higher ranks, but you can acquire a lower-ranked form as an Alternate Effect of a higher-ranked one.",
      "perRank": 5,
      "flat": null,
      "extras": [
        {
          "name": "Affects Corporeal",
          "cost": "Flat +1 point per rank",
          "text": "This extra is required for any effect that works on corporeal targets while you are incorporeal. See Affects Corporeal in the Modifiers tab for details."
        },
        {
          "name": "Affects Others",
          "cost": "+0 or +1 cost per rank",
          "text": "This modifier allows you to extend your Insubstantial effect to another character by touch, taking them Insubstantial with you. If you ever withdraw the effect while someone is inside a solid object, see the effect's description for the unpleasant results."
        },
        {
          "name": "Attack",
          "cost": "+0 or +1 cost per rank",
          "text": "Applied to Insubstantial, this extra makes it into a close range effect able to turn targets Insubstantial. You must be able to physically touch the target to make an Insubstantial Attack, meaning it must have the Affects Corporeal modifier to use it while you are incorporeal. This modifier is most effective for ranks 2 through 4, since the victim loses some or all ability to interact with the physical world. The default resistance for an Insubstantial Attack is Dodge, although it can be Fortitude or Will, as best suits the effect's descriptors."
        },
        {
          "name": "Continuous",
          "cost": "+1 cost per rank",
          "text": "Extending the effect's duration to continuous allows you to remain Insubstantial until you choose to return to your corporeal form."
        },
        {
          "name": "Innate",
          "cost": "Flat +1 point",
          "text": "Use this modifier if your character's form is naturally or innately Insubstantial, particularly if the effect is permanent in duration."
        },
        {
          "name": "Precise",
          "cost": "Flat +1 point",
          "text": "This modifier allows you to selectively make some portions of your body insubstantial while keeping others substantial (or vice versa). This allows you to do things like reach through a wall, solidify your hand to pick up an object or tap someone on the shoulder (or punch them in the face), and become incorporeal again to withdraw it on the following round."
        },
        {
          "name": "Progressive",
          "cost": "+0 cost per rank",
          "text": "You can assume lower ranked forms of Insubstantial, but you must progress through them in order to reach the higher-ranked ones. For example if you have Progressive Insubstantial 3, you can assume fluid, gaseous, or energy forms, but to assume energy form, you must first progress through fluid and gaseous, becoming less and less substantial. Since you can only activate the effect once per turn, it takes you three turns to get there."
        },
        {
          "name": "Reaction",
          "cost": "+1 cost per rank",
          "text": "Becoming Insubstantial is normally a free action, meaning you can't switch to an Insubstantial form when surprised or otherwise unable to take action. At the GM's option, applying the Action extra to use Insubstantial as a reaction allows you to switch forms \"reflexively\" in response to such hazards, even if it is not your turn."
        },
        {
          "name": "Subtle",
          "cost": "Flat +1 or +2 points",
          "text": "This extra makes your Insubstantial nature less noticeable to observers. Rank 1 requires a Perception check (DC 20) to detect that you are Insubstantial, while 2 ranks mean you look entirely normal in Insubstantial form (which may cause opponents to waste effort on you, not knowing you are immune to their attacks, for example)."
        }
      ],
      "flaws": [
        {
          "name": "Absent Strength",
          "cost": "Flat −1 point",
          "text": "This flaw applies only to rank 1 Insubstantial and removes your effective Strength while in that form, leaving you with limited ability to affect the physical world like the higher ranks of the effect."
        },
        {
          "name": "Permanent",
          "cost": "+0 cost per rank",
          "text": "You are always Insubstantial; you cannot assume solid form, although your Insubstantial effect can still be Nullified unless it is also Innate."
        }
      ],
      "options": [
        {
          "name": "Fluid",
          "rank": "1",
          "text": "You become a fluid mass. You can flow through any sort of opening, under (or around) doors, through keyholes and pipes, and so forth. You cannot pass through watertight seals. You can automatically flow out of any restraint–such as a snare or grab–that is not watertight. Soyoucannotflow out of a bubble completely enclosing you, for example, but anything less cannot hold you. You can exert your normal Strength and can still push or carry objects, although your manual dexterity may be limited (at the GM's discretion). A fluid character may attempt to catch a falling person or object, cushioning the fall with the character's flexible form."
        },
        {
          "name": "Gaseous",
          "rank": "2",
          "text": "You become a cloud of gas or fine particles. You have no effective Strength in gaseous form, but have Immunity to Physical Damage. Energy and area attacks still affect you normally. You can flow through any opening that is not airtight. You can use your various other effects normally."
        },
        {
          "name": "Energy",
          "rank": "3",
          "text": "You become coherent energy. You have no effective Strength, but have Immunity to Physical Damage. Energy attacks (other than the energy making up your form, to which you have Immunity) damage you normally. You can pass through solid objects permeable to your type of energy, but energy resistant barriers, like heavy shielding or force fields, block your movement."
        },
        {
          "name": "Incorporeal",
          "rank": "4",
          "text": "You become an incorporeal phantom. You can pass through solid matter at your normal speed and you have Immunity to Physical and Energy Damage. Sensory effects (other than tactile) and those targeting Will still work on you, as do effects with the Affects Insubstantial modifier. Choose one other reasonably common effect or descriptor that works on you while you are incorporeal. You have no effective Strength and cannot affect the physical world, except with effects with the Affects Corporeal modifier. Your sensory effects work normally."
        }
      ]
    },
    {
      "name": "Invisibility",
      "kind": "sample",
      "type": "Sensory",
      "action": "Free",
      "range": "Personal",
      "duration": "Sustained",
      "resist": null,
      "cost": "4 or 8 points",
      "text": "You can vanish from sight at will, gaining total visual concealment, although other senses can still detect you. This power costs 4 points if you are only invisible to normal vision, 8 points if you cannot be detected by any visual sense (including infrared and ultraviolet).",
      "effect": "Visual Concealment",
      "perRank": null,
      "flat": null
    },
    {
      "name": "Leaping",
      "kind": "effect",
      "type": "Movement",
      "action": "Free",
      "range": "Personal",
      "duration": "Instant",
      "resist": null,
      "cost": "1 per rank",
      "text": "You can make prodigious leaps, far more than even a skilled athlete. Your Leaping rank, minus 2, is the distance rank you cover in a single standing jump: so 15 feet at rank 1, 30 feet at rank 2, up to 1,000 miles at rank 20!You do not suffer any damage from landing after a jump, so long as it is within your maximum distance. The speed rank of your leap maxes out at 7 (around 250 miles per hour), so leaps of greater than distance rank 7 take time equal to the distance rank minus 7. For example, a massive leap of 500 miles (distance rank 17) takes time rank 10 (17 - 7, or two hours) of time in the air!",
      "perRank": 1,
      "flat": null,
      "extras": [
        {
          "name": "Affects Others",
          "cost": "+0 or +1 cost per rank",
          "text": "You can give someone you are touching the ability to leap like you do while the effect lasts. You do not need this extra to simply carry someone while you leap; you can carry what your Strength normally allows."
        }
      ],
      "flaws": [
        {
          "name": "Acrobatics Check Required",
          "cost": "−1 cost per rank",
          "text": "In order to use Leaping, you must make an Acrobatics skill check (DC 10). Each point your check total exceeds the DC allows you to use 1 rank of Leaping, up to your total rank."
        },
        {
          "name": "Full Power",
          "cost": "Flat −1 point",
          "text": "With this flaw, you can only leap your maximum distance; you can make shorter leaps only by not using your Leaping effect at all, just the normal jumping distance for your Strength. This may suit uncontrollable \"leaping\" effects like rocket boosters and the like."
        }
      ]
    },
    {
      "name": "Luck Control",
      "kind": "effect",
      "type": "Control",
      "action": "Reaction",
      "range": "Perception",
      "duration": "Instant",
      "resist": null,
      "cost": "3 per rank",
      "text": "You can use hero points or ranks of Luck to affect others in various ways (see Hero Points, page 20). For each rank you have in this effect, choose one of the following capabilities: • You can spend a hero point or use Luck on another character's behalf, with the normal benefits.",
      "perRank": 3,
      "flat": null,
      "extras": [
        {
          "name": "Area",
          "cost": "+1 cost per rank",
          "text": "Your Luck Control effect works equally on all targets in the affected area. You spend only one hero point, but the subjects are each affected individually. You must apply the same effect to all subjects at once."
        },
        {
          "name": "Luck",
          "cost": "Flat +1 point per rank of Luck",
          "text": "Each rank in this extra gives you the benefit of a rank in the Luck advantage (see Luck in the Advantages chapter). It is subject to the same limits as the Luck advantage set by the GM."
        },
        {
          "name": "Selective",
          "cost": "+1 cost per rank",
          "text": "This extra, applied to Area Luck Control, allows you to choose who in the area is or is not affected by it."
        }
      ],
      "flaws": [
        {
          "name": "Ranged",
          "cost": "−1 cost per rank",
          "text": "Luck Control normally requires no attack check; if Ranged, it does."
        },
        {
          "name": "Resistible",
          "cost": "−1 cost per rank",
          "text": "Targets of your Luck Control get a resistance check–usually Dodge or Will–to avoid its effects."
        },
        {
          "name": "Side Effect",
          "cost": "−1 or −2 cost per rank",
          "text": "As a particular side effect of Luck Control, if your effort to alter luck fails, you suffer a setback without earning a hero point. Effectively the GM gains a \"free\" complication against you."
        }
      ]
    },
    {
      "name": "Magic",
      "kind": "sample",
      "type": "Attack",
      "action": "Standard",
      "range": "Ranged",
      "duration": "Instant",
      "resist": "Toughness",
      "cost": "2 per rank",
      "text": "You are a sorcerer, witch, or wizard, able to cast a variety of magical spells. Your basic default effect is a Blast of eldritch force, able to inflict Ranged Damage (see the Blast power, previously).",
      "effect": "Ranged Damage",
      "perRank": 2,
      "flat": null
    },
    {
      "name": "Mental Blast",
      "kind": "sample",
      "type": "Attack",
      "action": "Standard",
      "range": "Perception",
      "duration": "Instant",
      "resist": "Will",
      "cost": "4 per rank",
      "text": "4 points per rank You can strike targets' minds with \"mental force,\" inflicting Damage resisted by the target's Will rather than Toughness, but having no effect on targets immune to effects resisted by Will, such as inanimate objects. Mental Blasts are often, but not always, Subtle as well, which costs a flat 1 point.",
      "effect": "Perception Ranged Damage, Resisted by Will",
      "perRank": 4,
      "flat": null
    },
    {
      "name": "Mimic",
      "kind": "sample",
      "type": "General",
      "action": "Move",
      "range": "Personal",
      "duration": "Sustained",
      "resist": null,
      "cost": "8 per rank",
      "text": "You can duplicate the traits of another character you can perceive, requiring a move action to scan them. You gain (Mimic rank x 5) power points worth of traits the target has, up to a maximum of the target's rank, and limited by the total power points you can Mimic. If you can only mimic some traits, apply the Limited flaw to this power. Some Mimics are Limited to only copying subjects they can touch, requiring a successful close attack check to touch an unwilling subject. Others do not mimic other people but instead mimic the traits of animals (substituting the \"animal\" descriptor for \"another character\").",
      "effect": "Variable, Move Action",
      "perRank": 8,
      "flat": null
    },
    {
      "name": "Mind Control",
      "kind": "sample",
      "type": "Attack",
      "action": "Standard",
      "range": "Perception",
      "duration": "Instant",
      "resist": "Will",
      "cost": "4 per rank",
      "text": "You can impose your will on others, forcing them to obey your commands. Targets failing a Will resistance check against your effect DC first become dazed, then compelled, as they try to fight off your influence.",
      "effect": "Perception Ranged, Cumulative Affliction, Resisted by Will",
      "perRank": 4,
      "flat": null,
      "flaws": [
        {
          "name": "Close",
          "cost": "−1 cost per rank",
          "text": "Applied to Ranged Mind Reading, Close Mind Reading requires a close attack check to touch an unwilling target and physical contact throughout the effect's duration; breaking contact ends the effect."
        },
        {
          "name": "Feedback",
          "cost": "−1 cost per rank",
          "text": "You suffer Feedback if a subject you are reading is harmed, using your Mind Reading rank as the resistance check bonus against the damage. Additionally, you may suffer Feedback at the GM's discretion from reading or experiencing particularly traumatic or emotionally-charged thoughts of memories from the subject."
        },
        {
          "name": "Limited by Language",
          "cost": "−1 cost per rank",
          "text": "You can only understand the subject's thoughts or memories if you share a common language."
        },
        {
          "name": "Limited to Emotions",
          "cost": "−1 cost per rank",
          "text": "You can only read or probe for emotions and emotional associations, not coherent thoughts or memories."
        },
        {
          "name": "Limited to Sensory Link",
          "cost": "−1 cost per rank",
          "text": "If you have the Sensory Link extra and this flaw, you can only tap into a subject's senses, you cannot read their thoughts or memories."
        },
        {
          "name": "Limited to Surface Thoughts",
          "cost": "−1 cost per rank",
          "text": "You can only read surface thoughts and cannot achieve higher degrees of contact."
        },
        {
          "name": "Ranged",
          "cost": "−1 cost per rank",
          "text": "Ranged Mind Reading requires a ranged attack check in addition to the effect's normal resistance check."
        },
        {
          "name": "Sense-Dependent",
          "cost": "−1 cost per rank",
          "text": "Your Mind Reading is dependent on a sense other than just having to accurately sense the target, such as needing to see his expressions (Sight-Dependent), hear him speak (Hearing-Dependent), smell his changes in biochemistry (Scent-Dependent), and so forth. Alternately, it may be dependent on first being in Mental Communication with the target (see Communication)."
        }
      ]
    },
    {
      "name": "Mind Reading",
      "kind": "effect",
      "type": "Sensory",
      "action": "Standard",
      "range": "Perception",
      "duration": "Sustained",
      "resist": "Will",
      "cost": "2 per rank",
      "text": "You can read another character's mind. To use Mind Reading, make an opposed effect check against the result of the target's Will check.",
      "perRank": 2,
      "flat": null,
      "extras": [
        {
          "name": "Cumulative",
          "cost": "+1 cost per rank",
          "text": "Your Mind Reading adds any further degrees of success to the existing degree on the target, rather than using just the result of the new opposed check. For example, if you have one degree of contact and make another Mind Reading check, getting one degree, you now have two degrees of contact."
        },
        {
          "name": "Effortless",
          "cost": "+1 cost per rank",
          "text": "Trying again after two or more degrees of failure does not require extra effort for you. You can retry a Mind Reading attempt an unlimited number of times."
        },
        {
          "name": "Sensory Link",
          "cost": "+1 cost per rank",
          "text": "You can \"tap into\" the senses of your subjects, perceiving what they perceive like a Remote Sensing effect (see Remote Sensing) so long as you have at least one degree of contact. Your own senses are inactive while you are using your sensory link and you can only perceive through the senses of one subject at a time."
        }
      ]
    },
    {
      "name": "Morph",
      "kind": "effect",
      "type": "General",
      "action": "Free",
      "range": "Personal",
      "duration": "Sustained",
      "resist": null,
      "cost": "5 per rank",
      "text": "You can alter your appearance. Your traits do not change; your new form is merely a cosmetic change. You gain a +20 bonus to Deception checks to disguise yourself as the form you assume (see the Disguise guidelines for Deception).",
      "perRank": 5,
      "flat": null,
      "extras": [
        {
          "name": "Attack",
          "cost": "+0 cost per rank",
          "text": "A Morph Attack imposes a different appearance on the target creature. Unlike an Affliction that imposes the transformed condition, a Morph Attack is entirely cosmetic: you can't change the target's traits other than appearance."
        },
        {
          "name": "Metamorph",
          "cost": "Flat +1 point per rank of Metamorph",
          "text": "Morph only changes your appearance; you still have all the traits of your normal form. This modifier allows you to have an alternate set of traits, essentially a complete alternate character you change into, one set of traits per rank in Metamorph. You can switch between sets of traits at will, once per round, as a free action. Your other form(s) must have the same point total as you and are subject to the same power level limits. They must also have traits suitable to your Morph effect. For example, if you can only Morph into humanoid forms, then your alternate forms all have to be humanoid."
        }
      ],
      "flaws": [
        {
          "name": "Resistible",
          "cost": "−1 cost per rank",
          "text": "A Morph effect Resistible by Will is most likely a mental illusion of some sort. Observers who succeed on the Will resistance check see you as you truly are rather than in your Morph guise. This is in addition to the usual Perception check to penetrate your disguise. If you have the Metamorph extra, then targets that resist your effect treat you as if you had your normal traits, and not those granted by your Metamorph form."
        }
      ]
    },
    {
      "name": "Move Object",
      "kind": "effect",
      "type": "Control",
      "action": "Standard",
      "range": "Ranged",
      "duration": "Sustained",
      "resist": "Strength",
      "cost": "2 per rank",
      "text": "You can move objects at a distance without touching them. Move Object has no action/reaction; a moving object cannot drag the character \"holding on\" to it, for example.",
      "perRank": 2,
      "flat": null,
      "extras": [
        {
          "name": "Continuous",
          "cost": "+1 cost per rank",
          "text": "Move Move Object generally cannot have a continuous duration, since it is an active effect and requires at least a modicum of attention to maintain. The GM may allow Continuous Move Object as a variation that is not disrupted when you are unable to maintain it, but that still requires your conscious attention to do anything other than have the affected object hang in midair. There's no change in the cost of the extra, this is just a limitation of the Move Object effect."
        },
        {
          "name": "Damaging",
          "cost": "+1 cost per rank",
          "text": "Your effect can inflict damage, like an application of normal Strength with damage equal to its rank. This includes damaging targets in grabs and making ranged \"strike\" attacks."
        },
        {
          "name": "Perception",
          "cost": "+1 cost per rank",
          "text": "Perception Ranged Move Object can affect any object you can accurately perceive, with no need for an attack check."
        },
        {
          "name": "Precise",
          "cost": "Flat +1 point",
          "text": "Move Object with this modifier can be used for tasks involving fine manipulation."
        },
        {
          "name": "Subtle",
          "cost": "Flat +1 point per rank",
          "text": "The default version of Move Object involves some noticeable manifestation like a \"tractor beam,\" a glow around your head or hands (along with a corresponding glow around the affected object), big glowing hands, blazing \"energy talons,\" a lasso, whip, or the like. Apply the Subtle modifier for a less noticeable Move Object effect, such as invisible \"psychokinesis\" (which is generally also Perception Range)."
        }
      ],
      "flaws": [
        {
          "name": "Close",
          "cost": "−1 cost per rank",
          "text": "Since Move Object works on things at a distance by definition, it cannot generally be reduced to close ranged. At the GM's discretion, a Close Ranged Move Object effect may represent \"tactile telekinesis\" or a supernatural influence over objects you are able to touch, but such things are usually better represented by the Enhanced Strength effect."
        },
        {
          "name": "Concentration",
          "cost": "−1 cost per rank",
          "text": "Concentration Move Object requires more attention to maintain. You cannot concentrate to increase your lifting capacity or to grab or move another object while you are still \"holding\" your first."
        },
        {
          "name": "Limited Direction",
          "cost": "−1 cost per rank",
          "text": "You can only move objects in a particular direction or path, such as only up and down (towards and away from the ground), only directly towards or away from you (attraction and repulsion), and so forth. This is useful for \"gravitic\" or \"magnetic\" versions of the effect."
        },
        {
          "name": "Limited Material",
          "cost": "−2 cost per rank",
          "text": "You can only move a particular type of object or material, such as only metals, plants, rock, water, and so forth. −1 cost per rank (The GM may allow a −2 cost per rank flaw for a particularly limited type of material, such as only precious metals, leaves, sand, or petroleum)."
        }
      ]
    },
    {
      "name": "Movement",
      "kind": "effect",
      "type": "Movement",
      "action": "Free",
      "range": "Personal",
      "duration": "Sustained",
      "resist": null,
      "cost": "2 per rank",
      "text": "You have a special form of movement. For each rank in this effect, choose one of the following options (see the table).",
      "perRank": 2,
      "flat": null,
      "options": [
        {
          "name": "Dimension Travel",
          "rank": "1-3",
          "text": "You can move instantly from one dimension to another as a move action. For 1 rank, you can move between your home dimension and one other. For 2 ranks you can move between any of a related group of dimensions (mystical dimensions, alien dimensions, etc). For 3 ranks you can travel to any dimension. You can carry up to 50 lbs. (mass rank 0) of additional material with you when you move. If you apply the Increased Mass modifier, you can carry additional mass up to your modifier rank."
        },
        {
          "name": "Environmental Adaptation",
          "rank": "1",
          "text": "You're adapted to a particular environment, such as underwater, zero gravity, and so forth (see Environmental Hazards, pages 185-187, for details). You suffer none of the normal unfavorable circumstance or movement penalties associated with that environment, moving and acting normally. You are still affected by environmental hazards like suffocation, exposure, and so forth. You need the Immunity effect to ignore such things."
        },
        {
          "name": "Permeate",
          "rank": "1-3",
          "text": "You can pass through solid objects as if they weren't there. For 1 rank, you can move at speed rank −2 through any physical object. For 2 ranks, you can move at speed rank −1 and for 3 ranks, you move at your normal speed through any obstacles. You cannot breathe while completely inside a solid object, so you either need Immunity to Suffocation or have to hold your breath. You may also need Penetrates Concealment Senses to know where you're going, since you cannot see inside solid objects, either. Permeate is often Limited to a particular substance like earth, ice, or metal, for example."
        },
        {
          "name": "Safe Fall",
          "rank": "1",
          "text": "So long as you are capable of action, you can fall any distance without harm. You can also stop your fall at any point along a distance so long as there is a handhold or projection for you to grab (such as a ledge, flagpole, branch, etc.). If you have the Wall-crawling power (later in Movement), any surface you can climb provides you with a handhold. Safe Fall may be Limited to only when you are near a surface (such as the side of a building); you're assumed to be using the surface to help slow your fall."
        },
        {
          "name": "Slithering",
          "rank": "1",
          "text": "You can move while prone at your normal ground speed. You suffer no circumstance penalty for making attacks while prone."
        },
        {
          "name": "Space Travel",
          "rank": "1-3",
          "text": "You can travel faster than the speed of light through the vacuum of space (but not in a planetary atmosphere). At rank 1 you can travel to other planets in a solar system. At rank 2, you can travel to other star systems, while at rank 3, you can visit distant star systems, perhaps even other galaxies! This effect does not provide protection from the rigors of outer space (for that, see the Immunity effect in this chapter)."
        },
        {
          "name": "Sure-Footed",
          "rank": "1",
          "text": "You're better able to deal with obstacles and obstructions to movement. Reduce the speed penalty for moving through or around such obstacles by 1 for each rank of this effect. If you reduce the speed penalty to 0 or less, you are unaffected by that obstacle and move at full normal speed."
        },
        {
          "name": "Swinging",
          "rank": "1",
          "text": "You can swing through the air at your normal ground speed rank, using a swing-line you provide or available lines and projections (tree limbs, flagpoles, vines, telephone- and power-lines, etc.)."
        },
        {
          "name": "Time Travel",
          "rank": "1-3",
          "text": "You can move through time! For 1 rank, you can move between the present and another fixed point in time (such as 100 years into the past, or 1,000 years into the future). For 2 ranks you can move to any point in the past or any point in the future (but not both). For 3 ranks, you can travel to any point in time. Reaching alternate timelines or parallel worlds requires at least 2 ranks of Dimension-Travel. You can carry up to 50 lbs. (mass rank 0) of additional material with you when you time-travel. If you apply the Increased Mass modifier, you can carry additional mass up to your modifier rank."
        },
        {
          "name": "Trackless",
          "rank": "1",
          "text": "You leave no trail and cannot be tracked using visual senses (although you can still be tracked using scent or other means). You can walk across the surface of soft sand or snow without leaving tracks and you have total concealment from tremorsense (see Concealment, page 244). Each additional rank renders you trackless to another sense type."
        },
        {
          "name": "Wall-Crawling",
          "rank": "1",
          "text": "You can climb walls and ceilings at your ground speed rank −1 with no chance of falling and no need for an Athletics check. You are still vulnerable while climbing, however. An additional rank of this effect means you climb at your full speed rank and are not vulnerable while climbing."
        },
        {
          "name": "Water-Walking",
          "rank": "1-2",
          "text": "You can stand or move at your normal ground speed on the surface of water, quicksand, and other liquids without sinking. If you fall prone for any reason, you sink into the liquid normally. With 2 ranks of this effect, you can also lie prone on a liquid surface without sinking; you only sink if you choose to."
        }
      ]
    },
    {
      "name": "Nullify",
      "kind": "effect",
      "type": "Attack",
      "action": "Standard",
      "range": "Ranged",
      "duration": "Instant",
      "resist": "Rank/Will",
      "cost": "1 per rank",
      "text": "Nullify can counter particular effects of a particular descriptor, such as fire effects, magical effects, mental effects, and so forth (see Countering Effects, at the start of this chapter). You can counter one effect of your chosen descriptor per use of Nullify. You can't nullify innate effects (see the Innate modifier description). Make a ranged attack check to hit the target. Then make an opposed check of your Nullify rank and the targeted effect's rank or the target's Will defense, whichever is higher. If you are targeting the subject of an effect rather than the effect's user, make an opposed check of Nullify rank vs. effect rank.",
      "perRank": 1,
      "flat": null,
      "extras": [
        {
          "name": "Affects Insubstantial",
          "cost": "Not needed",
          "text": "Nullify does not require this modifier to affect insubstantial targets, or the Insubstantial effect itself. You can attempt to nullify the effects of insubstantial targets normally."
        },
        {
          "name": "Alternate Resistance",
          "cost": "+0 cost per rank",
          "text": "Nullify may require a Fortitude rather than a Will check to represent an effect resisted by health and stamina rather than strength of will."
        },
        {
          "name": "Area",
          "cost": "+1 cost per rank",
          "text": "An Area Nullify effect works on all targets in the area. Make a single power check and compare the result against the opposed checks of the targets. Targets lacking effects you can nullify are, naturally, unaffected. If your Area Nullify has a duration longer than instant, choose whether or not the effect remains in the chosen area (affecting anyone entering or leaving it) or moves with the targets hit with the initial effect. There is no difference in cost, but to be able to do both, take one Area Nullify as an Alternate Effect of the other."
        },
        {
          "name": "Broad",
          "cost": "+1 cost per rank",
          "text": "Broad Nullify can counter effects of a particularly broad descriptor like magical, mutant, or technological effects. This modifier is available only with the Gamemaster's permission and may depend on the effects available in the series."
        },
        {
          "name": "Concentration",
          "cost": "+1 cost per rank",
          "text": "Any countered effect is suppressed and cannot be re-activated while you concentrate. The user of the countered effect may use extra effort to gain another opposed Nullify check. If successful, the effect can be reactivated."
        },
        {
          "name": "Simultaneous",
          "cost": "+1 cost per rank",
          "text": "Simultaneous Nullify can counter all effects of a particular descriptor (such as fire or magic) at once."
        },
        {
          "name": "Effortless",
          "cost": "+1 cost per rank",
          "text": "Trying again after two or more degrees of failure does not require extra effort for you. You can retry a Nullify attempt an unlimited number of times."
        },
        {
          "name": "Precise",
          "cost": "Flat +1 point",
          "text": "If you can Nullify multiple effects, this modifier allows you to choose which are nullified and which are not."
        },
        {
          "name": "Randomize",
          "cost": "+0 cost per rank",
          "text": "Rather than being countered, the effect(s) targeted by your Nullify acquire the Uncontrolled flaw and go out of control (as dictated by the GM)."
        },
        {
          "name": "Selective",
          "cost": "+1 cost per rank",
          "text": "If you have an Area Nullify effect, this extra allows you to choose who in the area is affected, nullifying some targets and not others."
        },
        {
          "name": "Sustained",
          "cost": "+1 cost per rank",
          "text": "If this modifier is applied to Concentration Nullify, keeping the countered effect(s) suppressed is only a free action for you each turn."
        }
      ],
      "flaws": [
        {
          "name": "Side Effect",
          "cost": "−1 cost per rank",
          "text": "If you fail to nullify an effect, you might suffer some kind of \"backlash\" or similar side effect."
        }
      ]
    },
    {
      "name": "Power-Lifting",
      "kind": "sample",
      "type": "General",
      "action": "Free",
      "range": "Personal",
      "duration": "Sustained",
      "resist": null,
      "cost": "1 per rank",
      "text": "per rank Your lifting and carrying capacity is out of proportion with the rest of your Strength. Each rank in this power gives you +1 to your Strength rank for determining how much weight you can lift and carry, but does not increase your Strength damage or other effects of your Strength rank.",
      "effect": "Enhanced Strength, Limited to Lifting",
      "perRank": 1,
      "flat": null
    },
    {
      "name": "Protection",
      "kind": "effect",
      "type": "Defense",
      "action": "None",
      "range": "Personal",
      "duration": "Permanent",
      "resist": null,
      "cost": "1 per rank",
      "text": "Protection shields you against damage, giving you +1 to your Toughness defense per rank. So Protection 4 gives you +4 Toughness.",
      "perRank": 1,
      "flat": null,
      "flaws": [
        {
          "name": "Sustained",
          "cost": "+0 cost per rank",
          "text": "Your Protection is a sustained effect, rather than permanent. The effect can be turned on and off and can be improved using extra effort, including using it to perform stunts (see Extra Effort). Sustained Protection might be a power like a personal force field, or the ability to consciously harden your skin and turn it into armor."
        }
      ]
    },
    {
      "name": "Quickness",
      "kind": "effect",
      "type": "General",
      "action": "Free",
      "range": "Personal",
      "duration": "Sustained",
      "resist": null,
      "cost": "1 per rank",
      "text": "You can perform routine tasks--anything that can be done as a routine check (see Routine Checks in The Basics chapter)--fast, perhaps very fast. Subtract your effect rank from the normal time rank to perform a task to determine how long it takes you.",
      "perRank": 1,
      "flat": null,
      "flaws": [
        {
          "name": "Limited to One Type",
          "cost": "−1 cost per rank",
          "text": "Your Quickness applies to only physical or mental tasks, not both."
        },
        {
          "name": "Limited to One Task",
          "cost": "−2 cost per rank",
          "text": "Your Quickness applies to only one particular task, such as reading, mathematical calculations, and so forth."
        }
      ]
    },
    {
      "name": "Regeneration",
      "kind": "effect",
      "type": "Defense",
      "action": "None",
      "range": "Personal",
      "duration": "Permanent",
      "resist": null,
      "cost": "1 per rank",
      "text": "You recover quickly from damage. Remove penalties to your Toughness checks due to damage equal to your Regeneration rank each minute.",
      "perRank": 1,
      "flat": null,
      "extras": [
        {
          "name": "Persistent",
          "cost": "+1 cost per rank",
          "text": "You can regenerate even Incurable damage conditions (see the Incurable modifier)."
        }
      ],
      "flaws": [
        {
          "name": "Source",
          "cost": "−1 cost per rank",
          "text": "Your Regeneration only works when you have access to a particular source to replenish yourself, such as blood, electricity, sand, scrap metal, sunlight, and so forth."
        }
      ]
    },
    {
      "name": "Remote Sensing",
      "kind": "effect",
      "type": "Sensory",
      "action": "Free",
      "range": "Rank",
      "duration": "Sustained",
      "resist": null,
      "cost": "1-5 per rank",
      "text": "You can displace one or more of your senses over a distance, perceiving as if you were at that location, up to 60 feet away. Each additional rank increases your range one distance rank, so rank 2 is 120 feet, rank 3 is 250 feet, and so on.",
      "perRank": 5,
      "flat": null,
      "extras": [
        {
          "name": "Dimensional",
          "cost": "Flat +1 point per rank of Dimensional",
          "text": "This modifier allows you to extend your Remote Sensing into other dimensions with range proximate to your location in that dimension. One rank of Dimensional allows you to sense into a single other dimension, two for a group of related dimensions, and three for any dimension in the setting suitable to your Remote Sensing descriptors. Dimensional Remote Sensing for an accurate sense is especially useful for targeting other Dimension effects."
        },
        {
          "name": "No Conduit",
          "cost": "+1 cost per rank",
          "text": "Sensory effects targeted where you have displaced your senses do not affect you, but neither can you use perception ranged effects via your Remote Sensing. Despite the built-in limitation, this is an extra, since it allows you to use your Remote Sensing to observe subjects in relative safety."
        },
        {
          "name": "Simultaneous",
          "cost": "+1 cost per rank",
          "text": "You can use both Remote Sensing and your normal senses at the same time, perceiving two locales like \"translucent\" overlays of each other. This means you're more capable of taking physical action while also using your Remote Sensing, although the effect still requires its normal duration to maintain. You are not vulnerable while using your Remote Sensing."
        },
        {
          "name": "Subtle",
          "cost": "Flat +1 point per rank of Subtle",
          "text": "Remote Sensing already has a degree of subtlety. Applying 1 rank of Subtle to Remote Sensing increases the DC to notice the effect to 20 + rank or makes it noticeable only to a particular unusual sense (with the usual DC 10 + rank perception check). Subtle 2 makes Remote Sensing completely unnoticeable, as usual."
        }
      ],
      "flaws": [
        {
          "name": "Feedback",
          "cost": "−1 cost per rank",
          "text": "With this flaw, damaging attacks directed at where you displaced your senses can affect you. Your sensory-point is considered to have partial cover from attacks and you use your Remote Sensing rank as your Toughness defense against any successful attack. The feedback may be psychosomatic in nature or due to some sort of disruption caused by an assault on the point where you have redirected your senses. Note that sensory effects already work on you via Remote Sensing and this flaw doesn't apply to them."
        },
        {
          "name": "Medium",
          "cost": "−1 cost per rank",
          "text": "You require a medium for your Remote Sensing, such as shadows, flames, mirrors, open water, television screens, and so forth. You can only perceive locations where your chosen medium exists."
        },
        {
          "name": "Noticeable",
          "cost": "Flat −1 point",
          "text": "Remote Sensing with this flaw has an easily noticeable display, like a glowing set of eyes or a phantom image of your face, head, or body at the location you are observing. This manifestation cannot be used for communication, however (for that, take the Communication effect)."
        },
        {
          "name": "Sense-Dependent",
          "cost": "Not applicable",
          "text": "Remote Sensing is already Sense-Dependent and cannot apply this flaw. Another effect might potentially have the flaw Remote-Sensing Dependent, such as an Affliction that targets only remote viewers observing a target or an area as a means of blocking or deterring them."
        }
      ]
    },
    {
      "name": "Senses",
      "kind": "effect",
      "type": "Sensory",
      "action": "None",
      "range": "Personal",
      "duration": "Permanent",
      "resist": null,
      "cost": "1 per rank",
      "text": "One or more of your senses are improved, or you have additional sensory abilities beyond the normal five senses. Allocate ranks in Senses to the following effects.",
      "perRank": 1,
      "flat": null,
      "extras": [
        {
          "name": "Affects Others",
          "cost": "+0 or +1 cost per rank",
          "text": "You can grant the benefits of one or more Senses to another character. Apply Affects Others only to the ranks of the chosen sense(s)."
        },
        {
          "name": "Area",
          "cost": "+1 cost per rank",
          "text": "The Area modifier only applies to Senses that Affect Others, and only to extend their benefits to everyone in an area. Apply the Selective modifier for the ability to choose who in the area does and does not benefit from the Senses. To affect the area of a sense itself, use the Extended and Radius traits of the Senses effect."
        },
        {
          "name": "Dimensional",
          "cost": "Flat +1 point per rank",
          "text": "This modifier allows you to extend your senses into other dimensions. It's assumed to apply to all your senses, allowing you to sense your proximate location in the other dimension(s). For a more extended range, use Remote Sensing with this modifier."
        },
        {
          "name": "Innate",
          "cost": "Flat +1 point",
          "text": "Senses, particularly those of aliens or constructs like robots, may be Innate, although this does not prevent sensory effects like Concealment or Dazzle from disabling them."
        },
        {
          "name": "Ranged",
          "cost": "+1 or +2 cost per rank",
          "text": "Likewise, the Ranged extra only applies to Senses that Affect Others, extending the distance at which you can grant their benefits. To extend the range of a sense itself, use the Extended, Radius, and Ranged options of the Senses effect."
        }
      ],
      "flaws": [
        {
          "name": "Limited",
          "cost": "−1 cost per rank",
          "text": "Some Senses may be Limited to only sensing certain things or only under certain circumstances. As usual, the sense must lose about half its utility to qualify for this flaw, less than that is more likely a particular descriptor associated with the sense and may constitute a complication at the GM's discretion when it comes up in play."
        },
        {
          "name": "Noticeable",
          "cost": "Flat −1 point",
          "text": "Senses with this flaw are particularly noticeable in some way: your eyes may glow, for example, or you may emit a noticeable sound, vibration, energy, or the like for use as a sensor."
        },
        {
          "name": "Unreliable",
          "cost": "−1 cost per rank",
          "text": "Some Senses may be unreliable; the GM makes checks for reliability when the sense is used. Two variations of this flaw may apply: in the first, the Senses effect is unreliable, when it doesn't work, the character perceives nothing with that sense. In the second, the character's perceptions are unreliable, the sense appears to work, but the character gets the wrong information. For this reason, the GM should make all reliability checks for Senses in secret, just informing the player of what the character does (or does not) notice."
        }
      ],
      "options": [
        {
          "name": "Accurate",
          "rank": "2 or 4",
          "text": "An accurate sense can pinpoint something's exact location. You can use an accurate sense to target something in combat. Visual and tactile senses are normally accurate for humans. Cost is 2 ranks for one sense, 4 for an entire sense type."
        },
        {
          "name": "Acute",
          "rank": "1-2",
          "text": "You can sense fine details about anything you can detect with a particular sense, allowing you to distinguish between and identify different subjects. Visual and auditory senses are normally acute for humans. Cost is 1 rank for one sense, 2 for an entire sense type."
        },
        {
          "name": "Analytical",
          "rank": "1-2",
          "text": "Beyond even acute, you can perceive specific details about anything you can detect with an analytical sense, such as chemical composition, exact dimensions or mass, frequency of sounds and energy wavelengths, and so forth. You can only apply this effect to an acute sense. Normal senses are not analytical. Cost is 1 rank for one sense, 2 for an entire sense type."
        },
        {
          "name": "Awareness",
          "rank": "1",
          "text": "You can sense the use of effects of a particular descriptor with a successful Perception check (DC 10, with −1 to your check per 10 feet range). Examples include Cosmic Awareness, Divine Awareness, Magical Awareness, Mental Awareness, and so forth. You can apply other Sense effects to your Awareness to modify it. Choose the sense type for your Awareness; it is often a mental sense, but doesn't have to be. Awareness counts as an \"exotic sense\" for noticing effects with the first rank of the Subtle modifier (see Subtle under Extras for details)."
        },
        {
          "name": "Communication Link",
          "rank": "1",
          "text": "You have a link with a particular individual, chosen when you acquire this option, who must also have this ability. The two of you can communicate over any distance like a use of the Communication effect. Choose a sense type as a communication medium when you select this option; mental is common for psychic or empathic links. If you apply the Dimensional modifier to your Communication Link, it extends to other dimensions as well (see Dimensional under Power Modifiers for details)."
        },
        {
          "name": "Counters Concealment",
          "rank": "2",
          "text": "A sense type with this trait ignores the Concealment effect of a particular descriptor; you sense the subject of the effect normally, as if the Concealment wasn't even there. So if you have vision that Counters Invisibility, for example, then invisible beings are visible to you. For 5 ranks, the sense type ignores all Concealment effects, regardless of descriptor. Concealed subjects seem slightly \"off\" to you, enough to know they are concealed to others. This trait does not affect concealment provided by opaque objects, for that, see Penetrates Concealment."
        },
        {
          "name": "Counters Illusion",
          "rank": "2",
          "text": "A sense type with this trait ignores the Illusion effect; you automatically succeed on your resistance check against the illusion if it affects your sense type, realizing that it isn't real."
        },
        {
          "name": "Danger Sense",
          "rank": "1",
          "text": "When you would normally be surprised in combat, make a Perception check (DC 10): One degree of success means you're not surprised, but can't act during the surprise round (so you don't suffer any conditions of being surprised), while two or more degrees of success means you are not surprised and may act during the surprise round (if any). Failure means you are surprised (although, if you have Uncanny Dodge, you are not vulnerable). The GM may raise the DC of the Danger Sense check in some circumstances. Choose a sense type for your Danger Sense. Sensory effects targeting that sense also affect your Danger Sense ability and may \"blind\" it."
        },
        {
          "name": "Darkvision",
          "rank": "2",
          "text": "You can see in complete darkness as if it were normal daylight; darkness provides no concealment to your vision. This is essentially the same as Counters Concealment (Darkness)."
        },
        {
          "name": "Detect",
          "rank": "1-2",
          "text": "You can sense a particular item or effect by touch with a Perception check. Detect has no range and only indicates the presence or absence of something (being neither acute nor accurate). Choose what sense type your Detect falls under (often mental). For 2 ranks you can detect things at range (with the normal −1 per 10 feet modifier to your Perception check)."
        },
        {
          "name": "Direction Sense",
          "rank": "1",
          "text": "You always know what direction north lies in and can retrace your steps through any place you've been."
        },
        {
          "name": "Distance Sense",
          "rank": "1",
          "text": "You can accurately and automatically judge distances."
        },
        {
          "name": "Extended",
          "rank": "1",
          "text": "You have a sense that operates at greater than normal range. Your range with the sense–the distance used to determine penalties to your Perception check–is increased by a factor of 10. Each additional time you apply this option, your range increases by an additional factor of 10, so 1 rank means you have a −1 to Perception checks per 100 feet, 2 ranks makes it −1 per 1,000 feet, and so on. An extended sense may be limited by conditions like the horizon and physical barriers between you and the subject, unless it also Penetrates Concealment."
        },
        {
          "name": "Infravision",
          "rank": "1",
          "text": "You can see in the infrared portion of the spectrum, allowing you to see heat patterns. Darkness does not provide concealment for objects differing in temperature from their surroundings. If you have the Track effect, you can track warm creatures by the faint heat trails they leave behind. The Gamemaster is the final judge on how long the trail remains visible."
        },
        {
          "name": "Low-Light Vision",
          "rank": "1",
          "text": "You ignore circumstance penalties to visual Perception checks for poor lighting, so long as it is not completely dark."
        },
        {
          "name": "Microscopic Vision",
          "rank": "1-4",
          "text": "You can view extremely small things. You can make Perception checks to see tiny things nearby. Cost is 1 rank for dust-sized objects, 2 ranks for cellular-sized, 3 ranks for DNA and complex molecules, 4 ranks for atomic-sized. The GM may require an Expertise skill check to understand and interpret what you see."
        },
        {
          "name": "Penetrates Concealment",
          "rank": "4",
          "text": "A sense with this trait is unaffected by concealment from obstacles (rather than Concealment effects). So vision that Penetrates Concealment sees right through opaque objects, for example, and hearing that Penetrates Concealment is unaffected by sound-proofing or intervening materials, and so forth."
        },
        {
          "name": "Postcognition",
          "rank": "4",
          "text": "Your senses extend into the past, allowing you to perceive events that took place previously. You can make Perception checks to pick up on past information in an area or from a subject. The Gamemaster sets the DC for these checks based on how obscure and distant in the past the information is, from DC 15 (for a vague vision that may or may not be accurate) to DC 30 (for near complete knowledge of a particular past event as if you were actually present). Your normal (present-day) senses don't work while you're using Postcognition; your awareness is focused on the past. Your postcognitive visions last for as long as you concentrate."
        },
        {
          "name": "Precognition",
          "rank": "4",
          "text": "Your senses extend into the future, allowing you to perceive events that may happen. Your precognitive visions represent possible futures. If circumstances change, then the vision may not come to pass. When you use this ability, the Gamemaster chooses what information to impart. Your visions may be obscure and cryptic, open to interpretation. The Gamemaster may require appropriate Perception skill checks for you to pick up on particularly detailed information, with a DC ranging from 15 to 30 or more. The GM can also activate your Precognition to impart specific information to you as an adventure hook or plot device."
        },
        {
          "name": "Radio",
          "rank": "1",
          "text": "You can \"hear\" radio frequencies including AM, FM, television, cellular, police bands, and so forth. This allows you to pick up on Radio Communication (see the Communication effect)."
        },
        {
          "name": "Radius",
          "rank": "1-2",
          "text": "You can make Perception checks with a radius sense for any point around you. Subjects behind you cannot use Stealth to hide from you without some other concealment. Auditory, olfactory, and tactile senses are normally radius for humans. Cost is 1 rank for use with one sense, 2 ranks for one sense type."
        },
        {
          "name": "Rapid",
          "rank": "1",
          "text": "You can read or take in information from a sense faster than normal: each rank increases your perception speed by a factor of 10 (x10, x100, etc.) with a single sense, double cost for an entire sense type. You can use rapid vision to speedread, pick up on rapid flickering between frames of a film, watch video replays in fast-forward speeds, and such, rapid hearing to listen to time-compressed audio \"blips,\" and so forth."
        },
        {
          "name": "Time Sense",
          "rank": "1",
          "text": "You always know what time it is and can time events as if you had an accurate stopwatch."
        },
        {
          "name": "Tracking",
          "rank": "1-2",
          "text": "You can follow trails and track using a particular sense. Basic DC to follow a trail is 10, modified by circumstances, as the GM sees fit. You move at your speed rank −1 while tracking. For 2 ranks, you can move at full normal speed while tracking."
        },
        {
          "name": "Ultra-Hearing",
          "rank": "1",
          "text": "You can hear very high and low frequency sounds, like dog whistles or ultrasonic signals, including those used by some remote controls."
        },
        {
          "name": "Ultravision",
          "rank": "1",
          "text": "You can see ultraviolet light, allowing you to see normally at night by the light of the stars or other UV light sources."
        }
      ]
    },
    {
      "name": "Shapeshift",
      "kind": "sample",
      "type": "General",
      "action": "Move",
      "range": "Personal",
      "duration": "Sustained",
      "resist": null,
      "cost": "8 per rank",
      "text": "per rank You can transform into different forms, gaining the physical traits (abilities, skills, advantages, and powers) of the assumed form. You gain (Shapeshift rank x 5) power points worth of traits.",
      "effect": "Variable (assumed forms), Move Action",
      "perRank": 8,
      "flat": null
    },
    {
      "name": "Shrinking",
      "kind": "effect",
      "type": "General",
      "action": "Free",
      "range": "Personal",
      "duration": "Sustained",
      "resist": null,
      "cost": "2 per rank",
      "text": "You can temporarily decrease your size, becoming smaller, harder to see – and hit – at the cost of losing Strength and speed. Every 4 ranks of Shrinking reduces your size rank by 1 (normal humans are size rank -2 by default) and each reduction in size rank subtracts 1 from your Strength and every two reductions in size rank subtract 1 from your ground speed rank. Add half your Shrinking rank (rounded down) to your active defenses. Add your Shrinking rank as a bonus to Stealth checks, since you are harder to spot, but apply half your rank (rounded down) as a penalty to Intimidation checks (hard to be imposing when you're tiny).",
      "perRank": 2,
      "flat": null,
      "extras": [
        {
          "name": "Atomic",
          "cost": "Flat +1 point",
          "text": "At Shrinking 20 (and size rank −7), you can shrink down to the molecular or even atomic level, allowing you to pass through solid objects by slipping between their atoms. It takes at least a full turn to do so, possibly longer for larger objects. You're effectively immune to damage and many effects at this scale, since you are essentially shifted out of the ordinary universe. The GM decides if a particular effect can reach you at the atomic level. If you have this extra, you might also acquire a Dimensional Travel effect allowing you to shift into a sub-atomic \"universe\" or similar realm."
        },
        {
          "name": "Normal Strength",
          "cost": "+1 cost per rank",
          "text": "You retain your full Strength, Speed, and Intimidation while shrunk."
        }
      ]
    },
    {
      "name": "Sleep",
      "kind": "sample",
      "type": "Attack",
      "action": "Standard",
      "range": "Ranged",
      "duration": "Instant",
      "resist": "Fortitude",
      "cost": "2 per rank",
      "text": "2 points per rank You cause a the target to feel tremendous weariness. Targets failing the Fortitude resistance check against your effect DC become fatigued, then exhausted, and finally asleep as they succumb.",
      "effect": "Ranged Affliction, Resisted by Fortitude",
      "perRank": 2,
      "flat": null
    },
    {
      "name": "Snare",
      "kind": "sample",
      "type": "Attack",
      "action": "Standard",
      "range": "Ranged",
      "duration": "Instant",
      "resist": "Dodge",
      "cost": "3 per rank",
      "text": "You can restrain a target with bonds of ice, glue, webbing, bands of energy, and so forth (whatever suits your descriptors). The target makes a Dodge resistance check against your effect DC. One degree of failure leaves the target hindered and vulnerable, while two results in the target becoming defenseless and immobilized. There is no additional effect for three or more degrees of failure. The resistance check to break out of a Snare is based on Damage (including Strength Damage) or Sleight of Hand, either breaking the effect or slipping out of it. This is part of the power's Alternate Resistance, with no change in cost.",
      "effect": "Ranged, Cumulative Affliction, Extra Condition, Resisted by Dodge, Limited Degree",
      "perRank": 3,
      "flat": null
    },
    {
      "name": "Speed",
      "kind": "effect",
      "type": "Movement",
      "action": "Free",
      "range": "Personal",
      "duration": "Sustained",
      "resist": null,
      "cost": "1 per rank",
      "text": "You can move faster than normal. You have a ground speed rank equal to your effect rank. This also improves all forms of movement based on ground speed.",
      "perRank": 1,
      "flat": null
    },
    {
      "name": "Strike",
      "kind": "sample",
      "type": "Attack",
      "action": "Standard",
      "range": "Close",
      "duration": "Instant",
      "resist": "Toughness",
      "cost": "1 per rank",
      "text": "You inflict additional damage in close combat. Your Strike either substitutes for your Strength damage or adds to it, if it is Strength-based, see the Damage effect for details.",
      "effect": "Damage",
      "perRank": 1,
      "flat": null
    },
    {
      "name": "Suffocation",
      "kind": "sample",
      "type": "Attack",
      "action": "Standard",
      "range": "Ranged",
      "duration": "Instant",
      "resist": "Fortitude",
      "cost": "4 per rank",
      "text": "You render the target unable to breathe. Targets failing the Fortitude resistance check against your effect DC become dazed, stunned, and finally incapacitated, passing out from the lack of oxygen.",
      "effect": "Ranged, Progressive Affliction, Resisted by Fortitude",
      "perRank": 4,
      "flat": null
    },
    {
      "name": "Summon",
      "kind": "effect",
      "type": "Control",
      "action": "Standard",
      "range": "Close",
      "duration": "Sustained",
      "resist": null,
      "cost": "2 per rank",
      "text": "You can call upon another creature--a minion--to aid you. This creature is created as an independent character with (effect rank x 15) power points.",
      "perRank": 2,
      "flat": null,
      "extras": [
        {
          "name": "Active",
          "cost": "+1 cost per rank",
          "text": "Your minions are particularly independent and do not have the dazed condition, having a full set of actions each round."
        },
        {
          "name": "Controlled",
          "cost": "+1 cost per rank",
          "text": "Your minions all have the controlled condition (see Controlled in The Basics chapter). They have no free will of their own and are completely under your direction."
        },
        {
          "name": "Heroic",
          "cost": "+2 cost per rank",
          "text": "The creatures you summon are not subject to the minion rules, but treated like normal non-player characters. Additionally, they do not have the dazed condition and take a full set of actions each round. Do not apply the Active modifier to Heroic minions, as this modifier already includes it. Gamemasters should be particularly cautious about allowing this extra for Summon effects used by player characters, especially ones summoning more than one minion."
        },
        {
          "name": "Horde",
          "cost": "+1 cost per rank",
          "text": "If you have Multiple Minions (see following) you may take a standard action to summon any number of minions up to your maximum amount. You are vulnerable (see the Distracting flaw) until the start of your next turn when summoning a horde."
        },
        {
          "name": "Mental Link",
          "cost": "Flat +1 point",
          "text": "You have a mental link with your minions, allowing you to communicate with them and issue orders telepathically like the Communication Link effect (see the Senses effects in this chapter)."
        },
        {
          "name": "Multiple Minions",
          "cost": "+2 cost per rank",
          "text": "You can summon more than one minion. Each application of this extra doubles your total number of minions. So, for example, with Summon 6, you summon a single 90-point minion. With Multiple Minions 1, you can summon two 90-point minions, with Multiple Minions 2, four minions, and so forth. It requires a standard action to summon each minion unless you also have the Horde extra (see previous)."
        },
        {
          "name": "Sacrifice",
          "cost": "Flat +1 point",
          "text": "When you are hit with an effect requiring a resistance check, you can spend a hero point to shift it to one of your minions instead. The minion must be within range of the effect and a viable target. Needless to say, this is not a particularly heroic ability. In fact, the GM may wish to restrict it to villains or non-player characters (in which case a hero earns a hero point when a villain uses this extra to avoid an effect by sacrificing a minion)."
        },
        {
          "name": "Variable Type",
          "cost": "+1 or +2 cost per rank",
          "text": "Minions are normally identical in terms of traits, although they may differ cosmetically. With this modifier you can summon different minions of a general type (like elementals, birds, fish, etc.), or even a broad type (like animals, demons, humanoids, etc.). A general type costs +1 per rank, a broad type +2 per rank."
        }
      ],
      "flaws": [
        {
          "name": "Attitude",
          "cost": "−2 cost per rank",
          "text": "Your summoned minions are less than cooperative: indifferent or even unfriendly. You can use interaction skills and other effects to get your summoned minions to cooperate, but success is by no means assured! Indifferent: −1 cost per rank. Unfriendly:."
        },
        {
          "name": "Resistible",
          "cost": "−1 cost per rank",
          "text": "Your minions get an appropriate resistance check (typically Will) against (DC 10 + Summon rank) to avoid being summoned. If they successfully resist, you cannot attempt to summon them again in that scene without using extra effort."
        }
      ]
    },
    {
      "name": "Super-Speed",
      "kind": "sample",
      "effect": "Enhanced Initiative, Quickness, Speed",
      "cost": "3 points",
      "text": "per rank You are fast! Each rank of Super-Speed gives you the effects of Improved Initiative as an Enhanced Trait, Quickness, and Speed, with a ground speed rank equal to your power rank.",
      "perRank": null,
      "flat": 3
    },
    {
      "name": "Swimming",
      "kind": "effect",
      "type": "Movement",
      "action": "Free",
      "range": "Personal",
      "duration": "Sustained",
      "resist": null,
      "cost": "1 per rank",
      "text": "You can swim fast. You have a water speed equal to your Swimming rank ­2, subject to the usual rules for swimming (see the Athletics skill description for details).",
      "perRank": 1,
      "flat": null
    },
    {
      "name": "Teleport",
      "kind": "effect",
      "type": "Movement",
      "action": "Move",
      "range": "Rank",
      "duration": "Instant",
      "resist": null,
      "cost": "2 per rank",
      "text": "You can move instantly from place to place without crossing the distance in between. You can teleport yourself and up to 50 lbs.",
      "perRank": 2,
      "flat": null,
      "extras": [
        {
          "name": "Accurate",
          "cost": "+1 cost per rank",
          "text": "You don't need to know or accurately sense your destination to teleport there, just be able to generally describe it, such as \"inside the capitol building lobby\" or \"atop the Emerald Tower's roof.\" If the destination isn't in your Teleport range, nothing happens."
        },
        {
          "name": "Change Direction",
          "cost": "Flat +1 point",
          "text": "You can change your direction or orientation after a teleport."
        },
        {
          "name": "Change Velocity",
          "cost": "Flat +1 point",
          "text": "You can teleport \"at rest\" to your destination. Among other things, this means you can teleport out of a fall and suffer no damage."
        },
        {
          "name": "Easy",
          "cost": "+1 cost per rank",
          "text": "You are not dazed or vulnerable when making extended teleports (following)."
        },
        {
          "name": "Extended",
          "cost": "+1 cost per rank",
          "text": "You can take two move actions to make an extended teleport with a distance rank equal to your effect rank +8. You are dazed and vulnerable for one round after an extended teleport."
        },
        {
          "name": "Increased Mass",
          "cost": "Flat +1 point per rank",
          "text": "You can carry additional mass when you teleport equal to your rank in this extra. Flat +1 point per rank in Increased Mass."
        },
        {
          "name": "Portal",
          "cost": "+2 cost per rank",
          "text": "You open a portal or gateway between two points as a free action. The portal is five feet across. Anyone stepping through the portal (a move action) is transported. The portal remains open as long as you concentrate, taking a standard action each turn to maintain it."
        },
        {
          "name": "Turnabout",
          "cost": "Flat +1 point",
          "text": "You can teleport, take a standard action, and teleport back to your starting point in a single round, so long as the total distance moved doesn't exceed your Teleport range."
        }
      ],
      "flaws": [
        {
          "name": "Limited to Extended",
          "cost": "−1 cost per rank",
          "text": "You can only make extended teleports. You must have the Extended extra, and this flaw effectively makes it a +0 modifier."
        },
        {
          "name": "Medium",
          "cost": "−1 cost per rank",
          "text": "You require a medium for your teleportation, such as electrical or telephone wires, root structures, waterways, shadows, flames, mirrors, and so forth. You can only teleport from and to locations where your medium exists."
        }
      ]
    },
    {
      "name": "Transform",
      "kind": "effect",
      "type": "Control",
      "action": "Standard",
      "range": "Close",
      "duration": "Sustained",
      "resist": null,
      "cost": "2-5 per rank",
      "text": "You can change objects into other objects, altering their shape or material composition in the process. You must touch the chosen object, which requires a close attack check if the object is held or worn by another character.",
      "perRank": 5,
      "flat": null,
      "options": [
        {
          "name": "One into one",
          "rank": "2 per rank",
          "text": "Transform one thing or substance into one other thing or substance, such as metal into wood, iron into glass, or broken objects into repaired ones."
        },
        {
          "name": "Group into one, or one into group",
          "rank": "3 per rank",
          "text": "Transform a broad group of things into a single result (any metal into gold, for example) or a single target into any of a broad group (one type of metal, such as lead, into any other metal, water into other liquids, and so forth)."
        },
        {
          "name": "Group into group",
          "rank": "4 per rank",
          "text": "Transform a broad group of targets into one of a broad group of results (solids into other solids, for example)."
        },
        {
          "name": "Anything into anything",
          "rank": "5 per rank",
          "text": "Transform any material into anything else."
        }
      ],
      "optionsHead": "Cost"
    },
    {
      "name": "Variable",
      "kind": "effect",
      "type": "General",
      "action": "Standard",
      "range": "Personal",
      "duration": "Sustained",
      "resist": null,
      "cost": "7 per rank",
      "text": "You can gain or use potentially any effect of the appropriate type and descriptor! AVariable effect provides you with a set of (rank x 5) power points you can allocate to different effects.",
      "perRank": 7,
      "flat": null,
      "extras": [
        {
          "name": "Affects Others",
          "cost": "+1 cost per rank",
          "text": "You can grant effects to someone else. The subject granted the use of the effect controls its configuration, if appropriate for its descriptors (although you retain the ability to withdraw use of the effect altogether whenever you wish). Affects Others Only: +0 cost per rank. Affects Others or yourself:."
        },
        {
          "name": "Perception",
          "cost": "+1 cost per rank",
          "text": "Applied to a Ranged Affects Others Variable, this extra allows you to grant the benefits of the effect to any target you can accurately perceive."
        },
        {
          "name": "Ranged",
          "cost": "+1 cost per rank",
          "text": "A Variable effect with Affects Others may have the Ranged extra to improve the range at which you can grant the effect to another. This does not alter the ranges of the effect's various configurations. To do so, apply the Range modifier to the effect(s) within a particular configuration."
        }
      ],
      "flaws": [
        {
          "name": "Limited",
          "cost": "−1 (or more) cost per rank",
          "text": "As noted in the description, a Variable effect must be limited by certain descriptors by default. To qualify for this flaw, the effect must be even more limited. This is highly situational and left to the Gamemaster's judgment. An example is a Variable effect only able to provide Enhanced Skills; in most settings, this is Limited. However, in settings where powers are rare and most characters rely on skills, it might not be. Conversely, a Variable effect prohibited from providing Enhanced Skills, but able to provide a wide range of other effects, isn't particularly Limited, just defined by its descriptors."
        },
        {
          "name": "Slow",
          "cost": "−1 cost per rank",
          "text": "You can only reconfigure your Variable effect outside of action time. You might need access to a lab, arsenal, spellbook, or other special equipment, or need to perform certain procedures or rituals. It takes at least a minute, possibly as long as an hour or more. The GM sets the specific time in cases where it matters, but it should be short enough that you can reconfigure between scenes in a game, but long enough that you effectively cannot do it during action time. The GM may allow you to spend a hero point to reconfigure your Variable effect during action time as a power stunt, if circumstances warrant it."
        }
      ]
    },
    {
      "name": "Weaken",
      "kind": "effect",
      "type": "Attack",
      "action": "Standard",
      "range": "Close",
      "duration": "Instant",
      "resist": "Fortitude or Will",
      "cost": "1 per rank",
      "text": "You can temporarily lower one of a target's traits, chosen when this effect is acquired. You must touch the target, making a normal close attack check.",
      "perRank": 1,
      "flat": null,
      "extras": [
        {
          "name": "Affects Objects",
          "cost": "+1 cost per rank",
          "text": "Weaken with this modifier works on inanimate objects, although the effect can still only affect traits the objects possess. This is most often applied to Weaken Toughness for an effect that can weaken both creatures and objects. +1 cost per rank, +0 for Affects Only Objects."
        },
        {
          "name": "Broad",
          "cost": "+1 cost per rank",
          "text": "You can Weaken any of a broad set of traits, one at a time suited to your effects descriptors. So you might be able to Weaken Abilities, for example, or Weaken Mental Effects. You choose which trait from the set is weakened when you use the effect."
        },
        {
          "name": "Concentration",
          "cost": "+1 cost per rank",
          "text": "Once you have hit with a Concentration Weaken, so long as you continue to take a standard action each turn to maintain the effect, the target must make a new resistance check against it, with no attack check required."
        },
        {
          "name": "Incurable",
          "cost": "Flat +1 point",
          "text": "Weaken with this modifier cannot have its effects countered by another power (such as Restorative Healing) without the Persistent modifier; the target must recover from the Weaken normally."
        },
        {
          "name": "Precise",
          "cost": "Flat +1 point",
          "text": "AWeaken effect capable of reducing more than one trait at once can have this modifier, allowing you to choose which traits are affected, while not affecting others. Note this differs from the Selective extra (following)."
        },
        {
          "name": "Progressive",
          "cost": "+2 cost per rank",
          "text": "A Progressive Weaken effect reduces the affected traits each round until the target successfully resists. Make a new resistance check for the target at the end of each turn; failure weakens the affected trait(s) further, while success stops the Progressive Weaken, but the target must still recover ranks already lost (at the rate of 1 point per turn)."
        },
        {
          "name": "Selective",
          "cost": "+1 cost per rank",
          "text": "This extra is applied to an Area Weaken so it only affects some targets and not others. Combined with Precise (previously), you can use an Area Weaken to selectively affect only certain traits of certain targets."
        },
        {
          "name": "Simultaneous",
          "cost": "+1 cost per rank",
          "text": "If applied to a Broad Weaken, this extra allows it to affect all of the traits in its set at the same time. Each trait loses the difference between the resistance check result and the DC in power points on a failed check. So a Simultaneous Weaken Fire Effects subtracts points from every fire effect the target possesses with a single attack. The effect must be Broad to apply this modifier."
        }
      ]
    }
  ],
  "complications": [
    {
      "name": "Motivation: Acceptance",
      "group": "Motivation",
      "text": "The hero feels different or isolated (perhaps for being a non-human in human society) and does good to gain the trust and acceptance of others and perhaps discover what it means to be human. Some such heroes see their powers as more of a curse than a blessing, but try to do some good with them while hoping and looking for a way to have a normal life."
    },
    {
      "name": "Motivation: Doing Good",
      "group": "Motivation",
      "text": "Some heroes fight the good fight simply because it's the right thing to do and they believe in doing the right thing no matter what. Their strong moral center may come from a good upbringing (or a bad one that showed them what not to do) or the guidance or inspiration of a mentor or idol."
    },
    {
      "name": "Motivation: Greed",
      "group": "Motivation",
      "text": "There are those motivated by nothing more than the opportunity to make a profit off their heroic careers. They may be mercenaries for hire or marketing machines who do good deeds but also rake in the proceeds from licensing fees and public appearances. More altruistic heroes tend to look down upon their profit-mongering peers."
    },
    {
      "name": "Motivation: Justice",
      "group": "Motivation",
      "text": "An overwhelming thirst for justice drives some heroes, a need to see the innocent protected and the guilty punished, even if they are beyond the reach of the law. These heroes walk a thin line. For some justice becomes a thirst for vengeance for injury done to the hero in the past, like the death of a loved one."
    },
    {
      "name": "Motivation: Patriotism",
      "group": "Motivation",
      "text": "Heroes are often devoted to the ideals of their home (or adopted) nation, and seek to serve that nation and its people with their abilities. Patriotic heroes are often honored as champions of their homelands, but it is the service, and not necessarily the recognition, that matters."
    },
    {
      "name": "Motivation: Recognition",
      "group": "Motivation",
      "text": "Some heroes just want recognition or attention, and dressing up in a bright costume and fighting crime is one surefire way to get people to notice you. The hero may be a shy nobody out of costume or a glory-hog who loves the spotlight."
    },
    {
      "name": "Motivation: Responsibility",
      "group": "Motivation",
      "text": "The responsibility of having great power can be a heavy burden but some heroes feel it is their duty to use the powers they've been given for the greater good. Oftentimes these heroes are trying to live up to an ideal like a mentor or a predecessor who inspired them."
    },
    {
      "name": "Motivation: Thrills",
      "group": "Motivation",
      "text": "For some the life of a superhero is all about excitement, thrills, danger, and challenge. These heroes are in it for the action more than anything else."
    },
    {
      "name": "Accident",
      "group": "Complication",
      "text": "You cause or suffer some sort of accident. Perhaps a stray blast damages a building or hurts an innocent bystander, your fire powers set off sprinkler systems, or you cause volatile chemicals to explode. A hero with this as a regular complication may be especially accident-prone, inexperienced with their powers, or even jinxed!"
    },
    {
      "name": "Addiction",
      "group": "Complication",
      "text": "You need something, whether for physical or psychological reasons. You'll go out of your way to satisfy your addiction, and being unable to satisfy it may lead to other complications, either involving your own faculties or your relationships with people. Several comic book heroes have struggled with various addictions and the effects on their lives."
    },
    {
      "name": "Disability",
      "group": "Complication",
      "text": "You are limited by a particular disability, such as being blind, deaf, or paraplegic. When your disability places serious challenges in your path, your complication comes into play. Many \"disabled\" heroes have powers or other compensations for their disabilities, such as a blind hero with other enhanced senses or a paraplegic who is a powerful psychic with matchless mobility of mind over body."
    },
    {
      "name": "Enemy",
      "group": "Complication",
      "text": "You have an enemy, or enemies, trying to do you harm. The GM can have your enemy show up to cause you trouble, and adventures involving your enemy tend to be more complicated for you; even personal grudge-matches, if the enmity goes both ways. When having an enemy causes a particular problem for you (such as your enemy abducting a loved one or laying a trap for you), you get a hero point."
    },
    {
      "name": "Fame",
      "group": "Complication",
      "text": "You're a public figure, known almost everywhere you go, hounded by the media, swamped by fans and well-wishers, and similar problems, which create various complications."
    },
    {
      "name": "Hatred",
      "group": "Complication",
      "text": "You have an irrational hatred of something, leading you to actively oppose the object of your dislike in some way, no matter the consequences. Complications involving your hatred tend to overwhelm your better judgment."
    },
    {
      "name": "Honor",
      "group": "Complication",
      "text": "You have a strong personal code of honor. Generally this means you won't take unfair advantage of opponents or use trickery, but you can define the exact terms of your code with the GM.Your honor becomes a complication when it puts you in a bind or on the horns of a moral dilemma."
    },
    {
      "name": "Identity",
      "group": "Complication",
      "text": "Heroes often maintain secret identities, creating various complications as they try to keep them secret from friends and enemies alike. The dual-identity can even go beyond mere disguise for heroes who actually transform into a different persona, creating complications around controlling that transformation, or a lack of powers or abilities in one persona."
    },
    {
      "name": "Obsession",
      "group": "Complication",
      "text": "You're obsessed with a particular subject and pursue it to the exclusion of all else, which can create quite a few complications."
    },
    {
      "name": "Phobia",
      "group": "Complication",
      "text": "You're irrationally afraid of something. When confronted with it you have to fight to control your fear, causing you to hesitate, flee, or act irrationally."
    },
    {
      "name": "Power Loss",
      "group": "Complication",
      "text": "Certain circumstances cause some or all of your powers to fail or stop working, or rob you of them altogether. You might depend on particular objects others can steal or take from you, or lose your powers during the dark of the moon, or when exposed to exotic radiation. You may even simply lose faith in yourself, resulting in temporary weakness."
    },
    {
      "name": "Temper",
      "group": "Complication",
      "text": "Certain things just set you off. When you lose your temper you lash out at whatever provoked you."
    },
    {
      "name": "Weakness",
      "group": "Complication",
      "text": "Some things can hurt you, badly. You might have a weakness that overcomes your normally strong defenses, like a werewolf is vulnerable to silver, or you may suffer harm from things that are harmless to others, from water to cold iron or exotic energies or materials. A weakness may add degrees of effect or impose an entirely different effect."
    },
    {
      "name": "Prejudice",
      "group": "Complication",
      "text": "You are part of a minority group subject to the prejudices of others, which create problems. Similarly, characters with unusual origins or appearance might face prejudice, such as a demonic-looking hero who is considered suspect. Some Gamemasters and gaming groups may prefer not to deal with issues of prejudice in their games, in which case the GM is free to ban this complication."
    },
    {
      "name": "Quirk",
      "group": "Complication",
      "text": "Complications can often come from various personality quirks: likes, dislikes, hobbies, neuroses, and so forth. For example, a hero might have the quirk of always leaving some sort of \"calling card\" for the authorities along with a captured criminal. That could become a complication if somebody else starts imitating it, or uses it to cause trouble for the hero."
    },
    {
      "name": "Relationship",
      "group": "Complication",
      "text": "The important people in a hero's life are a source of strength, but they can also complicate matters considerably. If they are not in on the hero's costumed identity, then there is juggling two lives and keeping loved ones safely in the dark. On the other hand, if the people in a hero's life do know the truth, they are in danger from the hero's foes and others seeking to find out."
    },
    {
      "name": "Reputation",
      "group": "Complication",
      "text": "You have a bad reputation, affecting what others think of you (whether you deserve it or not). Having someone adopt a bad attitude toward you because of your reputation is a complication. You might struggle to overcome your reputation, taking chances or facing difficulties others do not as a result."
    },
    {
      "name": "Responsibility",
      "group": "Complication",
      "text": "You have various demands on your time and attention. Responsibilities include family obligations, professional duties, and similar things. Failing to live up to your responsibilities can mean loss of relationships, employment, and other problems."
    },
    {
      "name": "Rivalry",
      "group": "Complication",
      "text": "You feel a strong sense of competition with a person or group and have to do your best to outdo your rival at every opportunity."
    },
    {
      "name": "Secret",
      "group": "Complication",
      "text": "You have something potentially damaging or embarrassing you're hiding from the world."
    }
  ],
  "modifiers": {
    "extras": [
      {
        "name": "Accurate",
        "cost": "Flat +1 point per rank",
        "text": "An effect with this extra is especially accurate; you get +2 per Accurate rank to attack checks made with it. The power level limits maximum attack bonus with any given effect. AFFECTS CORPOREAL FLAT · 1 POINT PER RANK An incorporeal being can use an effect with this extra on the corporeal world (see the Insubstantial effect description). When an effect is used against a corporeal target, the effect's rank is equal to the rank of this extra, up to a maximum of the effect's full rank."
      },
      {
        "name": "Affects Corporeal",
        "cost": "Flat +1 point per rank",
        "text": "An incorporeal being can use an effect with this extra on the corporeal world (see the Insubstantial effect description). When an effect is used against a corporeal target, the effect's rank is equal to the rank of this extra, up to a maximum of the effect's full rank. Characters with lower ranks 1−3 of Insubstantial do not require this extra for their effects to work on the physical world, although they can apply it to their Strength rank to allow them to exert some Strength while Insubstantial."
      },
      {
        "name": "Affects Insubstantial",
        "cost": "Flat +1 or +2 points",
        "text": "An effect with this extra works on insubstantial targets, in addition to having its normal effect on corporeal targets. Rank 1 allows the effect to work at half its normal rank against insubstantial targets (rounded down); rank 2 allows the effect to function at its full rank against them."
      },
      {
        "name": "Affects Objects",
        "cost": "+0 or +1 cost per rank",
        "text": "This modifier allows effects normally resisted by Fortitude to work on non-living objects (those with no Stamina). Generally, this extra applies to effects like Heal or Weaken, allowing them to work on objects in the same way as they do living creatures. If the effect Affects Only Objects, working on objects but not on living creatures, it has a net modifier of +0. Objects do not get resistance checks; the effect works on the targeted object at its maximum degree of success."
      },
      {
        "name": "Affects Others",
        "cost": "+0 or +1 cost per rank",
        "text": "This extra allows you to give someone else use of a personal effect. You must touch the subject as a standard action, and they have control over their use of the effect, although you can withdraw it when you wish as a free action. If you are unable to maintain the effect, it stops working, even if someone else is using it. Both you and your subject(s) can use the effect simultaneously. If the effect Affects Only Others, and not you, it has a net modifier of +0. ALTERNATE EFFECT FLAT · 1 OR 2 POINTS This modifier allows you to \"swap-out\" the effect for an entire other, alternate, effect!"
      },
      {
        "name": "Alternate Effect",
        "cost": "Flat +1 or +2 points",
        "text": "This modifier allows you to \"swap-out\" the effect for an entire other, alternate, effect! For example, a Damage effect with the descriptor of \"laser\" might have a visual Dazzle as an Alternate Effect: the same light beam can be used to damage or blind a target, just not both at once. Think of Alternate Effects as different \"settings\" for a power. (For combinations of effects that work simultaneously, see the Linked modifier in this section.) A set of Alternate Effects is called an array. An Alternate Effect can have any rank, or combination of modifiers."
      },
      {
        "name": "Alternate Resistance",
        "cost": "+0 or +1 cost per rank",
        "text": "An effect with this modifier has a different resistance than usual. The resistance check difficulty class remains the same, only the resistance differs. If the change is to a generally lower (and therefore more advantageous) resistance, this extra increases cost per rank by +1. If, in the GM's opinion, there is no real increase in effectiveness, just a chance to the resistance, it has a net modifier of +0."
      },
      {
        "name": "Area",
        "cost": "+1 cost per rank",
        "text": "This extra allows an effect that normally works on a single target to affect an area. No attack check is needed; the effect simply fills the designated area, based on the type of modifier. Potential targets in the area are permitted a Dodge resistance check (DC 10 + effect rank) to avoid some of the effect (reflecting ducking for cover, dodging out of the way, and so forth). A successful resistance check reduces the Area effect to half its normal rank against that target (round down, minimum of 1 rank). Shape: Choose one of the following options: Burst: The effect fills a sphere with a 30-foot radius (distance rank 0)."
      },
      {
        "name": "Attack",
        "cost": "+0 cost per rank",
        "text": "This extra applies to personal range effects, making them into attack effects. Examples include Shrinking and Teleport, causing a target to shrink or teleport away, respectively. Unlike most extras, the effect's cost does not change, although it does work differently. The effect no longer works on you (so a Teleport Attack can't be used to teleport yourself, for example). It affects one creature of any size or 50 lbs. of inanimate mass. The effect has close range and requires a standard action and an attack check to touch the subject."
      },
      {
        "name": "Contagious",
        "cost": "+1 cost per rank",
        "text": "Contagious effects work on both the target and anyone coming into contact with the target. New targets resist the effect normally. They also become contagious, and the effect lingers until all traces of it have been eliminated. A Contagious effect is also eliminated if its duration expires. Examples of effects with this extra include \"sticky\" Afflictions trapping anyone touching them, disease- or toxin-based Weaken effects, or even a Nullify effect spreading from one victim to another. DIMENSIONAL FLAT · 1-3 POINTS This modifier allows an effect to work on targets in other dimensions (if any exist in the series)."
      },
      {
        "name": "Dimensional",
        "cost": "Flat +1 to +3 points",
        "text": "This modifier allows an effect to work on targets in other dimensions (if any exist in the series). You affect your proximate location in the other dimension as if you were actually there, figuring range modifiers from that point. One rank in Dimensional can affect a single other dimension. Two ranks can affect any of a related group of dimensions (mythic dimensions, mystic dimensions, fiendish planes, and so forth). Three ranks can reach into any other dimension in the setting. For many effects, you may need a Dimensional Remote Sensing effect to target them. Targets in other dimensions you cannot sense have total concealment from you."
      },
      {
        "name": "Extended Range",
        "cost": "Flat +1 point per rank",
        "text": "This modifier extends the distance over which a ranged effect works. Each rank of Extended Range doubles all of the effect's range categories. So 1 rank makes short range (rank x 50 ft.), medium range (rank x 100 ft.) and long range (rank x 200 ft.). Each additional rank further doubles range. The GM may set limits on the maximum Extended Range an effect can have; as a general guideline, effects used on a planetary surface are limited to the distance to the horizon (beyond which the curvature of the planet makes it impossible to see anything to target it). On Earth at sea level, this is roughly three miles (distance rank 10)."
      },
      {
        "name": "Feature",
        "cost": "Flat +1 point per rank",
        "text": "The Feature effect (see page 160) can also serve as an effect modifier, essentially adding on some minor additional capability or benefit to a basic effect. Although listed here as an extra, this is essentially the same as having the Feature Linked to the base effect (see the Linked modifier later in this section); the Feature is an intrinsic part of the overall power, rather than separate. As with the Feature effect, a Feature extra should be significant enough to be worth at least 1 power point and not solely based on the power's descriptors."
      },
      {
        "name": "Homing",
        "cost": "Flat +1 point per rank",
        "text": "This modifier grants a ranged effect an additional opportunity to hit. If an attack check with a Homing effect fails, it attempts to hit again on the start of your next turn, requiring only a free action to maintain and allowing you to take other actions, including making another attack. Each rank in Homing grants the effect one additional attack check, but it still only gets one check per round. The Homing effect uses the same accurate sense as the original attack to \"track\" its target, so concealment effective against that sense may confuse the effect and cause it to miss."
      },
      {
        "name": "Impervious",
        "cost": "+1 cost per rank",
        "text": "A defense with this modifier is highly resistant. Any effect with a resistance difficulty modifier equal to or less than half the Impervious rank (rounded up) has no effect. So, for example, Impervious Toughness 9 ignores any Damage with a rank of 5 or less. Penetrating effects can overcome Impervious Resistance (see the Penetrating extra description)."
      },
      {
        "name": "Increased Duration",
        "cost": "+1 cost per rank",
        "text": "Effects have a standard duration: instant, sustained, continuous, or permanent. See Duration at the start of this chapter for details. This modifier increases an effect's duration. Choose one of the following options: Concentration: When applied to an instant duration effect, this modifier makes it maintainable with concentration, taking a standard action each turn to do so. If the effect requires an initial attack check, no additional attack check is needed to maintain it on a target, but subsequent rounds of effect also do not benefit from critical hits."
      },
      {
        "name": "Increased Mass",
        "cost": "Flat +1 point per rank",
        "text": "This modifier may apply to an effect that allows you to carry or affect a set amount of mass, typically a movement effect like Dimensional Travel or Teleport. Each rank of this extra increases the mass rank you can carry or move with the effect by 1. So Increased Mass 3 on Teleport allows you to carry up to 400 lbs. of extra mass with you when you teleport, for example."
      },
      {
        "name": "Increased Range",
        "cost": "+1 cost per rank",
        "text": "Effects have a standard range: personal, close, ranged, or perception. See Range at the start of this chapter for details. This modifier increases an effect's range. Choose one of the following options. Increasing the range of an effect from personal to close requires either the Affects Others or Attack extras (see their descriptions). Making a close effect into a perception ranged effect requires two applications of this extra, for +2 cost per rank. Ranged: Applied to a close effect, this modifier makes it a ranged effect. Perception: When applied to a ranged effect, this modifier makes it perception range."
      },
      {
        "name": "Incurable",
        "cost": "Flat +1 point",
        "text": "Effects such as Healing and Regeneration cannot heal the damage caused by an effect with this modifier; the target must recover at the normal rate. Effects with the Persistent extra can heal Incurable damage. INDIRECT FLAT · 1-4 POINTS A ranged effect with this modifier can originate from a point other than the user, ignoring cover between the user and the target, such as walls and other intervening barriers, so long as they do not provide cover between the effect's origin point and the target. An Indirect effect normally originates from a fixed point directed away from you."
      },
      {
        "name": "Indirect",
        "cost": "Flat +1 to +4 points",
        "text": "A ranged effect with this modifier can originate from a point other than the user, ignoring cover between the user and the target, such as walls and other intervening barriers, so long as they do not provide cover between the effect's origin point and the target. An Indirect effect normally originates from a fixed point directed away from you. In some cases, an Indirect effect may count as a surprise attack (see Surprise Attack, page 251). Indirect 1: the effect originates from a fixed point away from you. Indirect 2: the effect can come from any point away from you or a fixed point in a fixed direction (notaway from you)."
      },
      {
        "name": "Innate",
        "cost": "Flat +1 point",
        "text": "An effect with this modifier is an innate part of your nature and unaffected by Nullify (see the Nullify effect in this chapter). Gamemasters should exercise caution in allowing the application of Innate; the effect must be a truly inborn or essential trait, such as an elephant's size or a ghost's incorporeal nature. If the effect is not something normal to the character's species or type, it probably isn't innate. INSIDIOUS FLAT · 1 POINT This modifier is similar to the Subtle modifier (later in this section), except Insidious makes the result of an effect harder to detect rather than the effect itself."
      },
      {
        "name": "Insidious",
        "cost": "Flat +1 point",
        "text": "This modifier is similar to the Subtle modifier (later in this section), except Insidious makes the result of an effect harder to detect rather than the effect itself. For example, a target suffering from Insidious Damage isn't even aware he's been damaged. Someone affected by an Insidious Weaken feels fine until some deficiency makes it obvious that he's weaker, and so forth. A target of an Insidious effect may remain unaware of the danger until it's too late!"
      },
      {
        "name": "Linked",
        "cost": "Flat +0 points",
        "text": "This modifier applies to two or more effects, linking them together so they only work in conjunction as one. The Linked effects must operate at the same range. The action required to use the combined effects is the longest of its components and they use a single attack check (if one is required) and resistance check (if both effects use the same type of check). If the effects have different resistances, targets check against each effect separately. Different Alternate Effects cannot be Linked since they can't be used at the same time by definition."
      },
      {
        "name": "Multiattack",
        "cost": "+1 cost per rank",
        "text": "A Multiattack effect allows you to hit multiple targets, or a single target multiple times, in the same standard action. Multiattack can apply to any effect requiring an attack check. There are three ways in which a Multiattack effect can be used: Single target: To use a Multiattack against a single target, make your attack check normally. If successful, increase the attack's resistance check DC by +2 for two degrees of success, and +5 for three or more. This circumstance bonus does not count against power level limits."
      },
      {
        "name": "Penetrating",
        "cost": "Flat +1 point per rank",
        "text": "Your effect overcomes Impervious Resistance to a degree; the target must make a resistance check against an effect rank equal to your Penetrating rank. So, if a rank 4 (Penetrating 2) effect hits a target with Impervious 9, the target must resist a rank 2 effect (equal to the Penetrating rank). If the effect were rank 6, the target would have to resist the full effect anyway, since its rank is greater than half the Impervious rank. You cannot have a Penetrating rank greater than your effect rank."
      },
      {
        "name": "Precise",
        "cost": "Flat +1 point",
        "text": "You can use a Precise effect to perform tasks requiring delicacy and fine control, such as using Precise Damage to spot-weld or carve your initials, Precise Move Object to type or pick a lock, Precise Environment to match a particular temperature exactly, and so forth. The GM has final say as to what tasks can be performed with a Precise effect and may require an ability, skill, or power check to determine the degree of precision with any given task. REACH FLAT · 1 POINT PER RANK Each time you apply this modifier to a close range effect, you extend its reach by 5 feet."
      },
      {
        "name": "Reach",
        "cost": "Flat +1 point per rank",
        "text": "Each time you apply this modifier to a close range effect, you extend its reach by 5 feet. This may represent a short-ranged effect or one with a somewhat greater reach, like a whip, spear, or similar weapon."
      },
      {
        "name": "Reaction",
        "cost": "+1 or +3 cost per rank",
        "text": "Each effect has a default action required to use it: standard, free, or none (for permanent effects). See Action at the start of this chapter for details. This modifier changes an effect's required action from a standard or free to a reaction, occurring automatically when a specific triggering event occurs. This is similar to the Triggered modifier (later in this section) but reaction effects do not need to be \"set,\" originate from their user, and can function repeatedly, so long as their triggering requirement is met."
      },
      {
        "name": "Reversible",
        "cost": "Flat +1 point",
        "text": "You can remove conditions caused by a Reversible effect at will as a free action, so long as the subject is within the effect's range. Examples include removing the damage conditions caused by a Damage effect, repairing damage done by Weaken Toughness, or removing an Affliction instantly. Normally, you have no control over the results of such effects. RICOCHET FLAT · 1 POINT PER RANK You can ricochet or bounce an attack effect with this modifier off of a solid surface to change its direction. This allows you to attack around corners, overcome cover and possibly make a surprise attack against an opponent."
      },
      {
        "name": "Ricochet",
        "cost": "Flat +1 point per rank",
        "text": "You can ricochet or bounce an attack effect with this modifier off of a solid surface to change its direction. This allows you to attack around corners, overcome cover and possibly make a surprise attack against an opponent. It does not allow you to affect multiple targets. The \"bounce\" has no effect apart from changing the attack's direction. You must be able to define a clear path for your attack, which must follow a straight line between each ricochet. Each rank in Ricochet allows you to bounce the attack once before it hits. Ricochet may grant a bonus to hit due to surprise, at the GM's discretion."
      },
      {
        "name": "Secondary Effect",
        "cost": "+1 cost per rank",
        "text": "An instant duration effect with this modifier affects the target once immediately (when the effect is used) and then once again on the following round, at the end of the attacker's turn. The target gets the normal resistance check against the secondary effect. Secondary Effects don't stack, so if you attack a target with your Secondary Effect on the round after a successful hit, it doesn't affect the target twice; it simply delays the second effect for another round. You can attack the target with a different effect, however."
      },
      {
        "name": "Selective",
        "cost": "+1 cost per rank",
        "text": "A resistible effect with this extra is discriminating, allowing you to decide who is and is not affected by it. This is most useful for area effects (see the Area extra). You must be able to accurately perceive a target in order to decide whether or not to affect it. For a degree of selectivity with non-resistible effects, use the Precise modifier."
      },
      {
        "name": "Sleep",
        "cost": "+0 cost per rank",
        "text": "When this modifier is applied to an effect that causes the incapacitated condition, the effect leaves them asleep whenever it would normally render them incapacitated. See the description of asleep under Conditions. SPLIT FLAT · 1 POINT PER RANK With this modifier, a resistible effect that works on one target can split between two. The attacker chooses how many ranks to apply to each target up to the effect's total rank. So a rank 10 effect could be split 5/5, 4/6, 2/8, or any other total adding up to 10. If an attack check is required, the attacker makes one, comparing the results against each target."
      },
      {
        "name": "Split",
        "cost": "Flat +1 point per rank",
        "text": "With this modifier, a resistible effect that works on one target can split between two. The attacker chooses how many ranks to apply to each target up to the effect's total rank. So a rank 10 effect could be split 5/5, 4/6, 2/8, or any other total adding up to 10. If an attack check is required, the attacker makes one, comparing the results against each target. The effect works on each target at its reduced rank. Each additional rank of this modifier allows the power to split an additional time, so rank 2 allows an effect to split among three targets, then four, and so forth."
      },
      {
        "name": "Subtle",
        "cost": "Flat +1 to +2 points",
        "text": "Subtle effects are not as noticeable. A subtle effect may be used to catch a target unaware and may in some cases qualify for a surprise attack. Rank 1 makes an effect difficult to notice; a DC 20 Perception check is required, or the effect is noticeable only to certain exotic senses (at the GM's discretion). Rank 2 makes the effect completely undetectable."
      },
      {
        "name": "Sustained",
        "cost": "+0 cost per rank",
        "text": "Applied to a permanent duration effect, this modifier makes it sustained duration, requiring a free action to use (rather than none, like other permanent effects). The benefit is the sustained effect can be improved using extra effort, including using it to perform power stunts. The drawback is the effect requires a free action each turn to maintain it, and being unable to do so means the effect shuts off. Example: The Protection effect is permanent, meaning it always protects the character, but concentrating or trying harder does not make the effect more protective, nor can the character use it for power stunts."
      },
      {
        "name": "Triggered",
        "cost": "Flat +1 point per rank",
        "text": "You can \"set\" an instant duration effect with this modifier to activate under particular circumstances, such as in response to a particular danger, after a set amount of time, in response to a particular event, and so forth–chosen when you apply the modifier. Once chosen, the trigger cannot be changed. The circumstances must be detectable by your senses. You can acquire Senses Limited and Linked to Triggered effects, if desired. Setting the effect requires the same action as using it normally."
      },
      {
        "name": "Variable Descriptor",
        "cost": "Flat +1 to +2 points",
        "text": "You can change the descriptors of an effect with this modifier, varying them as a free action once per round. With rank 1, you can apply any of a closely related group of descriptors, such as weather, electromagnetic, temperature, and so forth. With rank 2, you can apply any of a broad group, such as any mental, magical, or technological descriptor. The GM decides if a given descriptor is appropriate in conjunction with a particular effect and this modifier."
      }
    ],
    "flaws": [
      {
        "name": "Activation",
        "cost": "Flat −1 or −2 points",
        "text": "A power with this flaw requires an action to prepare or activate before any of its effects are usable. If the power requires a move action to activate, the flaw is −1 point. If it requires a standard action, it is −2 points. Activation taking less than a move action is not a flaw, although may qualify as a complication (see the Power Loss complication for details). Activation has no effect other than making all of the power's effects available for use. The effects themselves still require their normal actions to use. You can use a power's effects in the same turn as you activate it, provided you have sufficient actions to do so."
      },
      {
        "name": "Check Required",
        "cost": "Flat −1 point per rank",
        "text": "An effect with this flaw requires a check of some sort–usually a skill check–with a base difficulty of 10, +1 for each additional rank in Check Required. If the check fails, the effect doesn't work, although the action required to use it is expended (so attempting to activate a standard action effect takes a standard action whether the check is successful or not). If the check succeeds, the character gains the use of 1 effect rank per point the check exceeds the DC. Thus a check result of 14 allows the character to use up to 4 ranks of the effect. If a lesser rank of the effect doesn't do anything, then it's the same as failing the check."
      },
      {
        "name": "Concentration",
        "cost": "−1 cost per rank",
        "text": "Applied to a sustained duration effect, this modifier makes it concentration duration, requiring a standard action, rather than a free action, each turn to maintain. See Duration at the start of this chapter for details. DIMINISHED RANGE FLAT · -1 POINT PER RANK Each rank of Diminished Range reduces the effect's short, medium, and long ranges. One rank in this flaw gives the effect a short range of 10 feet x power rank, medium range of 25 feet x power rank, and long range of 50 feet x power rank. A second rank reduces the multipliers to 5 feet, 10 feet, and 25 feet, and a third rank reduces them to 2 feet, 5 feet, and 10 feet."
      },
      {
        "name": "Diminished Range",
        "cost": "Flat −1 point per rank",
        "text": "Each rank of Diminished Range reduces the effect's short, medium, and long ranges. One rank in this flaw gives the effect a short range of 10 feet x power rank, medium range of 25 feet x power rank, and long range of 50 feet x power rank. A second rank reduces the multipliers to 5 feet, 10 feet, and 25 feet, and a third rank reduces them to 2 feet, 5 feet, and 10 feet. Three ranks is the maximum a character can have in this flaw."
      },
      {
        "name": "Distracting",
        "cost": "−1 cost per rank",
        "text": "Using a Distracting effect requires more concentration than usual, causing you become vulnerable when you use the effect, until the start of your next turn."
      },
      {
        "name": "Fades",
        "cost": "−1 cost per rank",
        "text": "Each time you use an effect with this flaw, it loses 1 rank of effectiveness. For effects with a duration longer than instant, each round is considered \"one use.\" Once the effect reaches 0 ranks, it stops working. A faded effect can be \"recovered\" in some fashion, such as recharging, rest, repair, reloading, and so forth. The GM decides when and how a faded effect recovers, but it should generally occur outside of combat and take at least an hour's time. The GM may allow a hero to recover a faded effect immediately and completely by spending a hero point."
      },
      {
        "name": "Feedback",
        "cost": "−1 cost per rank",
        "text": "You suffer damage when a manifestation of your effect is damaged. This flaw only applies to effects with physical (or apparently physical) manifestations, such as Create, Illusion, or Summon, for example. If your power's manifestation is damaged, make a resistance check against the attack's damage rank, using your effect's rank as the resistance check bonus. For example, if a manifestation of a rank 10 effect is attacked for damage 12, you must make a resistance check against damage 12 with a +10 bonus (the effect's rank) in place of your normal Toughness."
      },
      {
        "name": "Grab-Based",
        "cost": "−1 cost per rank",
        "text": "An attack effect with this flaw requires you to successfully grab a target before using the effect (see Grab, page 248). This generally applies to an effect that is close range, since you have to be in close combat to grab anyway. If the effect's default range is not close, apply the Close modifier as well. If you do not succeed on the grab, you cannot use the effect. If your grab attempt succeeds, the effect occurs automatically as a reaction. Example: Lamprey has a draining touch that is a Grab-Based Weaken Strength effect. So the monstrous villain has to take a standard action and make a grab first in order to use it."
      },
      {
        "name": "Inaccurate",
        "cost": "Flat −1 point per rank",
        "text": "An effect with this flaw is hard to control or wildly inaccurate. Each rank gives you a −2 penalty to attack checks with the effect."
      },
      {
        "name": "Increased Action",
        "cost": "−1 to −3 cost per rank",
        "text": "Using an effect requires one of the following types of actions: standard, move, free, or reaction. Each increase in the required action from that effect's base action type (free to move, for example) is a −1 cost per rank modifier."
      },
      {
        "name": "Limited",
        "cost": "−1 cost per rank",
        "text": "An effect with this flaw is not effective all the time. Limited powers generally break down into two types: those usable only in certain situations and those usable only on certain things. For example Only While Singing Loudly, Only While Flying, Only on Men (or Women), Only Against Fire, Not Usable on Yellow Things, and so forth. As a general rule, the effect must lose about half its usefulness to qualify for this modifier. Anything less limiting is better handled as an occasional complication. Partially limited: If your effect is only somewhat effective in particular circumstances, apply the flaw to only some of its ranks."
      },
      {
        "name": "Noticeable",
        "cost": "Flat −1 point",
        "text": "A continuous or permanent effect with this modifier is noticeable in some sort of way (see Noticing Power Effects at the start of the chapter). Choose a noticeable display for the effect. For example Noticeable Protection may take the form of armored plates or a tough, leathery-looking hide, making it clear the character is tougher than normal."
      },
      {
        "name": "Permanent",
        "cost": "−1 cost per rank",
        "text": "A continuous effect with this flaw becomes permanent in duration. It cannot be turned off, it is always on by default. If some outside force–usually a Nullify effect–does turn it off, it turns back on automatically at the earliest opportunity. Additionally, you cannot improve a permanent effect using extra effort. Permanent effects may be inconvenient at times (including things like being permanently incorporeal or 30 feet tall); this is included in the value of the flaw. QUIRK FLAT · -1 POINT PER RANK A Quirk is some minor nuisance attached to an effect, essentially the reverse of a Feature (see Feature under Extras)."
      },
      {
        "name": "Quirk",
        "cost": "Flat −1 point per rank",
        "text": "A Quirk is some minor nuisance attached to an effect, essentially the reverse of a Feature (see Feature under Extras). A Quirk is generally worth, at most, 2−3 power points, and many are simply 1-point flaws. As with Features, the GM should ensure a Quirk is truly a flaw (albeit a minor one) and not simply part of the power's descriptors. For example, the fact that an attack with a \"sonic\" descriptor likely will not travel through a vacuum is not a Quirk, simply part of the \"sonic\" descriptor (especially since the attack may be enhanced by a medium such as water)."
      },
      {
        "name": "Reduced Range",
        "cost": "−1 or −2 cost per rank",
        "text": "An effect has a range of close, ranged, or perception. Decreasing an effect's range by one step (from ranged to close, for example) is worth 1 point per rank. Some effects have their range determined by rank. To change the effect's range, increase or decrease its rank; this flaw does not apply. Effects that are close range by default cannot further decrease their range. REMOVABLE FLAT · -1 OR -2 POINTS PER 5 POINTS Removable applies to the power as a whole and not individual effects, although it may apply to a power with only one effect."
      },
      {
        "name": "Removable",
        "cost": "Flat −1 or −2 points per 5 points",
        "text": "Removable applies to the power as a whole and not individual effects, although it may apply to a power with only one effect. The flaw is worth −1 point (−2 points for Easily Removable) per 5 total power points of the power's final cost, rounded up, after applying extras and flaws to its effects. A removable power may only be removed when you are both stunned and defenseless, essentially unable to resist, and cannot be removed during action time."
      },
      {
        "name": "Resistible",
        "cost": "−1 cost per rank",
        "text": "When applied to an effect that doesn't normally allow a resistance check, this flaw gives it one. Choose the defense when the flaw is applied. Since effects that work on others allow a resistance check by definition, this nearly always applies to personal effects that allow someone interacting with them to circumvent the effect with a successful check. For example, an Enhanced Parry defense effect might reflect a low-level reading of a target's mind to anticipate and avoid attacks. It allows a Will resistance check to overcome the effect, denying you the defense bonus against that opponent (and applying this flaw to the effect)."
      },
      {
        "name": "Sense-Dependent",
        "cost": "−1 cost per rank",
        "text": "The target of a Sense-Dependent effect must be able to perceive the effect for it to work. The target gets a Dodge resistance check. Success means the target has managed to avert his eyes, cover his ears, etc. and the effect doesn't work. Otherwise the effect works normally and the target makes the usual resistance check against it, if any. Opponents aware of a Sense-Dependent effect can also deliberately block the targeted sense: looking away, covering or blocking their ears, etc. This provides a +10 bonus to resistance checks against the effect, but gives others partial concealment from that sense."
      },
      {
        "name": "Side Effect",
        "cost": "−1 or −2 cost per rank",
        "text": "Failing to successfully use an effect with this flaw causes some problematic effect. Failure includes missing an attack check, or the target successfully resisting the effect. If the side effect always occurs when you use the effect, whether you succeed or fail, it is worth −2 cost per rank. The exact nature of the side effect is for you and the Gamemaster to determine. As a general guideline, it should be an effect about the same in value as the effect with this flaw. So an effect with a cost of 20 points should have a 20-point side effect."
      },
      {
        "name": "Tiring",
        "cost": "−1 cost per rank",
        "text": "An effect with this flaw causes you to suffer a level of fatigue when you use it. You recover from this fatigue normally, and can use hero points to overcome it by spending the hero point at the start of the round following the use of a tiring effect. In essence, the power requires extra effort in order to use it (see Extra Effort, page 19). This makes Tiring a useful flaw for creating an effect you can only use with extra effort. Tiring is often applied to just some ranks of an effect to represent a higher level of the effect, usable only through extra effort."
      },
      {
        "name": "Uncontrolled",
        "cost": "−1 cost per rank",
        "text": "You have no control over an effect with this flaw. Instead, the Gamemaster decides when and how it works (essentially making it a plot device). This flaw is best suited for mysterious powers out of the characters' direct control or effects the GM feels more comfortable having under direct, rather than player, control."
      },
      {
        "name": "Unreliable",
        "cost": "−1 cost per rank",
        "text": "An Unreliable effect doesn't work all the time. Roll a die each round before you use or maintain the effect. On a 10 or less, it doesn't work this round, but you've still used the action the effect requires. You can roll again on the following round to see if it works, although you must take the normal action needed to activate the effect again. Spending a hero point on your reliability roll allows you to succeed automatically (since the roll is then at least an 11)."
      }
    ],
    "intro": "Modifiers change how an effect works, making it more effective (an extra) or less effective (a flaw). Modifiers have ranks, just like other traits. Extras increase a power's cost while flaws decrease it. Some modifiers increase an effect's cost per rank, others apply an unchanging cost to the power's total; these are called flat modifiers. For more information see Modifiers, on page 187. The final cost of a power is determined by base effect costs, modified by extras and flaws, multiplied by the power's rank, with flat modifiers applied to the total cost. Power Cost = ((base effect costs + extras flaws) x rank) + flat modifiers"
  }
};
