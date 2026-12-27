import type { Metadata } from "next";
import Link from "next/link";

const url = "https://alokdas.com.np/passions/telkot-homestay-model";
const title = "The Telkot Transformation: Community Homestay Development in Nepal";
const description = "Alok Das recalls helping Bastola Gaun develop the Nagarkot Community Homestay model, its shared hospitality practices, the 2015 earthquake and lessons for local tourism entrepreneurs.";

export const metadata: Metadata = {
  title: title + " | Alok Das",
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "article", images: ["/og.png"] },
  twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
};

const chapters = [
  {id:"potential", title:"1. Seeing potential in a place people passed through", paragraphs:[
    "My visits to the hills around Kathmandu began as a way to spend time in nature. On one of those visits, I stopped in Telkot, along the road from Bhaktapur to Nagarkot. Bastola Gaun had traditional houses, farms, forest and views across the surrounding hills. Visitors passed through, but in my experience few had a reason to spend much time there.",
    "The landscape was already valuable. What interested me was whether the residents could turn their existing resources and knowledge into a locally owned tourism experience, rather than relying only on passing traffic."
  ]},
  {id:"green-cottage", title:"2. A conversation at Green Cottage", paragraphs:[
    "One of the people I met invited me to visit his roadside restaurant. Over time I became a regular visitor to Green Cottage. A conversation about his plans to seek work in Korea made me think more seriously about the opportunities available in his own village.",
    "I encouraged him and other local entrepreneurs to explore what they could offer visitors beyond a meal or a short roadside break. The idea was not to build a conventional hotel, but to give people a reason to stay, experience the village and spend money with local families."
  ]},
  {id:"community", title:"3. Building confidence and a shared business model", paragraphs:[
    "Convincing residents was not easy. They had watched tourists pass through for years. I encouraged local people to identify attractions themselves and to visit the Nepal Tourism Board to learn about homestay requirements.",
    "According to my recollection, 17 of the village's 23 households agreed to participate. The families developed a system of taking turns accommodating guests and agreed on service standards, prices and packages. The local community did the work of turning the idea into a functioning hospitality product.",
    "I remember selling my only computer, which was also my means of earning a living, during my efforts to demonstrate the potential of the idea. This was a personal commitment, not a claim to sole ownership of the initiative."
  ]},
  {id:"experiences", title:"4. Developing reasons to stay", paragraphs:[
    "The residents identified natural springs, walking routes, sunrise views, Jalpa Devi Temple, local agricultural activities, food and handicrafts. These were assets that could form the basis of visitor experiences. Accommodation improvements and practical hospitality standards were equally important.",
    "A community homestay is more than a collection of rooms. The experience depends on cooperation, reliable service, clear expectations and the involvement of the people who live there. These lessons still inform how I approach hospitality consulting."
  ]},
  {id:"earthquake", title:"5. When the earth shook", paragraphs:[
    "The earthquake of 25 April 2015 disrupted the community's journey. Historical photographs in my archive show damaged roofs, collapsed walls and deep cracks in houses identified as homestay units in Bastola Gaun.",
    "The disaster also influenced my interest in tree plantation. In the aftermath I witnessed landslides and the loss of trees on hillsides, which helped inspire my One Million Trees initiative.",
    "Recovery belongs to the families who lived through it. The photographs document physical damage, not the full human or financial cost of the disaster."
  ]},
  {id:"regional", title:"6. Recovery and regional recognition", paragraphs:[
    "A surviving programme banner records the Home Stay Visit Programme associated with the SAARC Regional Workshop on Rural Tourism, dated 2–3 June 2016 in Kathmandu. It names Nagarkot Community Home Stay, Bastola Gaun, as the local management organization.",
    "In my recollection, community members continued developing their hospitality knowledge, and some later shared their experience with other communities in Nepal. More recent photographs show newer buildings and the Nagarkot Community Homestay identity.",
    "The banner is evidence of the named programme, not proof of delegate attendance or an award. I did not collect household balance sheets, so I cannot quantify income growth attributable to the project."
  ]},
  {id:"lessons", title:"7. Lessons for hospitality entrepreneurs today", paragraphs:[
    "Start with the resources and skills that already exist. Identify what makes a stay distinctive, prepare the accommodation and agree on clear service standards before promoting it.",
    "A shared hospitality model also needs fair reservation allocation, transparent prices, guest communication and ongoing training. Digital booking platforms and property management tools can support these processes, but they cannot replace a well-prepared product or local ownership.",
    "Telkot remains an important part of my professional journey. Today I apply these principles when helping independent properties prepare for guests, establish online listings and improve their operational systems."
  ]}
];

export default function TelkotPage() {
  return <main style={{maxWidth:1100, margin:"0 auto", padding:"clamp(24px,5vw,64px) 20px"}}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({"@context":"https://schema.org","@type":"Article","@id":url+"#article",headline:title,description,url,mainEntityOfPage:url,inLanguage:"en",author:{"@type":"Person","@id":"https://alokdas.com.np/#alok-das",name:"Alok Das",url:"https://alokdas.com.np/"},about:[{"@type":"Thing",name:"Community-based tourism"},{"@type":"Place",name:"Bastola Gaun, Telkot, Bhaktapur, Nepal"}]})}} />
    <article style={{maxWidth:780,margin:"0 auto"}}>
      <p className="kicker">Field notes · Community tourism · Nepal</p>
      <h1>The Telkot Transformation</h1>
      <p style={{fontSize:"1.25rem",lineHeight:1.5}}>A firsthand journey of community tourism, entrepreneurship and resilience in Nepal.</p>
      <p>By <Link href="/#about">Alok Das</Link> · An evolving historical account</p>
      <div className="service-terms"><h2 style={{fontSize:"1.25rem"}}>At a glance</h2><p><strong>Location:</strong> Bastola Gaun, Telkot, Bhaktapur, Nepal.</p><p><strong>Initial participation:</strong> 17 of 23 households, as recalled by the author.</p><p><strong>Approach:</strong> Community-led homestays, rotational guest allocation, shared standards and local experiences.</p></div>
      <nav aria-label="Article chapters" style={{display:"block",margin:"32px 0"}}><h2 style={{fontSize:"1.3rem"}}>Explore the story</h2><ol style={{display:"grid",gap:10,paddingLeft:24}}>{chapters.map(c=><li key={c.id}><a href={"#"+c.id} style={{textDecoration:"underline"}}>{c.title.replace(/^\d+\. /,"")}</a></li>)}</ol></nav>
      {chapters.map(c=><section key={c.id} id={c.id} style={{margin:"40px 0",lineHeight:1.8}}><h2 style={{fontSize:"clamp(1.35rem,3vw,1.9rem)",lineHeight:1.3,marginBottom:16}}>{c.title}</h2>{c.paragraphs.map(p=><p key={p} style={{margin:"0 0 16px"}}>{p}</p>)}</section>)}
      <aside className="service-terms"><h2 style={{fontSize:"1.25rem"}}>About this account</h2><p>This feature is adapted from my unpublished manuscript, The Telkot Transformation, and historical material in my personal archive. It is a firsthand account rather than an independent impact study. Further photographs, dates, community perspectives and records will be added when available. I acknowledge the contributions of the residents who developed and sustained the homestay initiative.</p></aside>
      <section style={{marginTop:40}}><h2 style={{fontSize:"1.5rem"}}>Applying these lessons today</h2><p>Explore practical support for independent accommodation owners in Nepal.</p><div className="hero-actions"><Link className="button button-primary" href="/airbnb-listing-nepal">Airbnb listing assistance</Link><Link className="button button-secondary" href="/hotel-growth">Hospitality consulting</Link><Link className="button button-secondary" href="/hotel-training">Host and team training</Link></div></section>
    </article>
  </main>;
}
