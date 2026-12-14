# Petrodrone — landing page cinematográfica V2

Protótipo comercial conceitual criado pela Serra Dev a partir do briefing de 13/12/2026. **Não é o site oficial da Petrodrone.**

## Direção criativa
- Estética audiovisual dark premium em preto, vermelho e branco.
- Hero imersivo com movimento lento, parallax de ponteiro, textura de filme, grade técnica e radar animado.
- Tipografia display Barlow Condensed e texto Manrope.
- Revelação de conteúdo no scroll, barra de progresso, marquee e microinterações.
- Galeria editorial com lightbox e créditos, grade de serviços filtrável, narrativa institucional e CTA de orçamento.
- Layout responsivo para desktop e mobile, menu móvel e suporte a `prefers-reduced-motion`.

## Executar localmente
Não há build nem dependências npm. Com Python 3:
```bash
python3 -m http.server 4173
```
Abra http://localhost:4173.

## GitHub Pages
Configurar em Settings → Pages → Deploy from a branch → `feat/petrodrone-cinematic-v2` (ou `main` após merge) → `/ (root)` → Save. URL prevista após habilitar: https://marciodeveloper.github.io/petrodrone/ . O repositório é público; `noindex` é apenas uma orientação a buscadores e não protege o conteúdo.

## WhatsApp
O número real não foi fornecido. Em `app.js`, `WHATSAPP_NUMBER` permanece vazio. Assim, o botão abre o compartilhamento do WhatsApp com uma mensagem pré-preenchida, sem selecionar destinatário nem enviar automaticamente. Após autorização do responsável, preencher com código do país + DDD + número, somente dígitos.

## Imagens e direitos
A logo veio do material fornecido para o protótipo. As três fotografias de Petrópolis são de **Tavelini**, hospedadas no Wikimedia Commons e licenciadas sob **CC BY-SA 4.0**. São referências visuais, não trabalhos da Petrodrone:
- [Petrópolis, a Catedral e as Montanhas](https://commons.wikimedia.org/wiki/File:Petrópolis,_a_Catedral_e_as_Montanhas.png)
- [Museu Imperial e Entorno — Vista aérea](https://commons.wikimedia.org/wiki/File:Museu_Imperial_e_Entorno_-_Vista_aérea.jpg)
- [Catedral de São Pedro de Alcântara e Av. Koeler em Vista Aérea](https://commons.wikimedia.org/wiki/File:Catedral_de_São_Pedro_de_Alcântara_e_Av._Koeler_em_Vista_Aérea.png)
- [Texto da licença CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)

As fotos são carregadas externamente do Wikimedia Commons. Para a versão de apresentação ao cliente, substituir por fotos e vídeos originais da Petrodrone, autorizados pelo responsável. Não usar materiais de terceiros como se fossem portfólio próprio.

## Informações a confirmar antes da publicação oficial
- WhatsApp e demais contatos comerciais.
- Autorização de uso da marca e da logo em produção.
- Documentação atual da certificação ANAC/DECEA.
- Autorização e seleção de vídeos/fotografias reais.
- Confirmação dos dados de audiência e da referência à entrevista no Tribuna Cast.
- Área de atendimento, serviços finais, termos e política de privacidade, se houver coleta de dados.
