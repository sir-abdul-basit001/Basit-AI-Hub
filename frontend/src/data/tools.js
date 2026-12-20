import { PenLine, Lightbulb, PanelsTopLeft, Mail, WandSparkles, Code2, Megaphone } from 'lucide-react';
export const tools = [
  { id:'content', name:'AI Content Generator', description:'Create articles, product copy and social content.', icon:PenLine, placeholder:'Describe the content you need...' },
  { id:'business-ideas', name:'Business Idea Generator', description:'Explore opportunities, customers and revenue models.', icon:Lightbulb, placeholder:'Describe your interests, skills or market...' },
  { id:'website-planner', name:'Website Planner', description:'Turn a concept into a sitemap and development plan.', icon:PanelsTopLeft, placeholder:'Describe the website you want to build...' },
  { id:'email', name:'Email Writer', description:'Draft clear professional and personal emails.', icon:Mail, placeholder:'Describe the recipient, purpose and key points...' },
  { id:'prompt', name:'Prompt Generator', description:'Build structured prompts for better AI results.', icon:WandSparkles, placeholder:'Describe the task or paste your rough prompt...' },
  { id:'code', name:'Code Assistant', description:'Generate, explain, debug and review code.', icon:Code2, placeholder:'Paste code or explain the programming task...' },
  { id:'marketing', name:'Marketing Assistant', description:'Plan campaigns, messaging, SEO and audience strategy.', icon:Megaphone, placeholder:'Describe your product, audience and marketing goal...' }
];
