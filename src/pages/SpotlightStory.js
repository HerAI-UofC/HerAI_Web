import { Link, useParams } from 'react-router-dom';
import '../styles/spotlightSeries.css';
import '../styles/spotlightStory.css';
import { Arrow, findMemberBySlug, ShareYourStory } from './SpotlightSeries';
import edithPost1 from '../img/spotlight-members/edith-law-post-1.jpeg';
import edithPost2 from '../img/spotlight-members/edith-law-post-2.jpeg';
import edithPost3 from '../img/spotlight-members/edith-law-post-3.jpeg';
import edithPost4 from '../img/spotlight-members/edith-law-post-4.jpeg';
import edithPost5 from '../img/spotlight-members/edith-law-post-5.jpeg';

// ===================== STORIES =====================
// Write each member's story here like a blog post. The key must match the
// member's slug in SpotlightSeries.js.
//
// Each post has:
//   authors:  ['First Last', 'First Last']     shown as "By First Last and First Last"
//   date:     '2026-12-09'             
//   magazine: [importedPng1, importedPng2]     magazine pages, shown after the body
//   body:     (<> ... </>)                     the post itself
//   closing:  (<> ... </>)                     optional; if the last magazine page is on its own,
//                                              this text fills the right side of that spread
//
// Note that this was set up for the first spotlight, format was a magazine
// For future spotlights that have different formats, the page layout may need to be revamped
// A member with no entry here shows "Her full story is on its way."
const posts = {
  'edith-law': {
    authors: ['Fatema Chowdhury', 'Brittney Ha'],
    date: '2026-12-09',
    magazine: [edithPost1, edithPost2, edithPost3, edithPost4, edithPost5], // magazine posts on Canva
    body: (
      <>
        <p className="ss-lead">What if AI was designed around human values?</p>
        <p>
          That's the question at the heart of Dr. Edith Law's work at the University of
          Waterloo. This month's AI Spotlight features her research on human-centred
          technology, from rethinking how AI models learn from human disagreement to designing
          tools that better serve newcomers to Canada. Dr. Law is also the Inaugural Google
          Research Chair in the Future of Work and Learning, and Co-Chair of Women in Computer
          Science (WICS), where she works to advance gender equity in computing.
        </p>
        <p className="ss-lead">The inspiration behind the story</p>
        <p>
          This December issue, Fatema (President of HerAI) and Brittney (Senior VP Technology at HerAI)
          had the pleasure of learning about Dr. Law's work and research during 
          this year's CAN-CWiC West 2026 (the Canadian Celebration of Women in Computing West) conference co-hosted by
          SFU and UBC, where Dr. Law was a keynote speaker. Inspired by her speech, after the conference, we
          took to exploring her background and projects focused on human-centred AI.
          We compiled our learnings in this month's AI Spotlight, and we hope you enjoy reading it as much as we enjoyed creating it!
        </p>
      </>
    ),
    closing: (
      <>
        <p className="ss-lead">Connect</p>
        <p>
          Learn more about Dr. Edith Law and her work at{' '}
          <a href="https://edithlaw.ca/" target="_blank" rel="noopener noreferrer">
            edithlaw.ca
          </a>.
        </p>
        <br></br>
        <p>
          For any feedback and inquiries regarding the AI Spotlight Series, please feel free to
          reach out to us:
        </p>
        <p className="ss-contacts">
          Fatema Chowdhury:{' '}
          <a href="https://www.linkedin.com/in/fatema-chowdhury/" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <br />
          Brittney Ha:{' '}
          <a href="https://www.linkedin.com/in/brittney-ha/" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <br />
          HerAI club email:{' '}
          <a href="mailto:herai.club@ucalgary.ca">herai.club@ucalgary.ca</a>
        </p>
      </>
    ),
  },
};
// ===================================================

function formatAuthors(authors) {
  if (authors.length <= 2) return authors.join(' and ');
  return `${authors.slice(0, -1).join(', ')}, and ${authors[authors.length - 1]}`;
}

function formatDate(value) {
  const date = new Date(value.includes('T') ? value : `${value}T00:00`);
  if (Number.isNaN(date.getTime())) return value;
  const day = date.toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric' });
  return `${day}`;
}

function SpotlightStory() {
  const { slug } = useParams();
  const member = findMemberBySlug(slug);

  if (!member) {
    return (
      <div className="ms">
        <section className="ss ss--missing">
          <p className="ms-eyebrow">AI Spotlight Series</p>
          <h1 className="ms-display ss-name">Story not found.</h1>
          <Link to="/SpotlightSeries" className="ms-pill">
            Back to the Spotlight Series
          </Link>
        </section>
        <ShareYourStory />
      </div>
    );
  }

  const meta = [member.focus, member.school].filter(Boolean).join(' · ');
  const post = posts[member.slug];
  const authors = post?.authors || [];
  const magazine = post?.magazine || [];
  const spreads = [];
  for (let i = 0; i < magazine.length; i += 2) spreads.push(magazine.slice(i, i + 2));

  return (
    <div className="ms">
      <article className="ss">
        <Link to="/SpotlightSeries" className="ss-back">
          <Arrow direction="left" />
          Spotlight Series
        </Link>

        <header className="ss-head">
          <div className="ss-photo">
            <img src={member.image} alt={`${member.name}, ${member.focus}`} />
          </div>
          <div>
            <p className="ms-eyebrow">AI Spotlight Series</p>
            <h1 className="ms-display ss-name">{member.name}</h1>
            {meta && <p className="ss-meta">{meta}</p>}
            {(authors.length > 0 || post?.date) && (
              <p className="ss-byline">
                {authors.length > 0 && <span>By {formatAuthors(authors)}</span>}
                {authors.length > 0 && post?.date && <span aria-hidden="true"> · </span>}
                {post?.date && <time dateTime={post.date}>{formatDate(post.date)}</time>}
              </p>
            )}
          </div>
        </header>

        <div className="ss-body">
          {post?.body || <p className="ss-pending">Her full story is on its way.</p>}
        </div>

        {magazine.length > 0 && (
          <section className="ss-magazine" aria-label="Magazine feature">
            <p className="ms-eyebrow">The Feature</p>
            {/* Pages are shown in pairs, side by side like an open magazine */}
            {spreads.map((spread, s) => (
              <div key={s} className="ss-spread">
                {spread.map((page, i) => {
                  const pageNumber = s * 2 + i + 1;
                  return (
                    <a key={page} href={page} target="_blank" rel="noopener noreferrer">
                      <img
                        src={page}
                        alt={`${member.name} spotlight feature, page ${pageNumber} of ${magazine.length}`}
                      />
                    </a>
                  );
                })}
                {/* Last page on its own: closing text takes the right-hand page */}
                {s === spreads.length - 1 && spread.length === 1 && post?.closing && (
                  <div className="ss-body ss-spread-text">{post.closing}</div>
                )}
              </div>
            ))}
          </section>
        )}
      </article>
      <ShareYourStory />
    </div>
  );
}

export default SpotlightStory;
