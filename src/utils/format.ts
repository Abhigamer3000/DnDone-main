import { Character } from '../models/Character';

export function generateCharacterPrompt(character: Character): string {
  const proficientSkills = Object.keys(character.skills).filter(skill => character.skills[skill]).join(', ') || 'none';
  return `Create a high-quality fantasy portrait of a ${character.race} ${character.class} named ${character.name}, level ${character.level}, with ${character.background} background and ${character.alignment} alignment. Ability scores: Strength ${character.abilityScores.strength}, Dexterity ${character.abilityScores.dexterity}, Constitution ${character.abilityScores.constitution}, Intelligence ${character.abilityScores.intelligence}, Wisdom ${character.abilityScores.wisdom}, Charisma ${character.abilityScores.charisma}. Proficient skills: ${proficientSkills}. Equipment: ${character.equipment}. Features: ${character.features}. Detailed fantasy art style, professional illustration.`;
}