import { Character } from '../models/Character';
import { generateCharacterPrompt } from '../utils/format';

export async function generateCharacterImage(character: Character): Promise<string> {
  const prompt = generateCharacterPrompt(character);

  // Open Craiyon in new tab
  window.open('https://www.craiyon.com/', '_blank');

  // Return the prompt to display
  return prompt;
}