import { createFileRoute } from '@tanstack/react-router';
import { Experience } from '@/components/nuviluna';
export const Route = createFileRoute('/criar')({
 validateSearch: (search: Record<string, unknown>): { q?: string; category?: string } => ({ ...(typeof search['q'] === 'string' ? { q: search['q'] } : {}), ...(typeof search['category'] === 'string' ? { category: search['category'] } : {}) }),
 head: () => ({meta:[{title:'Crie uma aventura personalizada | Nuviluna'},{name:'description',content:'Histórias infantis para ouvir e ler em família. Descubra aventuras acolhedoras e uma nova forma de terminar o dia.'},{property:'og:title',content:'Crie uma aventura personalizada | Nuviluna'},{property:'og:description',content:'Pequenas histórias, grandes sonhos. Uma experiência de áudio e leitura para a sua família.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
 component: Page,
});
function Page() {const search=Route.useSearch();const navigate=Route.useNavigate();return <Experience screen="create" q={search.q ?? ''} category={search.category ?? 'Todas'} onFilter={(q,category)=>{void navigate({to:'.',search:{...(q?{q}:{}),...(category!=='Todas'?{category}:{})},replace:true});}}/>;}
