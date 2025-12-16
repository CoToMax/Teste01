import catMeme from '@assets/generated_images/funny_confused_cat_meme_illustration.png';
import dogeMeme from '@assets/generated_images/doge_style_shiba_inu_colorful.png';
import codingMeme from '@assets/generated_images/coding_frustration_stick_figure.png';
import successMeme from '@assets/generated_images/success_kid_victory_pose_abstract.png';

export interface Meme {
  id: string;
  title: string;
  imageUrl: string;
  ocrContent: string;
  explanation: string;
  culturalReference: string;
  trend: string;
  comment: string;
  tags: string[];
  date: string;
  instagramProfile: string;
}

export const memes: Meme[] = [
  {
    id: "1",
    title: "Confused Cat Logic",
    imageUrl: catMeme,
    ocrContent: "Mounjaro emagrece porque depois de vc comprar ele, vc fica sem dinheiro pra comprar comida\n\nJulius Sincero",
    explanation: "A piada brinca com o alto preço do medicamento Mounjaro, sugerindo humoristicamente que a pessoa emagrece porque fica sem dinheiro para comprar comida. A assinatura 'Julius Sincero' reforça o humor por fazer referência ao personagem conhecido por ser extremamente econômico.",
    culturalReference: "O meme faz referência ao personagem Julius, famoso por piadas relacionadas a economia extrema. Também menciona o Mounjaro, medicamento real usado para emagrecimento e que se tornou assunto popular no Brasil.",
    trend: "Memes envolvendo Mounjaro e medicamentos de emagrecimento estão em alta devido ao aumento do uso e do preço desses produtos.",
    comment: "Se até o Julius está achando caro, é porque o bolso realmente sente! Humor que dói no orçamento.",
    tags: ["humor", "julius", "economia", "mounjaro", "dieta"],
    date: "2024-03-15",
    instagramProfile: "@programmer_humor"
  },
  {
    id: "2",
    title: "Vaporwave Doge",
    imageUrl: dogeMeme,
    ocrContent: "Much Aesthetic. Very Neon. Wow.",
    explanation: "A modern reinterpretation of the classic Doge meme, mixing it with Vaporwave aesthetics.",
    culturalReference: "Doge (Shiba Inu) + Vaporwave art style (80s/90s nostalgia).",
    trend: "Retro-futurism revival",
    comment: "The colors on this are oddly satisfying.",
    tags: ["doge", "vaporwave", "aesthetic", "shiba"],
    date: "2024-03-14",
    instagramProfile: "@abstract_doge"
  },
  {
    id: "3",
    title: "Spaghetti Code Struggles",
    imageUrl: codingMeme,
    ocrContent: "I'll just fix this one bug... *rewrites entire backend*",
    explanation: "A stick figure representing the frustration of 'yak shaving' in development.",
    culturalReference: "Rage comics descendant, minimalist stick figure humor.",
    trend: "Minimalist relatable comics",
    comment: "Every junior dev's nightmare.",
    tags: ["bug", "fix", "developer", "struggle"],
    date: "2024-03-12",
    instagramProfile: "@dev_life_daily"
  },
  {
    id: "4",
    title: "Abstract Victory",
    imageUrl: successMeme,
    ocrContent: "Code runs on first try",
    explanation: "An abstract, geometric take on the 'Success Kid' feeling.",
    culturalReference: "Success Kid meme evolution into abstract art.",
    trend: "Abstract meme art",
    comment: "A rare but powerful feeling.",
    tags: ["success", "win", "coding", "abstract"],
    date: "2024-03-10",
    instagramProfile: "@geometric_memes"
  },
  {
    id: "5",
    title: "Friday Deploy",
    imageUrl: catMeme,
    ocrContent: "Deploying to production on Friday at 5pm",
    explanation: "The cat looks worried because friday deploys are notoriously dangerous.",
    culturalReference: "IT superstitious/best practices humor.",
    trend: "Corporate IT culture",
    comment: "Do not do it. Just go home.",
    tags: ["friday", "deploy", "production", "danger"],
    date: "2024-03-08",
    instagramProfile: "@sysadmin_tears"
  },
  {
    id: "6",
    title: "CSS Is Awesome",
    imageUrl: codingMeme,
    ocrContent: "div { center: true; } // if only it were this easy",
    explanation: "Mocking the complexity of centering things in CSS.",
    culturalReference: "CSS centering jokes.",
    trend: "Frontend struggles",
    comment: "Flexbox saved us all.",
    tags: ["css", "frontend", "design", "joke"],
    date: "2024-03-05",
    instagramProfile: "@css_crimes"
  },
  {
    id: "7",
    title: "Git Merge Conflict",
    imageUrl: catMeme,
    ocrContent: "git merge main -> CONFLICT (content): Merge conflict in file.txt",
    explanation: "The panic of seeing merge conflicts right before a deadline.",
    culturalReference: "Developer daily struggles.",
    trend: "Version control humor",
    comment: "Always pull before you push.",
    tags: ["git", "coding", "conflict", "dev"],
    date: "2024-03-04",
    instagramProfile: "@git_disasters"
  },
  {
    id: "8",
    title: "Works on My Machine",
    imageUrl: dogeMeme,
    ocrContent: "It works on my machine. *Closes ticket*",
    explanation: "The classic excuse when a bug cannot be reproduced locally.",
    culturalReference: "Classic developer catchphrase.",
    trend: "QA vs Dev rivalry",
    comment: "Docker fixes this (sometimes).",
    tags: ["bug", "works-on-my-machine", "qa", "dev"],
    date: "2024-03-03",
    instagramProfile: "@works_on_localhost"
  },
  {
    id: "9",
    title: "Dark Mode Everything",
    imageUrl: codingMeme,
    ocrContent: "Opening a light mode website at 3AM",
    explanation: "The physical pain of white screens in a dark room.",
    culturalReference: "Dark mode supremacy.",
    trend: "UI/UX preferences",
    comment: "My eyes are burning.",
    tags: ["darkmode", "ui", "design", "pain"],
    date: "2024-03-02",
    instagramProfile: "@dark_mode_users"
  },
  {
    id: "10",
    title: "Stack Overflow Copy Paste",
    imageUrl: successMeme,
    ocrContent: "When the code from 2013 works without changes",
    explanation: "Finding that one ancient forum post that solves your exact niche problem.",
    culturalReference: "Stack Overflow dependence.",
    trend: "Legacy code miracles",
    comment: "Thank you, random user123.",
    tags: ["stackoverflow", "coding", "help", "miracle"],
    date: "2024-03-01",
    instagramProfile: "@stack_overflow_hero"
  },
  {
    id: "11",
    title: "Infinite Loop",
    imageUrl: catMeme,
    ocrContent: "while(true) { panic(); }",
    explanation: "A visual representation of an infinite loop crashing the browser.",
    culturalReference: "Programming logic errors.",
    trend: "Computer science basics",
    comment: "There goes your RAM.",
    tags: ["loop", "crash", "coding", "fail"],
    date: "2024-02-28",
    instagramProfile: "@infinite_recursion"
  },
  {
    id: "12",
    title: "Client Requests",
    imageUrl: dogeMeme,
    ocrContent: "Can you make the logo bigger? And make it pop?",
    explanation: "Typical vague feedback from clients that designers hate.",
    culturalReference: "Freelancer nightmares.",
    trend: "Client-Designer relations",
    comment: "Define 'pop'.",
    tags: ["design", "client", "feedback", "freelance"],
    date: "2024-02-25",
    instagramProfile: "@client_from_hell"
  }
];
