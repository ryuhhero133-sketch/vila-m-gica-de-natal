import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { ArrowRight, ArrowLeft, ChevronRight, Download, Printer, Heart, ShieldCheck, ShoppingBag, TreePine, Sparkles, Gift, Scissors, Star, X, MessageCircle, Check, FileText, Mail, Pause, Play, House, Users, PartyPopper } from 'lucide-react';
import { Button } from '@/components/ui/button';
import characters from '@/assets/personagens.png.asset.json';
import village from '@/assets/vila.png.asset.json';
import family from '@/assets/familia.png.asset.json';
import mariana from '@/assets/mariana.webp.asset.json';
import rafael from '@/assets/rafael.webp.asset.json';
import camila from '@/assets/camila.webp.asset.json';
import { ChristmasSnow } from '@/components/christmas-snow';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'Vila Mágica de Natal | Um Natal para criar juntos' },
    { name: 'description', content: 'Descubra a Vila Mágica de Natal: um kit digital natalino para imprimir, recortar e transformar momentos em família em memórias especiais.' },
    { property: 'og:title', content: 'Vila Mágica de Natal | Um Natal para criar juntos' },
    { property: 'og:description', content: 'Casinhas encantadas, personagens e brincadeiras de papel para celebrar a magia do Natal em família.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Index,
});

const slides = [
  { image: village.url, alt: 'Vila natalina ilustrativa com casinhas de papel e neve', eyebrow: 'PEQUENOS RECORTES. GRANDES MEMÓRIAS.', title: <>Vila Mágica<br />de Natal.<br /><em>A magia começa juntos.</em></>, description: 'Um mundo de papel, imaginação e carinho. Transforme o Natal em momentos que as crianças vão guardar para sempre.' },
  { image: characters.url, alt: 'Folha original de personagens natalinos para recortar', eyebrow: 'IMPRIMA. RECORTE. ENCANTE.', title: <>Um pedacinho<br />do Natal.<br /><em>Feito por vocês.</em></>, description: 'Casinhas encantadas e personagens especiais para dar vida a uma vila onde a imaginação da sua família é protagonista.' },
  { image: family.url, alt: 'Cena ilustrativa de mãe e crianças montando casinhas de papel juntas', eyebrow: 'MENOS TELAS. MAIS PRESENÇA.', title: <>O melhor presente<br />é estar perto.<br /><em>Vamos criar juntos?</em></>, description: 'Prepare a mesa, chame as crianças e deixe a criatividade entrar. Uma nova tradição natalina começa com um simples recorte.' },
];
const answers: Record<string, string> = {
  'O que vem no kit?': 'O material reúne a vila natalina para montar, personagens mágicos, missões do Papai Noel, cartinhas do Polo Norte e atividades. Você pode ver uma folha original na seção de personagens! 🎄',
  'É um produto físico?': 'Não. É um material digital em PDF para você imprimir e montar em casa. Nenhum produto físico é enviado. ✨',
  'Como montar a vila?': 'Imprima as folhas, recorte seguindo as linhas e dobre as bases. Separe papel, tesoura e cola. Um adulto deve acompanhar as crianças durante os recortes. ✂️',
  'Como comprar?': 'A compra ainda não está disponível: estamos preparando o preço, o pagamento e a entrega dos PDFs. Enquanto isso, você pode conhecer os materiais da vila. 🎁',
};

function Brand() { return <a className="brand" href="#inicio" aria-label="Vila Mágica de Natal, início"><TreePine className="brand-icon" strokeWidth={1.4} /><span className="brand-name">Vila Mágica<small>DE NATAL · FEITO DE ENCANTO</small></span></a>; }

function Index() {
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [chat, setChat] = useState(false);
  const [answer, setAnswer] = useState('Ho, ho, ho! Eu sou o Noel, seu ajudante natalino. O que você gostaria de descobrir sobre a nossa vila? 🎅');
  const [modal, setModal] = useState(false);
  const [cart, setCart] = useState(false);
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => setSlide(s => (s + 1) % slides.length), 5000);
    return () => window.clearInterval(timer);
  }, [paused]);
  useEffect(() => {
    if (!modal) return;
    const handler = (e: KeyboardEvent) => { if(e.key === 'Escape') setModal(false); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [modal]);
  const current = slides[slide] ?? slides[0];
  if (!current) return null;
  const openKit = () => { setCart(true); setModal(true); };
  return <>
    <ChristmasSnow />
    <div id="inicio" className="announcement"><Sparkles size={12} /> O Natal mais especial começa com um momento juntos <span>✦</span> Kit digital para imprimir</div>
    <header className="header container"><Brand /><nav className="navigation" aria-label="Navegação principal"><a href="#inicio">Início</a><a href="#colecao">Nossa coleção</a><a href="#magia">A magia da vila</a><a href="#duvidas">Dúvidas</a></nav><div className="header-actions"><Button variant="ghost" size="icon" className="wishlist" aria-label="Conhecer o kit favorito" onClick={openKit}><Heart /></Button><div className="cart-wrap"><Button variant="ghost" size="icon" aria-label="Abrir sacola" onClick={() => setModal(true)}><ShoppingBag /></Button>{cart && <span className="cart-count">1</span>}</div><Button onClick={openKit} size="sm">Quero a magia <Sparkles size={13} /></Button></div></header>
    <main>
      <section className="hero" aria-label="Destaques natalinos">
        {slides.map((item, index) => <img key={item.image} className={`hero-image ${index === slide ? 'is-active' : ''} ${index === 1 ? 'paper-slide' : ''}`} src={item.image} alt={item.alt} aria-hidden={index !== slide} />)}
        <div className="hero-shade" />
        <div className="container hero-content"><div className="eyebrow"><Star size={13} />{current.eyebrow}</div><h1 className="display">{current.title}</h1><p className="hero-description">{current.description}</p><Button size="lg" onClick={() => document.getElementById('colecao')?.scrollIntoView({behavior:'smooth'})}>Descobrir minha vila de Natal <ArrowRight /></Button><p className="hero-note"><Download size={12}/> 100% digital <span>·</span> Imprima e monte em casa <span>·</span> Feito para criar juntos</p><span className="hero-note">Cenário ilustrativo · Confira a folha original nos personagens</span></div>
        <div className="hero-controls container"><div className="hero-dots">{slides.map((_,i)=><Button key={i} variant="ghost" className={slide === i ? 'active' : ''} aria-label={`Mostrar destaque ${i+1}`} aria-pressed={slide === i} onClick={()=>setSlide(i)} />)}</div><div className="hero-arrows"><Button variant="ghost" size="icon" aria-label={paused ? "Retomar carrossel" : "Pausar carrossel"} aria-pressed={paused} onClick={() => setPaused(p => !p)}>{paused ? <Play /> : <Pause />}</Button><Button variant="ghost" size="icon" aria-label="Destaque anterior" onClick={()=>setSlide(s=>(s+2)%3)}><ArrowLeft /></Button><Button variant="ghost" size="icon" aria-label="Próximo destaque" onClick={()=>setSlide(s=>(s+1)%3)}><ArrowRight /></Button></div></div>
      </section>
      <section className="benefits"><div className="container benefit-grid">{[{icon:House,title:'Um mundo em PDF',text:'Seu Natal começa no papel'},{icon:Printer,title:'Imprima em casa',text:'Folhas A4, do seu jeito'},{icon:Users,title:'Memórias em família',text:'Mais presença, menos telas'},{icon:PartyPopper,title:'Magia em cada detalhe',text:'Para criar, brincar e encantar'}].map(b=><div className="benefit" key={b.title}><span className="benefit-icon"><b.icon/></span><div><strong>{b.title}</strong><span>{b.text}</span></div></div>)}</div></section>
      <section id="colecao" className="section container"><div className="section-heading"><div className="eyebrow"><Gift size={13}/> NOSSA COLEÇÃO DE ENCANTOS</div><h2 className="display">Um Natal inteiro de possibilidades</h2><p>Conheça os pequenos encantos que fazem parte do kit Vila Mágica de Natal.</p></div><div className="products">
        <article className="product"><div className="product-visual"><span className="product-tag">O coração da nossa vila</span><img src={village.url} alt="Casinhas de uma vila natalina de papel" /></div><div className="product-body"><div className="eyebrow">KIT DIGITAL · PDF PARA IMPRIMIR</div><h3>Minha primeira vila encantada</h3><p>Casinhas encantadas para recortar, montar e criar seu próprio cenário de Natal.</p><Button onClick={openKit}>Conhecer o kit completo <ArrowRight /></Button></div></article>
        <article className="product"><div className="product-visual characters"><span className="product-tag green">Incluído no kit</span><img src={characters.url} alt="Página original A4 com trenó, alces, duende, anjo, pinguim e quebra-nozes" /></div><div className="product-body"><div className="eyebrow">PERSONAGENS · RECORTE E MONTE</div><h3>Pequenos amigos, grandes histórias</h3><p>Duendes, alces e outros personagens para dar vida às aventuras da sua vila.</p><Button variant="outline" onClick={openKit}>Ver os personagens <ChevronRight /></Button></div></article>
        <article className="product"><div className="product-visual"><span className="product-tag green">Incluído no kit</span><div className="paper-scene" aria-label="Ilustração de cartinhas natalinas"><div className="paper-letter"><Mail size={26}/><h4>Querido<br/>Papai Noel...</h4><p>Um pouquinho de carinho,<br/>um montão de imaginação.</p></div><div className="paper-letter"><Star size={28}/><h4>Uma missão<br/>de Natal</h4><p>A magia está nos pequenos<br/>gestos que fazemos juntos.</p></div></div></div><div className="product-body"><div className="eyebrow">CARTINHAS · MISSÕES · ATIVIDADES</div><h3>Surpresas do Polo Norte</h3><p>Cartinhas e atividades natalinas para a brincadeira continuar além das casinhas.</p><Button variant="outline" onClick={openKit}>Descobrir as surpresas <ChevronRight /></Button></div></article>
      </div></section>
      <section id="magia" className="section story-band"><div className="container story-grid"><img className="story-image" src={village.url} alt="Uma pequena vila de Natal artesanal sobre a mesa"/><div className="story-content"><div className="eyebrow text-primary"><Sparkles size={14}/> O QUE TORNA NOSSA VILA ESPECIAL</div><h2 className="display">Não é só papel.<br/>É tempo de qualidade.</h2><p>É a mesa cheia de recortes. A alegria de ver a primeira casinha pronta. Uma história inventada entre primos. E aquela lembrança que fica muito depois do Natal.</p><div className="story-list"><div><Check/> Um convite para soltar a criatividade</div><div><Check/> Um projeto para filhos, enteados, sobrinhos e primos</div><div><Check/> Uma vila que ganha o jeitinho da sua família</div></div></div></div></section>
      <section id="comentarios" className="section container"><div className="section-heading"><div className="eyebrow"><Heart size={13}/> MENOS TELAS, MAIS HISTÓRIAS JUNTOS</div><h2 className="display">Imagine as memórias da sua família.</h2><p>Comentários e fotos fictícios para ilustrar momentos em família. Não representam compradores reais nem resultados comprovados.</p></div><div className="moments">{[
        {name:'Mariana',role:'Mãe de dois pequenos · Perfil fictício',image:mariana.url,theme:'A alegria de criar juntos',icon:Heart,quote:'“A melhor parte seria ver meus filhos orgulhosos de cada casinha. Uma tarde de recortes, risadas e histórias que só eles poderiam inventar!”'},
        {name:'Rafael',role:'Pai e tio · Perfil fictício',image:rafael.url,theme:'Uma pausa nas telas',icon:Users,quote:'“Já imagino o tablet de lado e as crianças reunidas à mesa. Meus filhos e sobrinhos criando uma vila juntos: é esse tipo de diversão que quero no nosso Natal.”'},
        {name:'Camila',role:'Uma família cheia de primos · Perfil fictício',image:camila.url,theme:'A magia pode continuar',icon:Sparkles,quote:'“Cada primo com sua casinha, cada personagem com uma história. Adoraria transformar isso em tradição — e descobrir novos encantos nos próximos lançamentos da Vila!”'},
      ].map(m=><article className="moment" key={m.name}><div className="moment-profile"><img src={m.image} alt={`Retrato fictício de ${m.name}`} loading="lazy"/><div><strong>{m.name}</strong><span>{m.role}</span></div></div><div className="moment-theme"><m.icon/>{m.theme}</div><blockquote>{m.quote}</blockquote><p>Comentário ilustrativo · Experiência imaginada</p></article>)}</div></section>
      <section className="section bg-muted"><div className="container"><div className="section-heading"><div className="eyebrow"><Scissors size={13}/> DO PAPEL À IMAGINAÇÃO</div><h2 className="display">A magia acontece em três passos</h2></div><div className="steps">{[{title:'Imprima seu kit',text:'Use folhas A4 e escolha os elementos que vão fazer parte da sua vila.'},{title:'Recorte e monte',text:'Prepare tesoura e cola. As crianças criam, e um adulto acompanha os recortes.'},{title:'Brinque e crie memórias',text:'Monte o cenário, invente histórias e celebre o prazer de estar juntos.'}].map((s,i)=><div key={s.title}><div className="step-number">0{i+1}</div><h3>{s.title}</h3><p>{s.text}</p></div>)}</div></div></section>
      <section id="duvidas" className="section container"><div className="section-heading"><div className="eyebrow">PODEMOS AJUDAR?</div><h2 className="display">Antes de começar a magia</h2></div><div className="faq">{[{q:'Vou receber um produto físico?',a:'Não. O kit é digital, em PDF. Você imprime as folhas e monta as peças em casa. Papel, tesoura, cola e impressão não estão incluídos.'},{q:'Preciso de uma impressora especial?',a:'As páginas são feitas para folhas A4. Você pode imprimir em casa ou em uma gráfica. A impressão colorida ajuda a preservar os detalhes natalinos.'},{q:'As crianças podem montar sozinhas?',a:'A montagem pode ser uma atividade em família. Um adulto deve acompanhar o uso da tesoura e ajudar nos recortes e nas dobras quando necessário.'},{q:'O que faz parte da Vila Mágica de Natal?',a:answers['O que vem no kit?'] ?? ''},{q:'Como faço para comprar e receber os PDFs?',a:'A loja está em preparação. O preço, o pagamento e a entrega dos arquivos serão disponibilizados quando a oferta estiver pronta.'}].map(f=><details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div></section>
      <section className="final-band"><Sparkles className="mx-auto text-gold" size={24}/><h2 className="display">O Natal mais mágico é o que criamos juntos.</h2><p>Uma vila de papel. Infinitas histórias. E a sua família no centro de tudo.</p><Button size="lg" onClick={openKit}>Quero criar essas memórias <ArrowRight/></Button></section>
    </main>
    <footer className="footer container"><Brand/><p>© 2026 Vila Mágica de Natal. Feito de carinho e imaginação.</p><span>Produto digital · Nenhum item físico é enviado</span></footer>
    <div className="chat-launcher">{!chat && <span className="chat-label">Uma ajudinha do Noel? 🎅</span>}<Button aria-label={chat?'Fechar atendente natalino':'Conversar com o Noel'} onClick={()=>setChat(!chat)}>{chat?<X/>:<MessageCircle/>}</Button></div>
    {chat && <aside className="chat-panel" aria-label="Atendente natalino"><div className="chat-head"><div><strong>🎅 Noel, seu ajudante</strong><p>Guia automático da Vila Mágica</p></div><Button variant="ghost" size="icon" aria-label="Fechar conversa" onClick={()=>setChat(false)}><X/></Button></div><div className="chat-body"><p className="chat-answer" aria-live="polite">{answer}</p><div className="chat-options">{Object.keys(answers).map(q=><Button variant="outline" key={q} onClick={()=>setAnswer(answers[q] ?? '')}>{q}<ChevronRight/></Button>)}</div></div></aside>}
    {modal && <div className="modal-backdrop" onClick={()=>setModal(false)}><section className="kit-modal" role="dialog" aria-modal="true" aria-labelledby="kit-title" onClick={e=>e.stopPropagation()}><Button className="modal-close" variant="ghost" size="icon" aria-label="Fechar detalhes do kit" autoFocus onClick={()=>setModal(false)}><X/></Button><div className="eyebrow text-primary"><Gift size={15}/> SEU NATAL COMEÇA AQUI</div><h2 id="kit-title" className="display">Kit Vila Mágica de Natal</h2><p>Um kit digital para imprimir, recortar, montar e brincar juntos.</p><div className="modal-kit"><img src={characters.url} alt="Personagens do kit"/><div><strong>Vila, personagens e atividades</strong><p>Formato PDF · Folhas A4<br/>Nenhum produto físico enviado</p></div></div><p className="modal-status"><ShieldCheck size={17} className="inline mr-2"/>A magia está sendo preparada! O preço, o pagamento e a entrega dos PDFs ainda não estão disponíveis.</p><Button variant="outline" onClick={()=>setModal(false)}>Continuar conhecendo a vila <ArrowRight/></Button></section></div>}
  </>;
}
