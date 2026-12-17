import { Link } from 'react-router-dom';
import { SectionHeader } from '../components/ui';
import { useReveal } from '../hooks/motion';

const FAQS = [
  {
    q: 'What does Doomsday mean?',
    a: 'It comes from an Old English phrase for a day of judgment. Today it can mean a literal end of the world, a religious idea of final judgment, or just a very severe global catastrophe.',
    link: ['/articles/meaning-and-origin-of-doomsday', 'Meaning and origin of the word'],
  },
  {
    q: 'Is Doomsday actually going to happen?',
    a: 'No one can know. There is no scientific evidence for any specific date, and past predictions have all failed. What science does say is that some natural and human-made risks are real, and that preparing for them and reducing them is worthwhile.',
    link: ['/history', 'Historical predictions'],
  },
  {
    q: 'Which global risks are scientifically recognized?',
    a: 'Researchers and agencies study asteroid impacts, nuclear war, pandemics, climate change, supervolcanic eruptions and severe solar storms. Risks from advanced artificial intelligence and engineered pathogens are also discussed, with more uncertainty.',
    link: ['/scenarios', 'All scenarios'],
  },
  {
    q: 'Can scientists predict the end of the world?',
    a: 'No. They can estimate how often some events happened in the past and model what might follow, but these are ranges with uncertainty, not predictions of a date. Symbolic tools such as the Doomsday Clock communicate concern and are not forecasts.',
    link: ['/articles/the-doomsday-clock', 'The Doomsday Clock'],
  },
  {
    q: 'What is the difference between an extinction-level event and a global catastrophe?',
    a: 'A global catastrophe causes severe harm worldwide, but humanity and civilization continue. An extinction-level or existential event would end humanity or permanently destroy its long-term potential. Most scenarios studied are the former.',
    link: ['/articles/global-catastrophe-vs-extinction', 'Catastrophe vs. extinction'],
  },
  {
    q: 'How can an ordinary person prepare for emergencies?',
    a: 'Start small: keep some water and food, a basic first-aid kit and a battery radio, agree a contact plan with your household, and learn your local alert system. Preparing gradually is better than panic buying.',
    link: ['/preparedness', 'Preparedness guides'],
  },
];

export default function FAQ() {
  const ref = useReveal();
  return (
    <div ref={ref} className="page container about">
      <SectionHeader kicker="Questions" title="Frequently Asked Questions" as="h1">
        Short answers, with links to the full articles.
      </SectionHeader>
      <div className="faq">
        {FAQS.map((f) => (
          <details key={f.q} className="faq__item reveal">
            <summary>{f.q}</summary>
            <p>{f.a}</p>
            <p>
              <Link to={f.link[0]}>{f.link[1]} →</Link>
            </p>
          </details>
        ))}
      </div>
    </div>
  );
}
