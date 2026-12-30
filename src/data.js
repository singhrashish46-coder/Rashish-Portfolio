// Saara editable content yahin hai.
export const profile = {
  name: 'Rashish',
  year: 2027, // footer ka copyright year
  role: 'AI & Automation Engineer',
  age: 17, // birthday ke baad yeh dono update karna
  ageInWords: 'Seventeen',
  exam: 'XYZZ',
}

export const nav = [['about', 'About'], ['focus', 'Focus'], ['work', 'Projects'], ['lookbook', 'Lookbook'], ['contact', 'Contact']]

// Lookbook alag page hai, baaki sab isi page ke sections hain.
export const href = id => (id === 'lookbook' ? '#/lookbook' : `#${id}`)

// tags = topics, tools = apps ke links (jo use nahi karte, uski line hata do)
export const focusAreas = [
  {
    id: 'ai', title: 'AI & Automation',
    text: 'I use AI and automation to take repetitive work off people’s hands.',
    tags: ['Artificial intelligence', 'AI engineering', 'AI automation', 'AI systems', 'Lead generation', 'Useful tools'],
    tools: [['Claude', 'https://claude.ai'], ['ChatGPT', 'https://chatgpt.com'], ['Gemini', 'https://gemini.google.com'], ['Perplexity', 'https://www.perplexity.ai'], ['n8n', 'https://n8n.io']],
  },
  {
    id: 'dl', title: 'Deep Learning',
    text: 'I’ve worked with neural networks built from scratch, RNNs and Transformers: the models behind most of today’s AI.',
    tags: ['Neural networks from scratch', 'Forward and backpropagation', 'Gradient descent', 'Activation and loss functions', 'RNNs', 'Attention', 'Transformers', 'Model training'],
    tools: [['Python', 'https://www.python.org'], ['NumPy', 'https://numpy.org'], ['PyTorch', 'https://pytorch.org'], ['Hugging Face', 'https://huggingface.co'], ['Google Colab', 'https://colab.research.google.com']],
  },
  {
    id: 'fs', title: 'Full-Stack Development',
    text: 'I build both sides of a web app: what you see, what runs behind it and where the data lives.',
    tags: ['Front end', 'Back end', 'Databases', 'SQL and NoSQL', 'REST APIs', 'Authentication', 'Deployment', 'Web experiences'],
    tools: [['Claude Code', 'https://claude.com/claude-code'], ['GitHub', 'https://github.com'], ['React', 'https://react.dev'], ['Node.js', 'https://nodejs.org'], ['PostgreSQL', 'https://www.postgresql.org'], ['MongoDB', 'https://www.mongodb.com'], ['Vercel', 'https://vercel.com']],
  },
]

// Project add karne ke liye object daalo. Image public/ folder mein rakho.
// { title: '', category: '', description: '', tech: ['React'], image: '/naam.webp', live: '', github: '' }
// Lead gen project: photo aur link aa jaaye to neeche wali lines ko [] ke andar uncomment karo
// { title: 'Lead Generation Automation', category: 'AI & Automation',
//   description: 'A project I built that applies AI and automation to lead generation, taking the repetitive work out of it.',
//   tech: ['AI', 'Automation', 'Lead generation'], image: '/lead-gen.webp', live: '', github: '' }
export const projects = []

// ['Email', 'mailto:you@example.com'], ['GitHub', 'https://github.com/...']
export const links = []
