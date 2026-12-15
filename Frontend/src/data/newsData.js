import aiRotisImage from '../assets/news/ai-rotis.svg';
import nipahFactsImage from '../assets/news/nipah-facts.svg';
import metaProbeImage from '../assets/news/meta-probe.svg';
import deepfakePibImage from '../assets/news/deepfake-pib.svg';
import modiTourImage from '../assets/news/modi-tour.svg';
import incenseImage from '../assets/news/incense.svg';
import bulletTrainImage from '../assets/news/bullet-train.svg';
import genzAiImage from '../assets/news/genz-ai.svg';
import binsImage from '../assets/news/bins.svg';
import digitalArrestImage from '../assets/news/digital-arrest.svg';
import aiFireImage from '../assets/news/ai-fire.svg';

export const NEWS_CATEGORIES = [
  'All News',
  'India',
  'World',
  'Technology',
  'Politics',
  'Fact Check',
  'Social Media & Misinformation',
];

export const TRUSTED_SOURCE = 'The Times of India';

// Every news illustration is drawn on a 16:9 canvas (1200 x 675). The cards and the
// article page reuse this so the reserved space cannot drift from the artwork.
export const NEWS_IMAGE_SIZE = { width: 1200, height: 675 };

export const newsArticles = [
  {
    id: 'toi-ai-rotis',
    slug: 'ai-generated-roti-video-defending-india',
    headline:
      '“No one makes rotis like this here”: US woman strongly defends India and says foreigners should STOP making wrong assumptions based on misleading AI-generated videos',
    category: 'Social Media & Misinformation',
    publishedAt: '2026-12-10T00:04:00+05:30',
    displayDate: 'December 10, 2026',
    displayTime: '12:04 AM IST',
    image: aiRotisImage,
    imageAlt:
      'Illustration of a smartphone showing an AI-generated roti video with a warning sparkle',
    summary:
      'An American woman living in Delhi has pushed back against a viral clip that appears to show rotis being rolled on a man’s bare stomach, saying the video is AI-generated and feeds misleading assumptions about India.',
    detail: [
      'The article reports on Kristen Fischer, who grew up in Colorado Springs and now lives in Delhi, responding to a viral clip that appears to show a man rolling rotis on his bare stomach amid rubbish. The video drew more than 28 million views in a few days.',
      'Fischer says the scene is not how rotis are made and describes the clip as AI-generated. She argues that such posts distort how foreigners perceive India and can create unfair stereotypes. TOI presents her comments while noting the wider problem of misleading AI video circulating online.',
    ],
    keyTakeaways: [
      'A viral clip showing rotis rolled on a man’s bare stomach drew more than 28 million views in a few days.',
      'Kristen Fischer, an American living in Delhi, says the video is AI-generated and does not reflect everyday Indian food practices.',
      'The article connects the clip to a wider pattern of misleading AI videos shaping how people abroad see India.',
    ],
    whyItMatters:
      'A single shocking clip can travel millions of times before anyone checks it. This story shows why viewers should ask whether a video is real, who made it, and what impression it is designed to create.',
    source: TRUSTED_SOURCE,
    sourceUrl:
      'https://timesofindia.indiatimes.com/etimes/trending/no-one-makes-rotis-like-this-here-us-woman-strongly-defends-india-and-says-foreigners-should-stop-making-wrong-assumptions-based-on-misleading-ai-generated-videos/articleshow/136556530.cms',
    keywords: ['AI-generated video', 'India', 'rotis', 'misinformation', 'social media', 'Delhi', 'viral video'],
    featured: true,
    homeLabel: '📱 Viral AI roti video sparks misinformation debate',
  },
  {
    id: 'toi-nipah-myths',
    slug: 'nipah-virus-myths-and-facts',
    headline: 'Nipah virus: Is it airborne, can fruits cause infection? 7 myths and facts explained',
    category: 'India',
    publishedAt: '2026-12-10T13:21:00+05:30',
    displayDate: 'December 10, 2026',
    displayTime: '1:21 PM IST',
    image: nipahFactsImage,
    imageAlt: 'Illustration of a shield, virus particles and fruit with a fact-check tick',
    summary:
      'As Telangana monitors Nipah cases, TOI separates seven common myths from the evidence on transmission, fruit safety, masks and close contact.',
    detail: [
      'TOI’s explainer responds to renewed Nipah concerns in Telangana by outlining seven myths and the evidence around each. It explains that Nipah is a zoonotic virus that can pass from animals to people and, through close contact, from person to person.',
      'The article covers fruit safety, mask use, transmission and prevention, and points readers to WHO estimates and public-health guidance. It is an explainer about known risks and precautions, not a claim that a particular treatment works.',
    ],
    keyTakeaways: [
      'Nipah can spread person to person through close contact with an infected person.',
      'Fruit is not automatically unsafe, but it should be washed and peeled; avoid raw date palm sap and fruit with signs of bat damage.',
      'Nipah does not spread through the air as efficiently as Covid-19, and outdoor mask mandates are not the general advice in the article.',
    ],
    whyItMatters:
      'Health misinformation can amplify fear during an outbreak. Clear, sourced explanations help people take sensible precautions without stigmatising patients or avoiding healthy foods.',
    source: TRUSTED_SOURCE,
    sourceUrl:
      'https://timesofindia.indiatimes.com/india/nipah-virus-is-it-airborne-can-fruits-cause-infection-7-myths-and-facts-explained/articleshow/136614821.cms',
    keywords: ['Nipah virus', 'Telangana', 'health misinformation', 'myths', 'fruit bats', 'WHO'],
    homeLabel: '🩺 Nipah myths busted: what the evidence says',
  },
  {
    id: 'toi-meta-probe',
    slug: 'uk-probe-meta-whatsapp-ai',
    headline: 'Weeks after ‘Muse’ rollout in the UK, Britain launches probe into Meta over WhatsApp AI rules',
    category: 'Technology',
    publishedAt: '2026-12-09T23:50:00+05:30',
    displayDate: 'December 9, 2026',
    displayTime: '11:50 PM IST',
    image: metaProbeImage,
    imageAlt: 'Illustration of chat bubbles, an AI chip and a verification shield',
    summary:
      'Britain’s competition regulator is investigating whether Meta unfairly favours its own AI assistant, Muse, while limiting rival AI tools on WhatsApp.',
    detail: [
      'The Competition and Markets Authority opened a formal investigation into Meta after the company launched its Muse AI assistant in the UK and moved to block or reverse access for several rival AI agents on WhatsApp.',
      'The regulator is concerned about consumer choice and competition in the emerging AI assistant market, and says it may impose interim measures while the investigation continues. Meta disputes the need for intervention, saying people can reach other AI tools through app stores, devices, websites and partnerships. No final finding has been made.',
    ],
    keyTakeaways: [
      'The CMA has opened a formal investigation into Meta’s WhatsApp AI rules.',
      'The regulator is examining whether Meta is favouring Muse and shutting out competing AI assistants.',
      'Meta says users have many other ways to reach rival AI tools and that the CMA need not intervene.',
    ],
    whyItMatters:
      'As AI assistants become a gateway to information, the rules governing which tools people can use matter. The case could shape how open or closed the next generation of messaging-based AI becomes.',
    source: TRUSTED_SOURCE,
    sourceUrl:
      'https://timesofindia.indiatimes.com/technology/tech-news/weeks-after-muse-rollout-in-the-uk-britain-launches-probe-into-meta-over-whatsapp-ai-rules/articleshow/136602408.cms',
    keywords: ['Meta', 'WhatsApp', 'Muse', 'CMA', 'AI assistants', 'competition', 'UK'],
    homeLabel: '🤖 UK regulator probes Meta over WhatsApp AI',
  },
  {
    id: 'toi-pib-deepfakes',
    slug: 'pib-fact-check-ai-deepfakes-pm-ministers',
    headline: 'Govt fact-checks viral AI deepfakes of PM, ministers; points to Pakistani handles',
    category: 'Fact Check',
    publishedAt: '2026-07-25T10:45:00+05:30',
    displayDate: 'July 25, 2026',
    displayTime: '10:45 AM IST',
    image: deepfakePibImage,
    imageAlt: 'Illustration of a video call, an AI chip and a verification checkmark',
    summary:
      'The PIB Fact Check Unit has debunked AI-generated clips that falsely showed Prime Minister Narendra Modi and two Union ministers making threatening remarks.',
    detail: [
      'The PIB Fact Check Unit debunked AI-generated clips that appeared to show Prime Minister Narendra Modi making threatening remarks against protesters at Jantar Mantar over the NEET paper leak. It also flagged manipulated videos of education minister Dharmendra Pradhan and commerce minister Piyush Goyal.',
      'In a post on X, the unit said Pakistani propaganda accounts were circulating the clips. The article reports the government’s findings and the specific videos it identified.',
    ],
    keyTakeaways: [
      'PIB said the clips were AI-generated deepfakes, not real statements by the Prime Minister.',
      'The fact-check unit also flagged manipulated videos of two Union ministers.',
      'The government linked the circulation of the clips to Pakistani propaganda accounts.',
    ],
    whyItMatters:
      'Deepfakes of public figures can spread anger and confusion quickly. Official fact-checks give people a concrete way to check a clip before believing or forwarding it.',
    source: TRUSTED_SOURCE,
    sourceUrl:
      'https://timesofindia.indiatimes.com/india/govt-fact-checks-viral-ai-deepfakes-of-pm-ministers-points-to-pakistani-handles/articleshow/132619174.cms',
    keywords: ['PIB Fact Check', 'deepfake', 'Narendra Modi', 'Dharmendra Pradhan', 'Piyush Goyal', 'misinformation'],
    homeLabel: '🛡️ PIB flags AI deepfakes of PM and ministers',
  },
  {
    id: 'toi-modi-tour',
    slug: 'pm-modi-four-nation-tour',
    headline: '\'Will deepen India\'s strategic, economic ties\': PM Modi kicks off four-nation tour; what\'s on agenda',
    category: 'Politics',
    publishedAt: '2026-12-10T08:48:00+05:30',
    displayDate: 'December 10, 2026',
    displayTime: '8:48 AM IST',
    image: modiTourImage,
    imageAlt: 'Illustration of a globe with route pins, a plane and a location marker',
    summary:
      'Prime Minister Narendra Modi has started a December 10-17 visit spanning the Czech Republic, Canada, the United States and Belgium, with trade and strategic ties on the agenda.',
    detail: [
      'PM Modi departed on a December 10-17 tour covering the Czech Republic, Canada, the United States and Belgium. The trip includes bilateral meetings, trade and investment talks, energy and critical-minerals discussions, and the 21st G20 Leaders’ Summit in Miami.',
      'It is the first visit by an Indian prime minister to the Czech Republic since the country was formed in 1993. Modi said the engagements would deepen strategic and economic partnerships and create new opportunities.',
    ],
    keyTakeaways: [
      'The tour runs from December 10 to 17 and covers four countries.',
      'Agenda items include trade, investment, energy, critical minerals and the G20 Summit in Miami.',
      'The Czech Republic stop is the first visit by an Indian prime minister since the country’s formation in 1993.',
    ],
    whyItMatters:
      'Leaders’ visits set the tone for trade, security and technology cooperation. Following the agenda helps readers separate verified diplomatic developments from speculation.',
    source: TRUSTED_SOURCE,
    sourceUrl:
      'https://timesofindia.indiatimes.com/india/will-deepen-indias-strategic-economic-ties-pm-modi-kicks-off-four-nation-tour-covering-czech-republic-canada-us-belgium-whats-on-agenda/articleshow/136609438.cms',
    keywords: ['Narendra Modi', 'four-nation tour', 'Czech Republic', 'Canada', 'United States', 'Belgium', 'G20'],
  },
  {
    id: 'toi-incense',
    slug: 'oldest-incense-saudi-arabia',
    headline: 'Archaeologists discover the world’s oldest known incense in Saudi Arabia; 7,000 year old ashes reveal what people burned before frankincense and myrrh',
    category: 'World',
    publishedAt: '2026-12-09T23:43:00+05:30',
    displayDate: 'December 9, 2026',
    displayTime: '11:43 PM IST',
    image: incenseImage,
    imageAlt: 'Illustration of an ancient stone monument with ash layers and rising incense smoke',
    summary:
      'Chemical analysis of 7,000-year-old ash in northern Saudi Arabia has pushed back the earliest known evidence of incense burning by about a thousand years.',
    detail: [
      'Researchers examined ash deposits inside a small niche at Jebel Dhaya, a Neolithic mustatil monument in northern Saudi Arabia. Chemical analysis found traces of pistachio and conifer materials that had been smouldered at low temperature on embers.',
      'Radiocarbon dating placed the burning between 4938 and 4728 BC, pushing back the earliest known evidence of incense use by about a thousand years. The findings were published in the Proceedings of the National Academy of Sciences.',
    ],
    keyTakeaways: [
      'Five ash deposits were found inside a stone monument at Jebel Dhaya in northern Saudi Arabia.',
      'The burnt materials came from pistachio trees and conifers, not frankincense or myrrh.',
      'Radiocarbon dating places the activity between 4938 and 4728 BC.',
    ],
    whyItMatters:
      'The discovery offers a rare window into the rituals of Neolithic communities and shows how careful chemical analysis can rewrite assumptions about everyday life in the ancient world.',
    source: TRUSTED_SOURCE,
    sourceUrl:
      'https://timesofindia.indiatimes.com/science/archaeology/archaeologists-discover-the-worlds-oldest-known-incense-in-saudi-arabia-7000-year-old-ashes-reveal-what-people-burned-before-frankincense-and-myrrh/articleshow/136600402.cms',
    keywords: ['archaeology', 'incense', 'Saudi Arabia', 'Jebel Dhaya', 'Neolithic', 'PNAS'],
  },
  {
    id: 'toi-bullet-train',
    slug: 'india-first-bullet-train-red-shinkansen',
    headline: 'India’s first bullet train goes viral: Red Japanese Shinkansen spotted ahead of 2027 arrival',
    category: 'Technology',
    publishedAt: '2026-12-10T12:59:00+05:30',
    displayDate: 'December 10, 2026',
    displayTime: '12:59 PM IST',
    image: bulletTrainImage,
    imageAlt: 'Illustration of a red bullet train with speed lines on a track',
    summary:
      'Clips of a red Japanese Shinkansen have excited rail fans ahead of the Mumbai-Ahmedabad project, though some details in the viral posts have not been independently verified.',
    detail: [
      'Viral clips appear to show a red Shinkansen train that is reportedly being prepared for the Mumbai-Ahmedabad high-speed rail corridor. The article notes that the exact filming and testing details have not been independently verified.',
      'Japan is expected to supply E5 and E3 Series train sets, with shipments reported for March-May 2027. The E5 trains are primarily intended for testing and technical evaluation, and the corridor is designed for speeds of up to 320 kmph.',
    ],
    keyTakeaways: [
      'The viral clips show a red Shinkansen, a departure from the familiar teal-green E5 livery.',
      'Some claims in the posts, including a reported December 7 trial and the filming location, have not been independently verified.',
      'Japan is expected to supply E5 and E3 Series sets, with the E5 trains mainly meant for testing and evaluation.',
    ],
    whyItMatters:
      'Excitement around a major infrastructure project can make unverified clips feel like confirmed news. The story is a useful reminder to separate what is known from what a viral post claims.',
    source: TRUSTED_SOURCE,
    sourceUrl:
      'https://timesofindia.indiatimes.com/etimes/trending/indias-first-bullet-train-goes-viral-red-japanese-shinkansen-spotted-ahead-of-2027-arrival/articleshow/136614585.cms',
    keywords: ['bullet train', 'Mumbai Ahmedabad', 'Shinkansen', 'Japan', 'railways', 'viral video'],
  },
  {
    id: 'toi-genz-ai',
    slug: 'gen-z-turning-against-ai-pew',
    headline: 'Gen Z is turning against AI: 74% fear environmental damage, concerns over K–12 education rise and Americans demand greater government regulation, Pew Research finds',
    category: 'Technology',
    publishedAt: '2026-12-10T10:42:00+05:30',
    displayDate: 'December 10, 2026',
    displayTime: '10:42 AM IST',
    image: genzAiImage,
    imageAlt: 'Illustration of a phone showing an AI chip and a rising concerns bar chart',
    summary:
      'A new Pew survey finds young Americans increasingly worried about AI’s effects on the environment, education and society, and more supportive of government regulation.',
    detail: [
      'A Pew Research Center survey of 5,273 US adults found that 72% believe AI is advancing too quickly, up from 63% in February. Among adults aged 18-29, 74% expect AI to harm the environment over the next 20 years, up from 27% in 2024.',
      'Negative expectations for K-12 education rose by about 30 percentage points. The report also found that 62% of Americans worry the government will not regulate AI enough.',
    ],
    keyTakeaways: [
      '72% of surveyed US adults said AI is advancing too quickly, up from 63% earlier in the year.',
      '74% of adults aged 18-29 expect AI to harm the environment over the next 20 years.',
      '62% of Americans are more concerned that the government will not regulate AI enough.',
    ],
    whyItMatters:
      'Public trust shapes how quickly and responsibly AI is adopted. The survey shows that the generation most comfortable with technology is also paying close attention to its costs.',
    source: TRUSTED_SOURCE,
    sourceUrl:
      'https://timesofindia.indiatimes.com/education/news/gen-z-is-turning-against-ai-74-fear-environmental-damage-concerns-over-k12-education-rise-and-americans-demand-greater-government-regulation-pew-research-finds/articleshow/136611150.cms',
    keywords: ['Gen Z', 'AI', 'Pew Research Center', 'environment', 'education', 'regulation'],
  },
  {
    id: 'toi-bins-calendar',
    slug: 'british-father-photographs-rubbish-bins',
    headline:
      'A 52-year-old British father spent a year travelling more than 5,000 miles to photograph rubbish bins across Cheshire; his 12 favourites now feature in a £15 calendar that raises money for charity',
    category: 'World',
    publishedAt: '2026-12-10T13:13:00+05:30',
    displayDate: 'December 10, 2026',
    displayTime: '1:13 PM IST',
    image: binsImage,
    imageAlt: 'Illustration of three colourful wheelie bins beside a calendar',
    summary:
      'Andy Bailey spent a year photographing distinctive bins across Cheshire. His 2027 calendar features 12 favourites and raises money for older people in the community.',
    detail: [
      'Andy Bailey, a 52-year-old father of four from Congleton, spent a year travelling more than 5,000 miles across Cheshire to photograph distinctive rubbish bins. He documented about 200 bins in towns including Runcorn, Widnes and Warrington, adding to 166 he had already photographed locally.',
      'His 2027 calendar features 12 favourites, costs £15, and supports older people in the community. His Instagram account, Bins of Congleton, has more than 11,000 followers.',
    ],
    keyTakeaways: [
      'Andy Bailey travelled more than 5,000 miles across Cheshire for the project.',
      'He has photographed 366 bins in total, including 166 in his hometown of Congleton.',
      'The £15 calendar features 12 bins and gives part of its proceeds to charity.',
    ],
    whyItMatters:
      'Not every viral story needs to be dramatic. This one is a reminder that curiosity, local detail and a bit of humour can build a community and support a good cause.',
    source: TRUSTED_SOURCE,
    sourceUrl:
      'https://timesofindia.indiatimes.com/world/uk/a-52-year-old-british-father-spent-a-year-travelling-more-than-5000-miles-to-photograph-rubbish-bins-across-cheshire-his-12-favourites-now-feature-in-a-15-calendar-that-raises-money-for-charity/articleshow/136573215.cms',
    keywords: ['Cheshire', 'rubbish bins', 'calendar', 'charity', 'Andy Bailey', 'photography'],
  },
  {
    id: 'toi-digital-arrest',
    slug: 'delhi-police-digital-arrest-fraud',
    headline: 'Delhi Police foils digital arrest frauds, saves Rs 5.3cr across six states',
    category: 'India',
    publishedAt: '2026-12-09T23:40:00+05:30',
    displayDate: 'December 9, 2026',
    displayTime: '11:40 PM IST',
    image: digitalArrestImage,
    imageAlt: 'Illustration of a phone call from a fake officer, a warning shield and a lock',
    summary:
      'Delhi Police intervened in 10 “digital arrest” fraud cases, tracking suspicious transactions and preventing Rs 5.3 crore from being transferred to cybercriminals.',
    detail: [
      'Delhi Police’s Proactive Victim Identification and Protection team intervened in 10 digital-arrest fraud cases across six states and Union Territories on December 7. Fraudsters impersonated CBI, ED and police officers, using video calls and fake arrest warrants to pressure victims.',
      'Police tracked suspicious transactions linked to a suspected mule account and prevented Rs 5.3 crore from being transferred, after reported losses of about Rs 10.3 crore. Victims were from Maharashtra, Tamil Nadu, Uttar Pradesh, Andhra Pradesh, Delhi and Telangana.',
    ],
    keyTakeaways: [
      'Police intervened in 10 digital-arrest cases across six states and Union Territories.',
      'Fraudsters posed as CBI, ED and police officers and used fake arrest warrants on video calls.',
      'Citizens can report cyber fraud on the 1930 helpline.',
    ],
    whyItMatters:
      'Digital-arrest scams rely on fear and urgency. Knowing that real agencies do not demand money over video calls can help people pause, verify and report suspicious contact.',
    source: TRUSTED_SOURCE,
    sourceUrl:
      'https://timesofindia.indiatimes.com/city/delhi/delhi-police-foils-digital-arrest-frauds-saves-rs-5-3cr-across-six-states/articleshow/136600670.cms',
    keywords: ['Delhi Police', 'digital arrest', 'cyber fraud', 'IFSO', 'mule account', 'helpline 1930'],
  },
  {
    id: 'toi-ai-fire',
    slug: 'ai-fire-video-noida-false-alarm',
    headline: 'AI fire video sends 20 fire teams rushing to a blaze that never happened',
    category: 'Fact Check',
    publishedAt: '2026-11-10T01:39:00+05:30',
    displayDate: 'November 10, 2026',
    displayTime: '1:39 AM IST',
    image: aiFireImage,
    imageAlt: 'Illustration of a building with a flame overlay and a video play button',
    summary:
      'An AI-generated video of a high-rise fire in Noida sent 20 fire teams to the spot before authorities found that no such incident had occurred.',
    detail: [
      'An AI-generated video of a fire at a residential high-rise in Noida’s Sector 119 prompted 20 fire teams from four districts to rush to the scene. Firefighters found no flames, smoke or damage.',
      'Police registered an FIR at the cybercrime police station and are tracing the accounts that uploaded and amplified the clip, including one profile operating under the name “Sachin Kashyap Journalist”. The article reports the false alarm and the resulting investigation.',
    ],
    keyTakeaways: [
      'The video appeared to show flames engulfing a flat on the 21st floor of The Aranya in Sector 119.',
      'Firefighters found no flames, smoke or damage when they reached the site.',
      'Police have registered an FIR and are tracing the accounts that shared the clip.',
    ],
    whyItMatters:
      'A fake emergency can divert real firefighters and police from people who need them. Checking a clip before sharing it is not just about accuracy; it can also keep emergency services free.',
    source: TRUSTED_SOURCE,
    sourceUrl:
      'https://timesofindia.indiatimes.com/city/noida/ai-fire-video-sends-20-fire-teams-rushing-to-a-blaze-that-never-happened/articleshow/135692710.cms',
    keywords: ['Noida', 'AI-generated video', 'fire', 'misinformation', 'cybercrime', 'X'],
  },
];

export const homepageNewsSlugs = [
  'ai-generated-roti-video-defending-india',
  'nipah-virus-myths-and-facts',
  'uk-probe-meta-whatsapp-ai',
  'pib-fact-check-ai-deepfakes-pm-ministers',
];

export function getNewsArticleBySlug(slug) {
  return newsArticles.find((article) => article.slug === slug) || null;
}

export function getHomepageNews() {
  return homepageNewsSlugs
    .map((slug) => getNewsArticleBySlug(slug))
    .filter(Boolean);
}
