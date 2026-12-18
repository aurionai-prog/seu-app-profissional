import { describe, expect, it } from 'vitest';
import { personalizeStory } from '@/lib/stories';
describe('Personalização demonstrativa',()=>{
 it('usa o apelido da criança na aventura escolhida',()=>{const story=personalizeStory('  Bia  ','Oceano');expect(story.title).toBe('Bia e o mar tranquilo');expect(story.text[0]).toContain('Bia');expect(story.text.join(' ')).toContain('corais');});
 it('mantém uma alternativa de nome quando não foi informado',()=>{expect(personalizeStory('','Estrelas').title).toBe('Pequeno explorador e a estrela dos sonhos');});
});
