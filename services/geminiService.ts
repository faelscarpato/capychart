
import { GoogleGenAI } from "@google/genai";

export class GeminiService {
  private manualKey: string | null = null;

  constructor(apiKey?: string) {
    if (apiKey) this.manualKey = apiKey;
  }

  private getClient() {
    return new GoogleGenAI({ apiKey: this.manualKey || process.env.API_KEY || '' });
  }

  async validateKey(): Promise<boolean> {
    const keyToTest = this.manualKey || process.env.API_KEY;
    if (!keyToTest) return false;
    try {
      const ai = new GoogleGenAI({ apiKey: keyToTest });
      await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: 'ping',
        config: { maxOutputTokens: 10, thinkingConfig: { thinkingBudget: 0 } }
      });
      return true;
    } catch (error) {
      return false;
    }
  }

  async generateDashboard(data: any, instructions: string): Promise<string> {
    const ai = this.getClient();
    
    const systemInstruction = `
Você é um Cientista de Dados Sênior e Engenheiro Frontend Sênior. 
Sua tarefa é receber dados estruturados (JSON) e gerar um arquivo HTML ÚNICO, TOTALMENTE AUTOCONTIDO.

REQUISITOS TÉCNICOS:
1. Use CDNs confiáveis: Tailwind CSS e Chart.js (v4).
2. Estilo Visual "Elite": Fundo Zinc-950, acentos em Amber-400, fontes modernas (Inter).
3. Componentes Obrigatórios no HTML:
   - Header com Título e Data da Análise.
   - Grid de "KPIs Principais" (Cards de destaque).
   - Pelo menos 3 Gráficos Interativos (Ex: Barras, Linha, Radar ou Pizza).
   - Painel de "Insights Críticos da IA" com 4-5 pontos explicativos.
   - Rodapé com "Gerado por CapyChart Elite".
4. UX: O dashboard deve ser responsivo, limpo e profissional.
5. Retorne APENAS o código HTML puro, sem blocos de markdown ou comentários fora do código.

DADOS BRUTOS (JSON):
${JSON.stringify(data.slice(0, 150))}

INSTRUÇÕES ADICIONAIS DO USUÁRIO:
${instructions}
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: "Gere o dashboard analítico completo agora.",
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.2, // Baixa temperatura para manter consistência nos dados
      }
    });

    // Clean markdown if present
    let html = response.text || "";
    html = html.replace(/```html/gi, '').replace(/```/g, '').trim();
    
    return html;
  }
}
